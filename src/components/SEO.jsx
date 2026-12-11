const SITE_NAME = "Kingware Technologies";
const SITE_URL = "https://kingwaretech.online";

export default function SEO({
  title,
  description,
  path = "/",
  image = "/og-image.jpg",
  type = "website",
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : "Kingware Technologies | Software Development & Digital Solutions";

  const pageDescription =
    description ||
    "Kingware Technologies builds innovative software, websites, mobile applications, and intelligent digital solutions that help businesses grow and succeed.";

  const canonicalUrl = `${SITE_URL}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <>
      <title>{fullTitle}</title>

      <meta name="description" content={pageDescription} />
      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}
