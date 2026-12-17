# Framework versions

The Frameworks page (`/frameworks`) shows the latest stable version of each
framework under its name. This explains where those versions come from and
what a backend endpoint must return to take over.

## How it works today

1. `scripts/update-framework-versions.mjs` reads each framework's
   `maven-metadata.xml` on Maven Central, picks the newest plain numeric
   version (skipping milestones, RCs, betas and snapshots), and writes
   `public/versions.json`.
2. `.github/workflows/update-framework-versions.yml` runs that script every
   Monday and commits `public/versions.json` to `main` when a version changed.
   It can also be run by hand from the repository's **Actions** tab.
3. The page fetches `environment.VERSIONS_URL` (default `/versions.json`). If
   the request fails or returns nothing usable, it shows the fallback
   versions written in `src/app/components/frameworks/frameworks.data.ts`.

New versions reach the live site with the next deploy.

To refresh locally:

```bash
node scripts/update-framework-versions.mjs
```

## Moving to a backend endpoint

Once a backend exists, it can serve the same data live:

1. Add an endpoint, for example `GET /api/framework-versions`, that returns the
   JSON below. Cache the result (once a day is plenty) rather than calling Maven
   Central on every request. The lookup logic in
   `scripts/update-framework-versions.mjs` can be ported as is.
2. Allow the site's origin in the endpoint's CORS settings.
3. Set `VERSIONS_URL` in `src/environments/environment.ts` to the endpoint's
   full URL, and redeploy once.
4. Disable or delete the weekly workflow.

### Response format

```json
{
  "updatedOn": "2026-12-17",
  "versions": {
    "quarkus": "4.0.2.1",
    "helidon": "27.0.3",
    "spring": "7.1.1",
    "springboot": "4.2.1",
    "micronaut": "5.2.10",
    "payara": "7.2026.12",
    "omnifish": "GlassFish 8.0.5"
  }
}
```

- `versions`: keys match the `key` of each entry in `frameworks.data.ts`.
  Values are shown as-is, so they can include a product name, as `omnifish`
  does. A missing or empty key keeps that framework's fallback version.
- `updatedOn`: optional, `YYYY-MM-DD`. Shown when hovering over a version.

### Where each version comes from

| Key | Maven Central artifact |
|---|---|
| `quarkus` | `io.quarkus:quarkus-core` |
| `helidon` | `io.helidon:helidon` |
| `spring` | `org.springframework:spring-core` |
| `springboot` | `org.springframework.boot:spring-boot` |
| `micronaut` | `io.micronaut.platform:micronaut-platform` |
| `payara` | `fish.payara.distributions:payara` |
| `omnifish` | `org.glassfish.main.distributions:glassfish`, prefixed with `GlassFish ` |
