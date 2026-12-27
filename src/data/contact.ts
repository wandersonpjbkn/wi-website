export const contact = {
  // Without .env the page shows the name of the missing variable; the build refuses to run (vite.config.ts).
  email: import.meta.env.VITE_BASE_EMAIL ?? 'VITE_BASE_EMAIL',
  linkedin: 'https://www.linkedin.com/in/wandersonpj-bkn',
  github: 'https://github.com/wandersonpjbkn',
  repository: 'https://github.com/wandersonpjbkn/wi-website',
}
