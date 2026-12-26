import { encodePathSegment } from '@atlassian-dc-mcp/common';

export function encodeRepositoryPath(path: string): string {
  return path.split('/').map(encodePathSegment).join('/');
}
