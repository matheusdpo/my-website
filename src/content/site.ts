/** Data shared by both languages. Edit here to change links or the site URL. */
export const site = {
  name: "Matheus de Paulo Oliveira",
  url: "https://my-website-alpha-jet.vercel.app",
  email: "matheusoliveira1991@hotmail.com",
  linkedin: {
    href: "https://www.linkedin.com/in/matheus-de-paulo-oliveira",
    display: "linkedin.com/in/matheus-de-paulo-oliveira",
  },
  github: {
    href: "https://github.com/matheusdpo",
    display: "github.com/matheusdpo",
  },
  /** Put the PDFs in /public with these names; the link appears on the next build. */
  resume: { en: "cv-en.pdf", pt: "cv-pt.pdf" },
} as const;
