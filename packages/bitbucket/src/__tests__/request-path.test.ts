import { OpenAPI, RepositoryService } from '../bitbucket-client/index.js';

describe('Bitbucket repository request paths', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('preserves nested file paths and encodes each segment', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(new Response('content'));
    await RepositoryService.streamRaw('docs/design #1.md', 'PROJ', 'repo', 'main');

    expect(fetchMock).toHaveBeenCalledWith(
      `${OpenAPI.BASE}/api/latest/projects/PROJ/repos/repo/raw/docs/design%20%231.md?at=main`,
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('rejects dot segments before issuing a request', async () => {
    const fetchMock = jest.spyOn(global, 'fetch');
    await expect(RepositoryService.streamRaw('docs/..', 'PROJ', 'repo'))
      .rejects.toThrow('URL path segments');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
