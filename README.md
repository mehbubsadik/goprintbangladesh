# GoPrint Bangladesh website

Static Next.js site for goprintbangladesh.com, hosted on EBN Host.

## Local

    npm install --include=dev
    npm run dev
    npm run build    # static export to out/

If your machine has NODE_ENV set (for example to production), clear it before install and build.

## Deploy

1. Merge to `main`.
2. Run the "Publish deploy branch" workflow in GitHub Actions. It builds `out/` and force-pushes it to the `deploy` branch together with a `.cpanel.yml`.
3. In EBN Host cPanel, open Git Version Control, then Update from Remote, then Deploy HEAD Commit.

The deploy path inside `.github/workflows/deploy-branch.yml` (`DEPLOYPATH`) must match the docroot of goprintbangladesh.com in cPanel.

Only `out/` is deployed. `.claude/` and source files never reach public_html.