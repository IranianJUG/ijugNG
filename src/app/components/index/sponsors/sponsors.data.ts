// Sponsors shown in the slideshow above the footer. Logos are in public/sponsors/.
//
// Names, links and logos were copied from https://ajug.org/ (Atlanta Java User Group)
// on 2026-12-23. Oracle was added separately.
// The others are AJUG's sponsors: replace them with IJUG's own before release.

export interface SponsorLink {
  name: string;
  logo: string;
  url: string;
}

export const SPONSORS: SponsorLink[] = [
  { name: 'AWS', logo: '/sponsors/aws.jpg', url: 'https://aws.amazon.com/' },
  { name: 'Azul', logo: '/sponsors/azul.jpg', url: 'https://www.azul.com/' },
  { name: 'Chainguard', logo: '/sponsors/chainguard.jpg', url: 'https://www.chainguard.dev/' },
  { name: 'CodeLogic', logo: '/sponsors/codelogic.jpg', url: 'https://codelogic.com/' },
  { name: 'Cockroach Labs', logo: '/sponsors/cockroachlabs.jpg', url: 'https://www.cockroachlabs.com/' },
  { name: 'Datadog', logo: '/sponsors/datadog.jpg', url: 'https://www.datadoghq.com/' },
  { name: 'Hazelcast', logo: '/sponsors/hazelcast.jpg', url: 'https://hazelcast.com/' },
  { name: 'HeroDevs', logo: '/sponsors/herodevs.jpg', url: 'https://www.herodevs.com/' },
  { name: 'IBM', logo: '/sponsors/ibm.jpg', url: 'https://www.ibm.com/' },
  { name: 'JetBrains', logo: '/sponsors/jetbrains.jpg', url: 'https://www.jetbrains.com/idea/' },
  { name: 'Microsoft', logo: '/sponsors/microsoft.jpg', url: 'https://www.microsoft.com/' },
  { name: 'Neo4j', logo: '/sponsors/neo4j.jpg', url: 'https://neo4j.com/developer/' },
  { name: 'Oracle', logo: '/sponsors/oracle.png', url: 'https://www.oracle.com/java/' },
  { name: 'OutSystems', logo: '/sponsors/outsystems.jpg', url: 'https://outsystems.com/' },
  { name: 'Red Hat', logo: '/sponsors/redhat.png', url: 'https://developers.redhat.com/' },
  { name: 'TuxCare', logo: '/sponsors/tuxcare.jpg', url: 'https://tuxcare.com/' },
  { name: 'VMware Tanzu', logo: '/sponsors/vmware-tanzu.jpg', url: 'https://tanzu.vmware.com/' },
];
