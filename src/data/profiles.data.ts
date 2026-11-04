import type { ProfileInput } from './profile-data.schema';

export const profilesData = [
  {
    slug: 'vasily-argunov',
    isPrimary: true,
    name: 'Vasily Argounov',
    title: 'Backend Developer, PHP & TypeScript · ex-computational linguist',
    description: [
      'Almaty (UTC+5); open to remote, hybrid or relocation; full-time, part-time or contract.',
      'Backend developer: PHP 8 and TypeScript (Node, NestJS), Laravel/Symfony, PostgreSQL/MySQL. Three years on e-commerce backends - ERP↔web sync for a 400,000-SKU catalog, SQL performance work, CRM and REST integrations, page-load cuts of 40-50% across international storefronts.',
      'Before that, 3.5 years as a computational-linguistics researcher processing large text corpora in Python.',
    ].join('\n\n'),
    location: 'Almaty, Kazakhstan',
    email: 'vasyapym@gmail.com',
    links: [
      { label: 'GitHub', url: 'https://github.com/vasyapym' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vasyapym' },
      { label: 'Telegram', url: 'https://t.me/vspmzx' },
      { label: 'WhatsApp', url: 'https://wa.me/79142760124' },
    ],
    skills: [
      { name: 'PHP 8', category: 'Languages' },
      { name: '1C-Bitrix (D7)', category: 'Backend' },
      { name: 'TypeScript', category: 'Languages' },
      { name: 'Python', category: 'Languages' },
      { name: 'Laravel', category: 'Backend' },
      { name: 'Symfony', category: 'Backend' },
      { name: 'PostgreSQL', category: 'Databases' },
      { name: 'MySQL', category: 'Databases' },
      { name: 'SQL', category: 'Languages' },
      { name: 'CommerceML (1C)', category: 'Backend' },
      { name: 'Bitrix24 REST API', category: 'Backend' },
      { name: 'REST API integrations', category: 'Backend' },
      { name: 'Redis', category: 'Databases' },
      { name: 'Docker', category: 'DevOps' },
      { name: 'Linux', category: 'DevOps' },
      { name: 'nginx', category: 'DevOps' },
      { name: 'Git', category: 'Tools' },
      { name: 'GitLab', category: 'Tools' },
      { name: 'PHPUnit', category: 'Tools' },
    ],
    experience: [
      {
        company: 'Traktorodetal Group',
        position: 'Backend Developer',
        startDate: '2025-12-01',
        description: 'Industrial parts distributor, 400,000+ SKUs.',
        achievements: [
          '1C ↔ website sync over CommerceML: catalog, stock, prices',
          'Product mapping for the customer account area (400k+ items, 250+ categories)',
          'Fixed N+1 queries and slow pagination COUNTs; added Redis caching for catalog and filter queries',
          'Covered import/sync logic with PHPUnit tests',
          'Admin audit tools for catalog data completeness (30k+ items)',
          'IP geolocation; site forms → Bitrix24 CRM via REST',
          'Rolled out an AI-agent-assisted workflow to the team',
        ],
      },
      {
        company: 'Levenhuk, Inc',
        position: 'Web Developer',
        startDate: '2024-09-01',
        endDate: '2025-12-31',
        description: 'Optics manufacturer; several international storefronts on PHP frameworks.',
        achievements: [
          'PHP modules for smart filters, bulk photo upload by 1C code, catalog property management',
          'Homepage: 2,445 ms → 1,432 ms (−41%), page weight −37%, JS files 23 → 13 — deferred and merged JS, image optimization (WebP/AVIF, lazy loading), caching',
          'Product page: weight −50%, server requests −21%',
          'Metadata generation system (H1–H3, Title, Description) for several group sites',
          'Templates and components for four sites; multi-language / multi-currency catalog work',
        ],
      },
      {
        company: 'NEFU, Arctic Linguistic Ecology Lab',
        position: 'Junior Researcher',
        startDate: '2021-01-01',
        endDate: '2024-08-31',
        description:
          'The lab documents the languages of the indigenous peoples of the Arctic on LingvoDoc (lingvodoc.ispras.ru).',
        achievements: [
          'Documented and analyzed Arctic indigenous languages on LingvoDoc (dictionaries, corpora)',
          'Quantitative corpus analysis in Python (pandas, regex)',
          'Automated parsing, cleaning, and computation over large datasets',
        ],
      },
    ],
    projects: [
      {
        name: 'hermitage-3d',
        description:
          'The Winter Palace (Hermitage) rebuilt in the browser: a classical facade generated from a typed grammar, lit by the real Saint Petersburg sky at load time.',
        url: 'https://hermitage-3d.pages.dev',
        repositoryUrl: 'https://github.com/vasyapym/hermitage-3d',
        technologies: [
          'TypeScript',
          'three.js',
          'WebGL2',
          'Vite',
        ],
      },
      {
        name: 'quiet-index',
        description:
          'Obsidian vault, searchable from any device by keywords and by meaning - indexed in CI by a pinned local model.',
        url: 'https://github.com/vasyapym/quiet-index',
        repositoryUrl: 'https://github.com/vasyapym/quiet-index',
        technologies: [
          'TypeScript',
          'PostgreSQL',
          'pgvector',
          'e5 embeddings',
        ],
      },
      {
        name: 'vasyapym.github.io',
        description:
          'Eight self-contained projects with Go and Rust cores compiled to WebAssembly.',
        url: 'https://vasyapym.github.io',
        repositoryUrl: 'https://github.com/vasyapym/vasyapym.github.io',
        technologies: [
          'TypeScript',
          'React',
          'Go',
          'Rust',
          'WebAssembly',
          'three.js',
        ],
      },
      {
        name: 'Digital Card API',
        description:
          'Prisma and PostgreSQL for data persistence and Docker for containerization.',
        url: 'https://vasyapym.onrender.com/',
        repositoryUrl: 'https://github.com/vasyapym/obsidian-second-brain',
        technologies: [
          'TypeScript',
          'NestJS',
          'GraphQL',
          'Prisma',
          'PostgreSQL',
          'Docker',
        ],
      },
    ],
  },
] satisfies ProfileInput[];
