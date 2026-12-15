/** Build the ads.txt line for an AdSense client id (ca-pub-…), or null when it is missing or malformed. */
export function adsTxt(adSenseId: string | undefined): string | null {
  const match = adSenseId?.trim().match(/^ca-(pub-\d{10,20})$/);
  if (!match) return null;
  return `google.com, ${match[1]}, DIRECT, f08c47fec0942fa0\n`;
}
