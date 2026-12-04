export function httpsLink(raw: string) {
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export function youtubeId(raw: string) {
  const url = httpsLink(raw);
  if (!url || url.port) return null;
  const parts = url.pathname.split('/');
  let id: string | null = null;
  if (url.hostname === 'youtu.be' && parts.length === 2) id = parts[1] ?? null;
  if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    if (parts.length === 3 && ['embed', 'shorts', 'live'].includes(parts[1] ?? ''))
      id = parts[2] ?? null;
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}
