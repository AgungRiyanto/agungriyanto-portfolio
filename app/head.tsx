import { SITE } from "@/data/site"

export default function Head() {
  const title = `${SITE.name} — ${SITE.role}`
  return (
    <>
      <title>{title}</title>
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta name="description" content={SITE.description} />
      <meta name="author" content={SITE.name} />
      <meta
        name="keywords"
        content="Agung Riyanto, Software Engineer, Mobile Developer, Frontend Engineer, React Native, Flutter, React, Next.js, Node.js, Yogyakarta, Indonesia"
      />
      <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#09090b" media="(prefers-color-scheme: dark)" />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={SITE.description} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:image" content="/profile_picture.jpeg" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={SITE.description} />

      <link
        rel="icon"
        href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>👋</text></svg>"
      />
    </>
  )
}
