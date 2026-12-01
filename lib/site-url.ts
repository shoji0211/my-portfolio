function getPublicSiteUrl() {
  const value = process.env.MS_WEB_PUBLIC_URL?.trim();
  if (!value) return undefined;

  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('MS_WEB_PUBLIC_URL must be an HTTPS origin.');
  }

  return url.origin;
}

export const siteUrl = getPublicSiteUrl();
