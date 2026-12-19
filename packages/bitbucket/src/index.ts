import { z } from 'zod';
import { connectServer, createMcpServer, formatToolResponse, initializeRuntimeConfig, readOnlyToolAnnotations, resolveAttachmentGateway } from '@atlassian-dc-mcp/common';
import { BitbucketService, bitbucketToolSchemas } from './bitbucket-service.js';
import { BITBUCKET_PRODUCT, getBitbucketRuntimeConfig, getDefaultPageSize } from './config.js';
import { resolveDeclineGateway, resolveMergeGateway } from './repo-gateway.js';
import { createRequire } from 'node:module';
import { registerPullRequestCommentsTool } from './register-pr-comments-tool.js';

const require = createRequire(import.meta.url);
const { version } = require('../package.json');

initializeRuntimeConfig();

const missingVars = BitbucketService.validateConfig();
if (missingVars.length > 0) {
  console.error(`Missing required environment variables: ${missingVars.join(', ')}`);
  process.exit(1);
}

const bitbucketConfig = getBitbucketRuntimeConfig();
const bitbucketService = new BitbucketService(
  bitbucketConfig.host,
  () => getBitbucketRuntimeConfig().token,
  bitbucketConfig.apiBasePath,
  getDefaultPageSize,
);

const server = createMcpServer({
  name: "atlassian-bitbucket-mcp",
  version
});

