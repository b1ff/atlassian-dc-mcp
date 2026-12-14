import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AttachmentGatewaySide } from '@atlassian-dc-mcp/common';
import { OpenAPI } from '../bitbucket-client/index.js';
import { request } from '../bitbucket-client/core/request.js';
import { resolveWebBase, toMarkdown, uploadRepositoryAttachment } from '../repo-attachments.js';

jest.mock('../bitbucket-client/index.js', () => ({
  OpenAPI: { BASE: '', TOKEN: '', VERSION: '' },
}));

jest.mock('../bitbucket-client/core/request.js', () => ({
  request: jest.fn(),
}));

const postRequest = request as jest.Mock;

const UPLOADED = {
  attachments: [{
    id: '7773',
    url: 'https://bitbucket.example.com/projects/PROJ/repos/demo/attachments/7773',
    links: {
      self: { href: 'https://bitbucket.example.com/projects/PROJ/repos/demo/attachments/7773' },
      attachment: { href: 'attachment:4339/7773' },
    },
  }],
};

describe('resolveWebBase', () => {
  it('strips the REST suffix to reach the web application root', () => {
    expect(resolveWebBase('https://bitbucket.example.com/rest')).toBe('https://bitbucket.example.com');
    expect(resolveWebBase('https://example.com/bitbucket/rest/')).toBe('https://example.com/bitbucket');
  });

  it('refuses a base that does not end with /rest', () => {
    expect(() => resolveWebBase('https://bitbucket.example.com/api')).toThrow('must end with "/rest"');
  });
});

describe('toMarkdown', () => {
  it('embeds images and links other files', () => {
    expect(toMarkdown('screen.PNG', 'attachment:1/2')).toBe('![screen.PNG](attachment:1/2)');
    expect(toMarkdown('report.pdf', 'attachment:1/2')).toBe('[report.pdf](attachment:1/2)');
  });
});

describe('uploadRepositoryAttachment', () => {
  let root: string;
  const uploadSide = (): AttachmentGatewaySide => ({ enabled: true, roots: [fs.realpathSync.native(root)], maxBytes: 1024 });

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-mcp-bbup-'));
    OpenAPI.BASE = 'https://example.com/bitbucket/rest';
    jest.clearAllMocks();
    postRequest.mockResolvedValue(UPLOADED);
  });

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  it('posts the file to the repository attachments resource of the web root', async () => {
    fs.writeFileSync(path.join(root, 'screen.png'), 'png');

    const result = await uploadRepositoryAttachment({
      projectKey: 'PROJ', repositorySlug: 'demo', sourcePath: 'screen.png', uploadSide: uploadSide(),
    });

    expect(result).toEqual({
      success: true,
      data: {
        id: '7773',
        href: 'attachment:4339/7773',
        markdown: '![screen.png](attachment:4339/7773)',
      },
    });
    const [config, options] = postRequest.mock.calls[0];
    expect(config.BASE).toBe('https://example.com/bitbucket');
    expect(OpenAPI.BASE).toBe('https://example.com/bitbucket/rest');
    expect(options).toMatchObject({
      method: 'POST',
      url: '/projects/{projectKey}/repos/{repositorySlug}/attachments',
      path: { projectKey: 'PROJ', repositorySlug: 'demo' },
      headers: { Accept: '*/*', 'X-Atlassian-Token': 'no-check' },
    });
    expect(options.formData.files.name).toBe('screen.png');
  });

  it('names the attachment and the markdown link after the filename override', async () => {
    fs.writeFileSync(path.join(root, 'tmp-123.png'), 'png');

    const result = await uploadRepositoryAttachment({
      projectKey: 'PROJ', repositorySlug: 'demo', sourcePath: 'tmp-123.png', uploadSide: uploadSide(), filename: 'login page.png',
    });

    expect(result.data?.markdown).toBe('![login page.png](attachment:4339/7773)');
    expect(postRequest.mock.calls[0][1].formData.files.name).toBe('login page.png');
  });

  it('reports an upload that returned no attachment', async () => {
    fs.writeFileSync(path.join(root, 'screen.png'), 'png');
    postRequest.mockResolvedValue({ attachments: [] });

    const result = await uploadRepositoryAttachment({
      projectKey: 'PROJ', repositorySlug: 'demo', sourcePath: 'screen.png', uploadSide: uploadSide(),
    });

    expect(result.success).toBe(false);
  });

  it('rejects a path outside the upload root without calling Bitbucket', async () => {
    const result = await uploadRepositoryAttachment({
      projectKey: 'PROJ', repositorySlug: 'demo', sourcePath: '/etc/passwd', uploadSide: uploadSide(),
    });

    expect(result.success).toBe(false);
    expect(postRequest).not.toHaveBeenCalled();
  });

  it('rejects a file over the size limit without calling Bitbucket', async () => {
    fs.writeFileSync(path.join(root, 'big.png'), 'x'.repeat(2048));

    const result = await uploadRepositoryAttachment({
      projectKey: 'PROJ', repositorySlug: 'demo', sourcePath: 'big.png', uploadSide: uploadSide(),
    });

    expect(result.success).toBe(false);
    expect(postRequest).not.toHaveBeenCalled();
  });
});
