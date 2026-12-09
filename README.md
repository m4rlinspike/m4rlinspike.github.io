Hello, friend. You don’t know me, but I know you, your patterns, your 3am searches, the mask you wear. I’m not a hacker. I’m a mirror. I’m not sorry.

## Vault writeups

Add a Markdown file to a lowercase top-level category folder (for example, `ctf/new-room.md`). To add a category, create a new folder and put a Markdown writeup in it. The build discovers category folders and files automatically; the filename becomes a kebab-case slug. Front matter may provide `title`, `date`, `tags`, `difficulty`, `platform`, and `summary`; without a date, the manifest uses the file's Git history.

Keep local images alongside the writeup and link to them with relative Markdown image paths. Run `npm run assets:strip-metadata` and then `npm run opsec:scan` before pushing. Push to `main`; the Pages workflow strips image metadata, generates the manifest, runs the OPSEC scan, builds, and deploys. Verify the first deployment in **Actions → latest run** and open the live URL from the deployment result. The repository's Pages source must be set to **GitHub Actions**.
