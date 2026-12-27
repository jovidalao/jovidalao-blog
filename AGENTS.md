# Personal website guidance

Read [README.md](README.md) for the two static site variants, commands and deployment. Read only the affected content or integration guide.

- Preserve static export, English/Chinese routes, article deep links, RSS, sitemap and redirects.
- `SITE=peelday` selects a separate site build. Both variants export to `out`; verify the relevant variant and do not mix their outputs.
- Converloop's website is the separate `converloopai` repository (converloopai.com). Only link to it here; do not add Converloop pages.
- GitHub `main` is the source of truth and publishes both sites. Work on a branch and open a pull request; never deploy from a checkout.
- `src/data/releases.json` is updated by a workflow (`pnpm update:releases`). Take versions from it instead of writing them into copy.
- README owns current operations. `docs/STATIC_DEPLOYMENT_PLAN.md` is dated implementation evidence; it does not establish current deployment status.
- Update owning instructions when commands or behavior change; keep one-off browser/deployment evidence dated and separate. A successful build or push does not establish publication.

## Code Review Rules

Read [REVIEW.md](REVIEW.md) when reviewing changes. Check changed documentation against its owning source and report concrete failures with evidence.
