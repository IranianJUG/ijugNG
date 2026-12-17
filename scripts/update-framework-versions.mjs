#!/usr/bin/env node
// Looks up the latest stable release of each framework on Maven Central and
// writes public/versions.json in the format described in docs/framework-versions.md.
//
//   node scripts/update-framework-versions.mjs
//
// Run weekly by .github/workflows/update-framework-versions.yml.

import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT = new URL('../public/versions.json', import.meta.url);

// key must match the `key` in src/app/components/frameworks/frameworks.data.ts
const SOURCES = [
  { key: 'quarkus', artifact: 'io/quarkus/quarkus-core' },
  { key: 'helidon', artifact: 'io/helidon/helidon' },
  { key: 'spring', artifact: 'org/springframework/spring-core' },
  { key: 'springboot', artifact: 'org/springframework/boot/spring-boot' },
  { key: 'micronaut', artifact: 'io/micronaut/platform/micronaut-platform' },
  { key: 'payara', artifact: 'fish/payara/distributions/payara' },
  { key: 'omnifish', artifact: 'org/glassfish/main/distributions/glassfish', prefix: 'GlassFish ' },
];

function compareVersions(a, b) {
  const pa = a.split(/[.-]/).map(Number);
  const pb = b.split(/[.-]/).map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

async function latestStable(artifact) {
  const url = `https://repo1.maven.org/maven2/${artifact}/maven-metadata.xml`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  const xml = await response.text();
  const versions = [...xml.matchAll(/<version>([^<]+)<\/version>/g)]
    .map((match) => match[1].trim())
    // Only plain numeric versions: skips milestones, RCs, betas, snapshots, etc.
    .filter((version) => /^\d+(\.\d+)*$/.test(version));
  if (!versions.length) throw new Error(`no stable versions found for ${artifact}`);
  // Sort numerically: metadata lists versions in publish order, which is not always newest last
  return versions.sort(compareVersions).at(-1);
}

async function readPrevious() {
  try {
    return JSON.parse(await readFile(OUTPUT, 'utf8'));
  } catch {
    return { versions: {} };
  }
}

const previous = await readPrevious();
const versions = {};
let failures = 0;

for (const { key, artifact, prefix = '' } of SOURCES) {
  try {
    versions[key] = prefix + (await latestStable(artifact));
  } catch (error) {
    failures++;
    console.error(`! ${key}: ${error.message} (keeping ${previous.versions[key] ?? 'nothing'})`);
    if (previous.versions[key]) versions[key] = previous.versions[key];
  }
}

if (failures === SOURCES.length) {
  console.error('Every lookup failed; leaving versions.json unchanged.');
  process.exit(1);
}

const changed = JSON.stringify(versions) !== JSON.stringify(previous.versions);
const result = {
  // Date of the last change, so an unchanged week doesn't produce a commit
  updatedOn: changed ? new Date().toISOString().slice(0, 10) : previous.updatedOn,
  versions,
};

for (const [key, version] of Object.entries(versions)) {
  const before = previous.versions[key];
  console.log(`${key.padEnd(11)} ${version}${before && before !== version ? `  (was ${before})` : ''}`);
}

await writeFile(OUTPUT, JSON.stringify(result, null, 2) + '\n');
console.log(changed ? 'versions.json updated.' : 'No version changes.');
