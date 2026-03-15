/**
 * URL encoding/decoding and parsing engine.
 */

export function encodeUrl(text: string, fullUrl: boolean = false): string {
  return fullUrl ? encodeURI(text) : encodeURIComponent(text);
}

export function decodeUrl(text: string, fullUrl: boolean = false): string {
  try {
    return fullUrl ? decodeURI(text) : decodeURIComponent(text);
  } catch {
    throw new Error('Invalid encoded URL string');
  }
}

export interface ParsedUrl {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  origin: string;
  searchParams: Record<string, string>;
}

export function parseUrl(urlString: string): ParsedUrl {
  const url = new URL(urlString);
  const searchParams: Record<string, string> = {};
  url.searchParams.forEach((value, key) => {
    searchParams[key] = value;
  });

  return {
    protocol: url.protocol,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    origin: url.origin,
    searchParams,
  };
}
