export function encodePathSegment(segment: string): string {
  if (segment === '.' || segment === '..') {
    throw new Error('URL path segments cannot be "." or ".."');
  }
  return encodeURIComponent(segment);
}
