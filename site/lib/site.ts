/**
 * Site-wide configuration. Fields marked `placeholder: true` render with a
 * visible "Placeholder" tag until they are replaced with real information.
 */
export const site = {
  url: "https://dbryan363.github.io/Portafolio",
  repo: "https://github.com/DBryan363/Portafolio",
  owner: {
    name: "Your Name",
    initials: "YN",
    placeholder: true,
  },
  links: {
    github: "https://github.com/DBryan363",
    linkedin: null as string | null,
    email: null as string | null,
    cv: null as string | null,
  },
} as const;

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
