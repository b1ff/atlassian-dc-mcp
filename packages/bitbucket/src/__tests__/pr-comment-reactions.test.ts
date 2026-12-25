import { z } from 'zod';
import { PullRequestsService } from '../bitbucket-client/index.js';
import { bitbucketToolSchemas } from '../bitbucket-service.js';
import { reactToPullRequestComment } from '../pr-comment-reactions.js';

jest.mock('../bitbucket-client/index.js', () => ({
  PullRequestsService: {
    react1: jest.fn(),
    unReact1: jest.fn(),
  },
  OpenAPI: { BASE: '', TOKEN: '', VERSION: '' },
}));

const react = PullRequestsService.react1 as jest.Mock;
const unReact = PullRequestsService.unReact1 as jest.Mock;

const baseParams = {
  projectKey: 'proj',
  repositorySlug: 'Demo',
  pullRequestId: '42',
  commentId: '1001',
  emoticon: 'thumbsup',
};

describe('reactToPullRequestComment', () => {
  beforeEach(() => jest.clearAllMocks());

  it('adds the reaction by default and returns a compact acknowledgement', async () => {
    react.mockResolvedValue({
      emoticon: { shortcut: 'thumbsup', value: '👍' },
      user: { name: 'jdoe', emailAddress: 'jdoe@example.com' },
      comment: { id: 1001, text: 'A long comment' },
    });

    const result = await reactToPullRequestComment(baseParams);

    expect(react).toHaveBeenCalledWith('PROJ', '1001', '42', 'thumbsup', 'demo');
    expect(unReact).not.toHaveBeenCalled();
    expect(result).toEqual({
      success: true,
      data: { commentId: '1001', emoticon: 'thumbsup', action: 'add' },
    });
  });

  it('removes the reaction, although the server answers without a body', async () => {
    unReact.mockResolvedValue(undefined);

    const result = await reactToPullRequestComment({ ...baseParams, action: 'remove' });

    expect(unReact).toHaveBeenCalledWith('PROJ', '1001', '42', 'thumbsup', 'demo');
    expect(react).not.toHaveBeenCalled();
    expect(result).toEqual({
      success: true,
      data: { commentId: '1001', emoticon: 'thumbsup', action: 'remove' },
    });
  });

  it('accepts a shortcut wrapped in colons', async () => {
    react.mockResolvedValue({});

    await reactToPullRequestComment({ ...baseParams, emoticon: ':thumbsup:' });

    expect(react).toHaveBeenCalledWith('PROJ', '1001', '42', 'thumbsup', 'demo');
  });

  it('reports an API failure', async () => {
    const body = { errors: [{ message: 'No such emoticon' }] };
    react.mockRejectedValue({ status: 404, statusText: 'Not Found', body });

    const result = await reactToPullRequestComment(baseParams);

    expect(result).toEqual({
      success: false,
      error: 'Error adding reaction to pull request comment: 404 Not Found',
      details: body,
    });
  });
});

describe('reactToPullRequestComment schema', () => {
  const schema = z.object(bitbucketToolSchemas.reactToPullRequestComment);

  it.each(['thumbsup', ':thumbsup:', '+1', 'stuck_out_tongue', 'e-mail'])('accepts the shortcut %s', emoticon => {
    expect(schema.safeParse({ ...baseParams, emoticon }).success).toBe(true);
  });

  it.each(['👍', '', '::', '../../likes', 'thumbs up', 'a?b=c'])('rejects %p', emoticon => {
    expect(schema.safeParse({ ...baseParams, emoticon }).success).toBe(false);
  });

  it.each(['../7', '1/likes', ''])('rejects the comment id %p', commentId => {
    expect(schema.safeParse({ ...baseParams, commentId }).success).toBe(false);
  });
});
