import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { type AttachmentGatewaySide, handleApiOperation, resolveUploadSource } from '@atlassian-dc-mcp/common';
import { OpenAPI } from './bitbucket-client/index.js';
import { request as __request } from './bitbucket-client/core/request.js';

/** Extensions the Bitbucket markdown renderer displays inline as an image. */
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.svg']);

interface RestAttachment {
  id: string;
  links: { attachment: { href: string } };
}

export interface UploadedAttachment {
  id: string;
  /** The `attachment:<repositoryId>/<attachmentId>` reference Bitbucket markdown resolves. */
  href: string;
  /** Ready-to-paste markdown: an image embed for images, a link otherwise. */
  markdown: string;
}

export interface UploadAttachmentParams {
  projectKey: string;
  repositorySlug: string;
  sourcePath: string;
  uploadSide: AttachmentGatewaySide;
  filename?: string;
}

/**
 * The attachment upload resource is not part of the REST API: it lives under the web
 * application root (`/projects/{key}/repos/{slug}/attachments`), which is the REST base
 * without its trailing `/rest`.
 */
export function resolveWebBase(restBase: string): string {
  const match = /^(.*)\/rest\/?$/.exec(restBase);
  if (!match) {
    throw new Error(
      `Cannot derive the Bitbucket web root from the API base "${restBase}": ` +
        'repository attachments are uploaded outside the REST API, so the API base path must end with "/rest".',
    );
  }
  return match[1];
}

export function toMarkdown(name: string, href: string): string {
  const link = `[${name}](${href})`;
  return IMAGE_EXTENSIONS.has(extname(name).toLowerCase()) ? `!${link}` : link;
}

async function postAttachment(projectKey: string, repositorySlug: string, file: File) {
  return __request<{ attachments: RestAttachment[] }>({ ...OpenAPI, BASE: resolveWebBase(OpenAPI.BASE) }, {
    method: 'POST',
    url: '/projects/{projectKey}/repos/{repositorySlug}/attachments',
    path: { projectKey, repositorySlug },
    formData: { files: file },
    headers: {
      // The resource is chosen by content negotiation: `Accept: application/json` is answered
      // with 405, while the web client's `*/*` reaches the upload and still gets JSON back.
      Accept: '*/*',
      'X-Atlassian-Token': 'no-check',
    },
    errors: {
      401: 'The currently authenticated user has insufficient permissions to attach files to the repository.',
      404: 'The repository does not exist.',
      413: 'The file exceeds the attachment size limit configured on the Bitbucket server.',
    },
  });
}

/**
 * Upload a local file as a repository attachment, the way the Bitbucket editor does when a
 * file is dropped into a pull request description or comment. The attachment is only
 * stored: it shows up once the returned markdown is put into a description or comment.
 */
export async function uploadRepositoryAttachment(params: UploadAttachmentParams) {
  return handleApiOperation<UploadedAttachment>(async () => {
    const { absolutePath } = await resolveUploadSource({ requestedPath: params.sourcePath, side: params.uploadSide });
    const name = params.filename || basename(absolutePath);
    const file = new File([await readFile(absolutePath)], name);
    const response = await postAttachment(params.projectKey, params.repositorySlug, file);
    const attachment = response?.attachments?.[0];
    if (!attachment) {
      throw new Error('Bitbucket accepted the upload but returned no attachment');
    }
    const href = attachment.links.attachment.href;
    return { id: attachment.id, href, markdown: toMarkdown(name, href) };
  }, 'Error uploading attachment');
}
