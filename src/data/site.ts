const links = {
  discord: 'https://discord.loutik.fr',
  docs: 'https://docs.loutik.fr',
  blog: 'https://docs.loutik.fr/blog',
  status: 'https://status.loutik.fr',
  github: 'https://github.com/loutik',
  linkedin: 'https://linkedin.com/company/loutik',
  propose: '/proposer',
  legalNotice: '/mentions-legales.pdf',
  privacyPolicy: '/confidentialite.pdf',
};

export const siteConfig = {
  name: 'Loutik',
  tagline: 'Reprenez le contrôle de vos données.',
  description:
    'Hébergement gratuit, souverain et ouvert pour les créateurs de projets open-source.',
  contactEmail: 'contact@loutik.fr',
  copyrightHolder: 'Louis MEDO',
  links,
  navigation: [
    { label: 'Infrastructure', href: '/infrastructure', external: false },
    { label: 'Blog', href: links.blog, external: true },
    { label: 'Docs', href: links.docs, external: true },
    {
      label: 'Statut',
      footerLabel: 'Statut des services',
      href: links.status,
      external: true,
    },
  ],
};
