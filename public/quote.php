<?php
// Quote form handler for the static site. Emails the business and keeps a private log.
// No secrets live here. The only recipient is the public business address.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const TO_EMAIL = 'goprintbangladesh@gmail.com';
const FROM_EMAIL = 'no-reply@goprintbangladesh.com';
const MAX_PER_HOUR = 5;

function out(int $code, bool $ok): void {
    http_response_code($code);
    echo json_encode(['ok' => $ok]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, false);

// Same-site posts only
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) out(403, false);

// Honeypot and too-fast submissions are quietly accepted and dropped
if (trim($_POST['website'] ?? '') !== '') out(200, true);
if ((int)($_POST['elapsed'] ?? 0) < 2500) out(200, true);

function clean(string $key, int $max): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $v) ?? '';
    $v = str_replace(["\r", "\n"], ' ', $v);
    return mb_substr($v, 0, $max);
}

$name = clean('name', 80);
$phone = clean('phone', 20);
$product = clean('product', 120);
$size = clean('size', 80);
$qty = clean('quantity', 12);
$deadline = clean('deadline', 60);
$message = mb_substr(trim((string)($_POST['message'] ?? '')), 0, 800);

if ($name === '' || $product === '' || $qty === '') out(422, false);
if (!preg_match('/^[+0-9\-\s]{8,20}$/', $phone)) out(422, false);

// Simple per-IP rate limit
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/gp_rate_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(array_map('intval', explode(',', (string)file_get_contents($rateFile))), fn($t) => $t > $now - 3600);
}
if (count($hits) >= MAX_PER_HOUR) out(429, false);
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits));

$body = "নতুন কোটেশন অনুরোধ\n\n"
    . "নাম: $name\nফোন: $phone\nপণ্য: $product\nসাইজ: $size\nপরিমাণ: $qty\nকবে লাগবে: $deadline\n\n"
    . "বার্তা:\n$message\n";

// Keep a private copy above the web root so no lead is lost if mail lands in spam
$logDir = dirname(__DIR__);
@file_put_contents($logDir . '/goprint-leads.log', '[' . date('c') . "] $ip\n$body\n----\n", FILE_APPEND | LOCK_EX);

$subject = '=?UTF-8?B?' . base64_encode("কোটেশন অনুরোধ: $product ($qty পিস)") . '?=';
$headers = [
    'From: GoPrint Website <' . FROM_EMAIL . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: goprint-quote-form',
];
$sent = @mail(TO_EMAIL, $subject, $body, implode("\r\n", $headers));

// The log already holds the lead, so report success only if mail also went out
out($sent ? 200 : 500, $sent);
