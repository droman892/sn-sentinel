# Releasing

SN Sentinel uses [Semantic Versioning](https://semver.org/): **MAJOR** for breaking API or data changes, **MINOR** for new features, **PATCH** for fixes.
`package.json` is the single source of the version. The ServiceNow app (and its module paths) follows it.

## Steps

1. Move the entries under `## [Unreleased]` in `CHANGELOG.md` to a new `## [X.Y.Z] - YYYY-MM-DD` section and update the compare links at the bottom.
2. Bump the version without creating a tag yet:
   ```bash
   npm version X.Y.Z --no-git-tag-version
   ```
3. Open a pull request. CI must be green (secret scan, tests, coverage gates, build).
4. After the merge to `main`, **Deploy and ATF** installs the version on the instance and runs ATF + the smoke test.
5. Tag and push:
   ```bash
   git checkout main && git pull
   git tag -a vX.Y.Z -m "SN Sentinel vX.Y.Z"
   git push origin vX.Y.Z
   ```
6. The **Release** workflow checks that the tag matches `package.json`, runs the tests and coverage gates, builds, and publishes a GitHub Release with:
   - `sn-sentinel-vX.Y.Z.zip` (the built app package) and its SHA-256 checksum,
   - `lcov.info` (coverage),
   - the changelog section as the release notes (`npm run release:notes -- X.Y.Z` prints them locally).

## Rolling back

`now-sdk install` prints a rollback link for every install (`sys_rollback_context.do`). To go back a version, use that link, or check out the previous tag and run `now-sdk install` again.

## Commit messages

Use short, imperative subjects (for example `Add playbook skip reason`). Prefixes such as `feat:`, `fix:`, `docs:`, `ci:` are welcome and make the changelog easier to write.