server.registerTool(
  "bitbucket_getProjects",
  {
    description: "Get a list of Bitbucket projects",
    inputSchema: z.object(bitbucketToolSchemas.getProjects),
    annotations: readOnlyToolAnnotations,
  },
  async ({ name, permission, start, limit }) => {
    const result = await bitbucketService.getProjects(name, permission, start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getProject",
  {
    description: "Get a specific Bitbucket project by key",
    inputSchema: z.object(bitbucketToolSchemas.getProject),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey }) => {
    const result = await bitbucketService.getProject(projectKey);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getRepositories",
  {
    description: "Get repositories for a Bitbucket project",
    inputSchema: z.object(bitbucketToolSchemas.getRepositories),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, start, limit }) => {
    const result = await bitbucketService.getRepositories(projectKey, start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getRepository",
  {
    description: "Get a specific Bitbucket repository",
    inputSchema: z.object(bitbucketToolSchemas.getRepository),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug }) => {
    const result = await bitbucketService.getRepository(projectKey, repositorySlug);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getFileContent",
  {
    description: "Get the raw content of a file in a Bitbucket repository, at a branch, tag or commit. Use this to read a complete source file without cloning the repository. 'at' defaults to the repository's default branch. Pointing 'path' at a directory returns that directory's unpaginated git tree listing. For structured, paginated directory listings or file reads, use bitbucket_browseRepository.",
    inputSchema: z.object(bitbucketToolSchemas.getFileContent),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, path, at }) => {
    const result = await bitbucketService.getFileContent(projectKey, repositorySlug, path, at);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_browseRepository",
  {
    description: "Browse a Bitbucket repository at a branch, tag or commit using structured, paginated responses. Omit 'path' to list the repository root. Directory pagination is under 'children'; file pagination is at the response root. Continue with the corresponding 'nextPageStart' when 'isLastPage' is false. For a complete raw file or compact unpaginated git tree listing, use bitbucket_getFileContent.",
    inputSchema: z.object(bitbucketToolSchemas.browseRepository),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, path, at, start, limit }) => {
    const result = await bitbucketService.browseRepository(projectKey, repositorySlug, path, at, start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_createBranch",
  {
    description: "Create a branch in a Bitbucket repository, forked from a branch, tag or commit. Use this before bitbucket_createPullRequest when the source branch does not exist yet. The response contains the new branch's 'id' (e.g. 'refs/heads/feature/my-branch'), which is what bitbucket_createPullRequest expects as fromRefId.",
    inputSchema: z.object(bitbucketToolSchemas.createBranch),
  },
  async ({ projectKey, repositorySlug, name, startPoint }) => {
    const result = await bitbucketService.createBranch(projectKey, repositorySlug, name, startPoint);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getCommits",
  {
    description: "Get commits for a Bitbucket repository",
    inputSchema: z.object(bitbucketToolSchemas.getCommits),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, path, since, until, limit }) => {
    const result = await bitbucketService.getCommits(projectKey, repositorySlug, path, since, until, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getPullRequests",
  {
    description: "Get pull requests for a Bitbucket repository",
    inputSchema: z.object(bitbucketToolSchemas.getPullRequests),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, withAttributes, at, withProperties, draft, filterText, state, order, direction, start, limit }) => {
    const result = await bitbucketService.getPullRequests(projectKey, repositorySlug, withAttributes, at, withProperties, draft, filterText, state, order, direction, start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getPullRequest",
  {
    description: "Get a specific pull request by ID. Returns full details including title, description, reviewers, participants, author, source/target branches, current state, and version (needed for bitbucket_updatePullRequest).",
    inputSchema: z.object(bitbucketToolSchemas.getPullRequest),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, pullRequestId }) => {
    const result = await bitbucketService.getPullRequest(projectKey, repositorySlug, pullRequestId);
    return formatToolResponse(result);
  }
);

registerPullRequestCommentsTool(server, bitbucketService);

server.registerTool(
  "bitbucket_getPullRequestChanges",
  {
    description: "Get the changes for a Bitbucket pull request",
    inputSchema: z.object(bitbucketToolSchemas.getPullRequestChanges),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, pullRequestId, sinceId, changeScope, untilId, withComments, start, limit, output }) => {
    const result = await bitbucketService.getPullRequestChanges(projectKey, repositorySlug, pullRequestId, sinceId, changeScope, untilId, withComments, start, limit, output);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getUser",
  {
    description: "Get a Bitbucket user by their slug, or search for users by name/email to discover their slug. Use this to resolve userSlug for bitbucket_submitPullRequestReview when it is not already known from a comment response or PR participant list.",
    inputSchema: z.object(bitbucketToolSchemas.getUser),
    annotations: readOnlyToolAnnotations,
  },
  async ({ userSlug, filter }) => {
    const result = await bitbucketService.getUser(userSlug, filter);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_postPullRequestComment",
  {
    description: "Post a comment to a Bitbucket pull request. Use pending: true to create a draft comment that is only visible to you until you call bitbucket_submitPullRequestReview. NOTE: pending only works when filePath is provided (file-level or inline comments). True top-level PR comments (no filePath) are always posted live and cannot be drafted. Use severity: 'BLOCKER' to post the comment as a task — tasks must be resolved before the PR can be merged.",
    inputSchema: z.object(bitbucketToolSchemas.postPullRequestComment),
  },
  async ({ projectKey, repositorySlug, pullRequestId, text, parentId, filePath, startLine, startLineType, line, lineType, pending, severity, output }) => {
    const result = await bitbucketService.postPullRequestComment(projectKey, repositorySlug, pullRequestId, text, parentId, filePath, startLine, startLineType, line, lineType, pending, severity, output);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_updatePullRequestComment",
  {
    description: "Update an existing pull request comment. Use to edit text, change severity, change task state, or resolve/reopen the comment thread. On a BLOCKER (task) comment, state: 'RESOLVED' ticks the task; threadResolved: true toggles the thread-level 'Resolve' button. These are independent and can be set separately. Requires the current 'version' from optimistic locking; fetch it via bitbucket_getPR_CommentsAndAction or use the version returned when the comment was created.",
    inputSchema: z.object(bitbucketToolSchemas.updatePullRequestComment),
  },
  async ({ projectKey, repositorySlug, pullRequestId, commentId, version, text, state, severity, threadResolved, output }) => {
    const result = await bitbucketService.updatePullRequestComment(projectKey, repositorySlug, pullRequestId, commentId, version, text, state, severity, threadResolved, output);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_submitPullRequestReview",
  {
    description: "Submit a pull request review, publishing all pending (draft) comments and setting the reviewer's verdict. This is equivalent to clicking 'Submit Review' in the Bitbucket UI. Use after posting comments with pending: true. To resolve userSlug: (1) check author.slug in any comment you posted this session, (2) check the reviewers/participants array from bitbucket_getPullRequest, or (3) call bitbucket_getUser with a name/email filter as a last resort.",
    inputSchema: z.object(bitbucketToolSchemas.submitPullRequestReview),
  },
  async ({ projectKey, repositorySlug, pullRequestId, userSlug, status, lastReviewedCommit }) => {
    const result = await bitbucketService.submitPullRequestReview(projectKey, repositorySlug, pullRequestId, userSlug, status, lastReviewedCommit);
    return formatToolResponse(result);
  }
);


server.registerTool(
  "bitbucket_getPullRequestDiff",
  {
    description: "Get text diff for a specific file in a Bitbucket pull request. Returns plain text diff format. Note: Before getting diff, use getPullRequestChanges to understand what files were changed in the PR",
    inputSchema: z.object(bitbucketToolSchemas.getPullRequestDiff),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, pullRequestId, path, contextLines, sinceId, srcPath, diffType, untilId, whitespace }) => {
    const result = await bitbucketService.getPullRequestDiff(projectKey, repositorySlug, pullRequestId, path, contextLines, sinceId, srcPath, diffType, untilId, whitespace);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getBranchDiff",
  {
    description: "Get the diff between two branches, tags or commits — including branches that have no pull request yet. Returns the same comparison as the Bitbucket 'compare' view: changes reachable from sourceBranch but not from targetBranch, rendered as a unified diff. targetBranch defaults to the repository's default branch. Use this to review work in progress before a PR exists; once a PR exists, prefer bitbucket_getPullRequestChanges + bitbucket_getPullRequestDiff.",
    inputSchema: z.object(bitbucketToolSchemas.getBranchDiff),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, sourceBranch, targetBranch, path, contextLines, srcPath, whitespace, output }) => {
    const result = await bitbucketService.getBranchDiff(projectKey, repositorySlug, sourceBranch, targetBranch, path, contextLines, srcPath, whitespace, output);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_createPullRequest",
  {
    description: "Create a new pull request in a Bitbucket repository. Supports fork-based pull requests by passing fromProjectKey/fromRepositorySlug when the source repository differs from the destination (projectKey/repositorySlug). IMPORTANT: Before creating a PR, use bitbucket_getRequiredReviewers to fetch required reviewers for the source and target branches to ensure the PR is not created without mandatory reviewers.",
    inputSchema: z.object(bitbucketToolSchemas.createPullRequest),
  },
  async ({ projectKey, repositorySlug, title, description, fromRefId, toRefId, reviewers, draft, output, fromProjectKey, fromRepositorySlug }) => {
    const result = await bitbucketService.createPullRequest(projectKey, repositorySlug, title, description, fromRefId, toRefId, reviewers, draft, output, fromProjectKey, fromRepositorySlug);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_updatePullRequest",
  {
    description: "Update the title, description, reviewers, destination branch or draft status of an existing pull request. IMPORTANT: You MUST first call bitbucket_getPullRequest to get the current 'version' number — this is required for optimistic locking and the call will fail without it. Omit reviewers to keep the current ones. When passed, reviewers replaces ALL existing reviewers: to add someone, include the current reviewers from the PR details along with the new ones.",
    inputSchema: z.object(bitbucketToolSchemas.updatePullRequest),
  },
  async ({ projectKey, repositorySlug, pullRequestId, version, title, description, reviewers, draft, output }) => {
    const result = await bitbucketService.updatePullRequest(projectKey, repositorySlug, pullRequestId, version, title, description, reviewers, draft, output);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_canMergePullRequest",
  {
    description: "Check whether a pull request can be merged. Read-only: returns canMerge, whether the pull request is conflicted, and any merge-check vetoes (e.g. missing approvals, unresolved tasks, failed builds). Use this before bitbucket_mergePullRequest to see what is blocking a merge.",
    inputSchema: z.object(bitbucketToolSchemas.canMergePullRequest),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, pullRequestId }) => {
    const result = await bitbucketService.getPullRequestMergeability(projectKey, repositorySlug, pullRequestId);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getPullRequestBuilds",
  {
    description: "Get the CI/CD build statuses of a pull request — the builds, jobs or pipelines that any CI server integrated with Bitbucket (Jenkins, Bamboo, TeamCity or any other tool posting build statuses) reported on the latest commit of its source branch, as shown in the pull request's Builds panel. Use it to check whether a pull request's checks passed, failed or are still running, e.g. after a push. Read-only. Returns the commit id, counts per state, and for each build its state (SUCCESSFUL, FAILED, INPROGRESS, CANCELLED, UNKNOWN), name, url of the run in the CI server and description.",
    inputSchema: z.object(bitbucketToolSchemas.getPullRequestBuilds),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, pullRequestId }) => {
    const result = await bitbucketService.getPullRequestBuilds(projectKey, repositorySlug, pullRequestId);
    return formatToolResponse(result);
  }
);

const mergeGateway = resolveMergeGateway();

// Merging lands code on a shared branch and cannot be undone through the API, so the tool is
// only registered when the operator has explicitly enabled it for specific repositories.
if (mergeGateway.enabled) {
  const scope = `Allowed on this server: ${mergeGateway.repos.join(', ')}`
    + (mergeGateway.targetRefs.length > 0 ? `; target branches: ${mergeGateway.targetRefs.join(', ')}` : '')
    + '.';
  server.registerTool(
    "bitbucket_mergePullRequest",
    {
      description: `Merge a pull request. IMPORTANT: you MUST first call bitbucket_getPullRequest to get the current 'version' — it is required for optimistic locking and a stale version is rejected. The merge is refused if the pull request is conflicted or a merge check vetoes it; use bitbucket_canMergePullRequest to inspect blockers first. This operation is not reversible through the API. ${scope}`,
      inputSchema: z.object(bitbucketToolSchemas.mergePullRequest),
    },
    async ({ projectKey, repositorySlug, pullRequestId, version, strategyId, message, output }) => {
      const result = await bitbucketService.mergePullRequest({
        projectKey,
        repositorySlug,
        pullRequestId,
        version,
        strategyId,
        message,
        output,
        gateway: mergeGateway,
      });
      return formatToolResponse(result);
    }
  );
}

const declineGateway = resolveDeclineGateway();

// Declining is reviewer-visible the moment it lands and notifies everyone on the pull request, so
// it is registered only for the repositories the operator named. Reopening is the undo path and is
// always available.
if (declineGateway.enabled) {
  server.registerTool(
    "bitbucket_declinePullRequest",
    {
      description: `Decline (close without merging) a pull request. IMPORTANT: you MUST first call bitbucket_getPullRequest to get the current 'version' — it is required for optimistic locking and a stale version is rejected. Pass the reason as 'comment' so it is posted with the decline in a single request. Reviewers are notified; undo with bitbucket_reopenPullRequest. Allowed on this server: ${declineGateway.repos.join(', ')}.`,
      inputSchema: z.object(bitbucketToolSchemas.declinePullRequest),
    },
    async ({ projectKey, repositorySlug, pullRequestId, version, comment, output }) => {
      const result = await bitbucketService.declinePullRequest({
        projectKey,
        repositorySlug,
        pullRequestId,
        version,
        comment,
        output,
        gateway: declineGateway,
      });
      return formatToolResponse(result);
    }
  );
}

server.registerTool(
  "bitbucket_reopenPullRequest",
  {
    description: "Reopen a declined pull request, restoring it to OPEN. IMPORTANT: you MUST first call bitbucket_getPullRequest to get the current 'version' — it is required for optimistic locking and a stale version is rejected. The pull request must be in the DECLINED state; anything else is refused.",
    inputSchema: z.object(bitbucketToolSchemas.reopenPullRequest),
  },
  async ({ projectKey, repositorySlug, pullRequestId, version, output }) => {
    const result = await bitbucketService.reopenPullRequest({
      projectKey,
      repositorySlug,
      pullRequestId,
      version,
      output,
    });
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getRequiredReviewers",
  {
    description: "Get required reviewers for pull request creation. Returns a set of users who are required reviewers for pull requests created from the given source repository and ref to the given target ref in this repository.",
    inputSchema: z.object(bitbucketToolSchemas.getRequiredReviewers),
    annotations: readOnlyToolAnnotations,
  },
  async ({ projectKey, repositorySlug, sourceRefId, targetRefId, sourceRepoId, targetRepoId }) => {
    const result = await bitbucketService.getRequiredReviewers(projectKey, repositorySlug, sourceRefId, targetRefId, sourceRepoId, targetRepoId);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getInboxPullRequests",
  {
    description: "Get pull requests from the authenticated user's inbox that need their review. Returns PRs across all repositories where the user is a reviewer.",
    inputSchema: z.object(bitbucketToolSchemas.getInboxPullRequests),
    annotations: readOnlyToolAnnotations,
  },
  async ({ start, limit }) => {
    const result = await bitbucketService.getInboxPullRequests(start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_getDashboardPullRequests",
  {
    description: "Get pull requests from the Bitbucket dashboard across all repositories. Useful for finding all PRs where you are the author, reviewer, or participant without specifying a project or repository.",
    inputSchema: z.object(bitbucketToolSchemas.getDashboardPullRequests),
    annotations: readOnlyToolAnnotations,
  },
  async ({ role, state, closedSince, order, start, limit }) => {
    const result = await bitbucketService.getDashboardPullRequests(role, state, closedSince, order, start, limit);
    return formatToolResponse(result);
  }
);

server.registerTool(
  "bitbucket_searchCode",
  {
    description: "Search code across Bitbucket. Scope and filter inside the query text with modifiers like 'project:<key>', 'repo:<key>/<slug>', 'path:<glob>', 'lang:<language>' and 'ext:<extension>', separated from the search term by a space (e.g. 'authenticate project:TEST', 'TODO repo:TEST/demo ext:js'). NOTE: the 'repo:' modifier requires the project key — 'repo:projectkey/repositoryslug', not a bare slug. Returns matching files with hit contexts (snippets), plus 'code.count', 'code.isLastPage' and 'code.nextStart' for paging via the 'start' parameter. Fails with an explanatory error when Bitbucket cannot parse the query as written, rather than returning results for a query you did not ask for.",
    inputSchema: z.object(bitbucketToolSchemas.searchCode),
    annotations: readOnlyToolAnnotations,
  },
  async ({ query, limit, start }) => {
    const result = await bitbucketService.searchCode(query, limit, start);
    return formatToolResponse(result);
  }
);

const attachmentGateway = resolveAttachmentGateway(BITBUCKET_PRODUCT);

// Filesystem-reading upload is only registered when the operator explicitly enables it.
if (attachmentGateway.upload.enabled) {
  server.registerTool(
    "bitbucket_uploadAttachment",
    {
      description: "Upload a local file (typically a screenshot) as a repository attachment, as the Bitbucket editor does when a file is dropped into a pull request description or comment. The file must live under the server-configured upload directory; the path is given relative to that directory. The attachment is not visible on its own: put the returned 'markdown' into the description with bitbucket_updatePullRequest, or into a comment with bitbucket_postPullRequestComment.",
      inputSchema: z.object(bitbucketToolSchemas.uploadAttachment),
    },
    async ({ projectKey, repositorySlug, sourcePath, filename }) => {
      const result = await bitbucketService.uploadAttachment({
        projectKey,
        repositorySlug,
        sourcePath,
        filename,
        uploadSide: attachmentGateway.upload,
      });
      return formatToolResponse(result);
    }
  );
}

await connectServer(server);
