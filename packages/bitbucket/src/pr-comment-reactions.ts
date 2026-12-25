import { handleApiOperation } from '@atlassian-dc-mcp/common';
import { PullRequestsService } from './bitbucket-client/index.js';

export type CommentReactionAction = 'add' | 'remove';

export interface CommentReactionParams {
  projectKey: string;
  repositorySlug: string;
  pullRequestId: string;
  commentId: string;
  /** Emoticon shortcut, with or without its surrounding colons. */
  emoticon: string;
  action?: CommentReactionAction;
}

/** Adds or removes the current user's emoticon reaction on a pull request comment. */
export async function reactToPullRequestComment(params: CommentReactionParams) {
  const { pullRequestId, commentId, action = 'add' } = params;
  const projectKey = params.projectKey.toUpperCase();
  const repositorySlug = params.repositorySlug.toLowerCase();
  const emoticon = params.emoticon.replace(/^:|:$/g, '');

  return handleApiOperation(
    async () => {
      if (action === 'remove') {
        await PullRequestsService.unReact1(projectKey, commentId, pullRequestId, emoticon, repositorySlug);
      } else {
        await PullRequestsService.react1(projectKey, commentId, pullRequestId, emoticon, repositorySlug);
      }
      // Removal answers 204, and adding echoes the whole comment and user: acknowledge both the same way.
      return { commentId, emoticon, action };
    },
    action === 'remove'
      ? 'Error removing reaction from pull request comment'
      : 'Error adding reaction to pull request comment',
  );
}
