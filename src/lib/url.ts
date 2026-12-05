export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  const result = `${base}${clean}`;
  return result === '' ? '/' : result;
}

export function absoluteUrl(path = '/'): string {
  return new URL(url(path), import.meta.env.SITE ?? 'https://shubhamsk1999.github.io').href;
}
