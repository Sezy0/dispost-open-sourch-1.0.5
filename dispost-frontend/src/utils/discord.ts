/**
 * Discord OAuth utility functions
 */

const DISCORD_CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;
const DISCORD_REDIRECT_URI = process.env.NEXT_PUBLIC_DISCORD_REDIRECT_URI;

/**
 * Generate Discord OAuth URL
 */
export function getDiscordAuthUrl(): string {
  const params = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID!,
    redirect_uri: DISCORD_REDIRECT_URI!,
    response_type: 'code',
    scope: 'identify email',
  });

  return `https://discord.com/api/oauth2/authorize?${params.toString()}`;
}

/**
 * Start Discord OAuth flow
 */
export function startDiscordAuth(): void {
  const authUrl = getDiscordAuthUrl();
  window.location.href = authUrl;
}

/**
 * Extract authorization code from URL
 */
export function getAuthCodeFromUrl(url: string): string | null {
  const urlParams = new URLSearchParams(new URL(url).search);
  return urlParams.get('code');
}

/**
 * Check if URL contains Discord OAuth callback
 */
export function isDiscordCallback(url: string): boolean {
  return url.includes('/auth/discord/callback') && url.includes('code=');
}
