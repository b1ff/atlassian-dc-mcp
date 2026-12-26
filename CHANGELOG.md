# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.49.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.48.0...v0.49.0) (2026-12-26)

### Bug Fixes

* harden REST paths and attachment downloads ([810d16a](https://github.com/b1ff/atlassian-dc-mcp/commit/810d16a56ad67d0febe7314443d3abd9d85ec771))

### Features

* **confluence:** reply to inline comments and resolve them ([ba837c4](https://github.com/b1ff/atlassian-dc-mcp/commit/ba837c48079633011195e74a1f93882c6bcbdccf)), closes [#119](https://github.com/b1ff/atlassian-dc-mcp/issues/119)


# [0.48.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.47.0...v0.48.0) (2026-12-25)

### Features

* **bitbucket:** add bitbucket_reactToPullRequestComment tool ([e4f752d](https://github.com/b1ff/atlassian-dc-mcp/commit/e4f752d255736b90496d8218fd256e2af5224ddd))


# [0.47.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.46.0...v0.47.0) (2026-12-21)

### Features

* **jira:** add jira_assignIssue tool ([aa7532b](https://github.com/b1ff/atlassian-dc-mcp/commit/aa7532bfa7a79619fdb3384921f6a5dc84eeb403))


# [0.46.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.45.0...v0.46.0) (2026-12-19)

### Features

* **confluence:** add confluence_createComment and confluence_getComments ([d5c7862](https://github.com/b1ff/atlassian-dc-mcp/commit/d5c78620aa34047a33c46dd86ab44def4cd15480))


# [0.45.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.44.0...v0.45.0) (2026-12-19)

### Features

* **bitbucket:** add bitbucket_uploadAttachment tool ([9035ba6](https://github.com/b1ff/atlassian-dc-mcp/commit/9035ba6fcd8949a49312b4f335d186f142ba055d))


# [0.44.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.43.5...v0.44.0) (2026-12-12)

### Features

* **jira:** support role and group visibility on issue comments ([2ff015f](https://github.com/b1ff/atlassian-dc-mcp/commit/2ff015fef3d6aa2d7270bd2335aaccc82eaa898c))


## [0.43.5](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.43.4...v0.43.5) (2026-12-12)

### Bug Fixes

* **ci:** retry MCP registration independently while npm versions propagate ([f95ca5f](https://github.com/b1ff/atlassian-dc-mcp/commit/f95ca5f4e80cfd312e021a242802100f5d4ac42b))


## [0.43.4](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.43.2...v0.43.4) (2026-12-12)

### Bug Fixes

* **bitbucket:** keep PR comments and activities by service users ([a3beec0](https://github.com/b1ff/atlassian-dc-mcp/commit/a3beec064b87cfe6056e637cc7106589972b5648))
* **bitbucket:** preserve pagination fields in compact/summary output ([9499d75](https://github.com/b1ff/atlassian-dc-mcp/commit/9499d75a623b2d6552959dbcf332145203db8da6))
* **bitbucket:** publish pending comments when submitting a review ([62f8c1d](https://github.com/b1ff/atlassian-dc-mcp/commit/62f8c1d06ca16a2491232fea6c2982de3598b817))
* **release:** align versions with npm and retry duplicate provenance entries ([5e3fc92](https://github.com/b1ff/atlassian-dc-mcp/commit/5e3fc92be6f9e1e6c1eeafc62ad40b8f1c4ddf14))


## [0.43.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.43.1...v0.43.2) (2026-11-01)

### Bug Fixes

* preserve existing Node.js runtime compatibility ([b26f15d](https://github.com/b1ff/atlassian-dc-mcp/commit/b26f15d4ce8057b28d666f9893f0b2b56870d727))


## [0.43.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.43.0...v0.43.1) (2026-11-01)


### Bug Fixes

* **bitbucket:** forward includeResolved to comments service ([#92](https://github.com/b1ff/atlassian-dc-mcp/issues/92)) ([325c5d2](https://github.com/b1ff/atlassian-dc-mcp/commit/325c5d24edb0306c60c9992344ff43174989259f))
* **bitbucket:** resolve omitted required reviewer repository IDs ([#94](https://github.com/b1ff/atlassian-dc-mcp/issues/94)) ([7a76376](https://github.com/b1ff/atlassian-dc-mcp/commit/7a763765d2b5012d6c8fa1898d9c47ec15888002))
* **common:** enforce native attachment path canonicalization ([4f1772d](https://github.com/b1ff/atlassian-dc-mcp/commit/4f1772dcd99902a3a21893bd2a5e29949a0a0f39))





# [0.43.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.42.0...v0.43.0) (2026-11-01)


### Bug Fixes

* **attachments:** cap image labels by code point ([c1c1169](https://github.com/b1ff/atlassian-dc-mcp/commit/c1c1169f68838351e7855e4c6591835fffdfa2ad))
* **attachments:** gate image rendering behind returnContent 'image' ([dbbdde6](https://github.com/b1ff/atlassian-dc-mcp/commit/dbbdde651de2f2572b715ffd09cb0800b7cc15bd)), closes [#83](https://github.com/b1ff/atlassian-dc-mcp/issues/83)
* **attachments:** keep base64 out of the JSON in image mode ([1e2b3ab](https://github.com/b1ff/atlassian-dc-mcp/commit/1e2b3abd240c4f06a79c119d3a905fd36039a7f1))
* **attachments:** sanitise image labels, un-share the render limit ([512ea7c](https://github.com/b1ff/atlassian-dc-mcp/commit/512ea7c317d4a2587eb1523499d6ba4f7f6d7dac)), closes [#83](https://github.com/b1ff/atlassian-dc-mcp/issues/83)


### Features

* **attachments:** return downloaded images as viewable image blocks ([b6935e4](https://github.com/b1ff/atlassian-dc-mcp/commit/b6935e411dc26de5e8c34c2553e2794475282319))





# [0.42.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.41.0...v0.42.0) (2026-11-01)


### Features

* **jira:** add project version tools ([c3b76d9](https://github.com/b1ff/atlassian-dc-mcp/commit/c3b76d90f1c87338eb5516937d591bbbc8bc37ca))





# [0.41.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.40.0...v0.41.0) (2026-11-01)


### Bug Fixes

* **bitbucket:** drop the inert secondaryLimit search parameter ([679f069](https://github.com/b1ff/atlassian-dc-mcp/commit/679f069db2d56e05082e88b5ac510c850380d34f))
* **bitbucket:** fail clearly on invalid/substituted query ([a11585f](https://github.com/b1ff/atlassian-dc-mcp/commit/a11585f11ed07f7e5ee9e8aa98606b978b60aea8))
* **bitbucket:** return search snippets as plain source text ([57a7c2b](https://github.com/b1ff/atlassian-dc-mcp/commit/57a7c2beff113ef46546859689ca27f7d1089d8b)), closes [#x2](https://github.com/b1ff/atlassian-dc-mcp/issues/x2)


### Features

* **bitbucket:** add pagination to bitbucket_searchCode ([c770931](https://github.com/b1ff/atlassian-dc-mcp/commit/c770931b1bc51d4abff3de1ab28695ab1997b026))





# [0.40.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.39.0...v0.40.0) (2026-10-31)


### Features

* **confluence:** add contentType to confluence_uploadAttachment ([f7e7874](https://github.com/b1ff/atlassian-dc-mcp/commit/f7e7874e3821d038a334360d74061a8cc7277365))





# [0.39.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.38.0...v0.39.0) (2026-10-30)


### Features

* **confluence:** add exact find/replace edits to confluence_updateContent ([5608277](https://github.com/b1ff/atlassian-dc-mcp/commit/5608277b6d2bcaee837ef284003d17e9578f6406)), closes [#102](https://github.com/b1ff/atlassian-dc-mcp/issues/102)





# [0.38.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.37.0...v0.38.0) (2026-10-12)


### Features

* declare read-only tools with readOnlyHint ([5f2125b](https://github.com/b1ff/atlassian-dc-mcp/commit/5f2125b253ae6de111924875cadeac95952d3756))





# [0.37.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.36.2...v0.37.0) (2026-10-09)


### Features

* **bitbucket:** add repository browsing tool ([c849a8b](https://github.com/b1ff/atlassian-dc-mcp/commit/c849a8b84b60433e3d32b3bd339cd66db20561dd))





## [0.36.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.36.1...v0.36.2) (2026-10-09)


### Bug Fixes

* retry MCP publishing during npm propagation ([917b653](https://github.com/b1ff/atlassian-dc-mcp/commit/917b653706e71f7872ee2110377c95eb722319d8))





## [0.36.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.36.0...v0.36.1) (2026-10-09)


### Bug Fixes

* **bitbucket:** keep reviewers when updatePullRequest omits them ([58b9869](https://github.com/b1ff/atlassian-dc-mcp/commit/58b9869ed11468922948bf5950b0e8865e7c18e9))





# [0.36.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.35.0...v0.36.0) (2026-10-09)


### Features

* **bitbucket:** add bitbucket_getPullRequestBuilds tool ([0381a83](https://github.com/b1ff/atlassian-dc-mcp/commit/0381a83091054b4bc3fcc338432660772695792e))





# [0.35.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.34.0...v0.35.0) (2026-09-22)


### Bug Fixes

* **common:** match root canonicalization to promises.realpath on Windows ([9418742](https://github.com/b1ff/atlassian-dc-mcp/commit/94187426d6cc37daa5f81338e8f50253589cf073))


### Features

* **jira:** add watch/unwatch issue tools ([e3c72f9](https://github.com/b1ff/atlassian-dc-mcp/commit/e3c72f9fa7763598233c88f73ac712361c9b72f4))





# [0.34.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.33.0...v0.34.0) (2026-09-02)


### Features

* **bitbucket:** add bitbucket_createBranch tool ([e867ae1](https://github.com/b1ff/atlassian-dc-mcp/commit/e867ae125d307591fe842d588f1c8489071090bd))
* **bitbucket:** add pull request decline and reopen tools ([d6eb34c](https://github.com/b1ff/atlassian-dc-mcp/commit/d6eb34c3300323cc8c7ba51c89637edeeeaccbce))





# [0.33.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.32.0...v0.33.0) (2026-08-30)


### Bug Fixes

* use standard /api/2/issue/ endpoint instead of /agile/1.0/issue/ ([cd95e49](https://github.com/b1ff/atlassian-dc-mcp/commit/cd95e4967c0e7e4e18ff5e1d7189edc2c4805d9f)), closes [#79](https://github.com/b1ff/atlassian-dc-mcp/issues/79)


### Features

* **bitbucket:** add bitbucket_getBranchDiff tool ([f7fcd40](https://github.com/b1ff/atlassian-dc-mcp/commit/f7fcd40e2900a6ac70ca4577726cc1db1e95dd75))





# [0.32.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.31.0...v0.32.0) (2026-08-30)


### Bug Fixes

* **confluence:** reject self-referential parentId on updateContent. ([11745b9](https://github.com/b1ff/atlassian-dc-mcp/commit/11745b911fbfbe2a4005771a2bbfb465553b10cd))
* **jira:** document jira_linkIssues direction against the Jira UI ([79e0b1d](https://github.com/b1ff/atlassian-dc-mcp/commit/79e0b1d9e800d80ec6a5e40c0f0b6347fdade02b))


### Features

* **confluence:** allow moving pages via updateContent parentId ([9efae17](https://github.com/b1ff/atlassian-dc-mcp/commit/9efae17e5ab4dd82314e1a921b5ef8b8fc48bdef))





# [0.31.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.30.0...v0.31.0) (2026-08-30)


### Features

* **bitbucket:** implement bitbucket_getFileContent ([e9f9cec](https://github.com/b1ff/atlassian-dc-mcp/commit/e9f9cecc7d613ce11ead519c1b9b7fffdf55af77)), closes [#37](https://github.com/b1ff/atlassian-dc-mcp/issues/37)





# [0.30.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.29.0...v0.30.0) (2026-08-30)


### Features

* **bitbucket:** add blocker counts to PR comments summary ([0d3466b](https://github.com/b1ff/atlassian-dc-mcp/commit/0d3466b4bf14dfd06cd17e6db18075a48735c7db))
* **bitbucket:** add pull request merge tools behind an opt-in gateway ([bed3fda](https://github.com/b1ff/atlassian-dc-mcp/commit/bed3fdae2542d5e20d4fc3caefc042f2d69ae944))
* **bitbucket:** expose comment severity in compact and ack PR comment outputs ([c557914](https://github.com/b1ff/atlassian-dc-mcp/commit/c5579148c6f4151e15ae0b505733a4b201bc90c2))
* **bitbucket:** support resolving comment threads independently of task state ([1e5af9f](https://github.com/b1ff/atlassian-dc-mcp/commit/1e5af9febce8f211dc8229296110308c6987018c))
* **jira:** add tool to update issue comments ([d3925ad](https://github.com/b1ff/atlassian-dc-mcp/commit/d3925adc2af2ae43ec41d87929c39fdf41c7a6bc))





# [0.29.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.28.0...v0.29.0) (2026-07-26)


### Features

* add confluence_uploadAttachment tool ([b73cf9e](https://github.com/b1ff/atlassian-dc-mcp/commit/b73cf9ef1e296ca6639bf2a3f162d3f142115019))
* **attachments:** sandbox local filesystem access behind an opt-in gateway ([5cc1776](https://github.com/b1ff/atlassian-dc-mcp/commit/5cc177632d1441e1a644cb9db7396fbb9b754fe6))
* **confluence:** add confluence_downloadAttachment tool ([aae8aab](https://github.com/b1ff/atlassian-dc-mcp/commit/aae8aabd43602aece8da98c13a8052805ba0d14d))
* **confluence:** add versionIfExists flag to uploadAttachment ([1e0453f](https://github.com/b1ff/atlassian-dc-mcp/commit/1e0453fa01d984939def34a3da8a37927e13f4fe))





# [0.28.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.27.0...v0.28.0) (2026-07-22)


### Features

* add jira_uploadAttachment tool ([e19180f](https://github.com/b1ff/atlassian-dc-mcp/commit/e19180f9210c831f4827aa331a189fa4d3a72de7))
* **attachments:** sandbox local filesystem access behind an opt-in gateway ([2a22547](https://github.com/b1ff/atlassian-dc-mcp/commit/2a22547292a390a032642ad09bd09ede0808e9d7))
* **jira:** add jira_downloadAttachment tool ([31cbeef](https://github.com/b1ff/atlassian-dc-mcp/commit/31cbeefd00fde37b1245efbe975ea4d63db46758))





# [0.27.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.26.0...v0.27.0) (2026-07-18)


### Bug Fixes

* **jira:** avoid JSON parse error on empty response bodies ([3c55b59](https://github.com/b1ff/atlassian-dc-mcp/commit/3c55b591bd75ad850d8952d566277ba151b905d2))


### Features

* **jira:** add issue link and unlink tools ([217701e](https://github.com/b1ff/atlassian-dc-mcp/commit/217701ee570426c391999f4c8ec89d391977b84a))





# [0.26.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.25.0...v0.26.0) (2026-07-04)


### Features

* **bitbucket:** add code search tool ([cd39fdb](https://github.com/b1ff/atlassian-dc-mcp/commit/cd39fdb9bfdf341645245d3c31edb4cfe59be319))





# [0.25.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.24.0...v0.25.0) (2026-06-18)


### Features

* **bitbucket:** support posting comments as tasks and updating comments ([e278f47](https://github.com/b1ff/atlassian-dc-mcp/commit/e278f47ea0f76245612dc0144bd9538e79f749f3))





# [0.24.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.23.0...v0.24.0) (2026-06-18)


### Features

* **confluence:** support sliced content body reads ([0f96852](https://github.com/b1ff/atlassian-dc-mcp/commit/0f968528a284b296e93717610acbadc9239f6d44))





# [0.23.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.22.0...v0.23.0) (2026-06-18)


### Features

* **jira:** add customFields support to transitionIssue ([31799d5](https://github.com/b1ff/atlassian-dc-mcp/commit/31799d54afe640960c799c253c79d5dcec079d15))





# [0.22.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.21.0...v0.22.0) (2026-06-18)


### Features

* **jira:** add jira_getIssueDevelopmentInfo tool ([f2e9f0d](https://github.com/b1ff/atlassian-dc-mcp/commit/f2e9f0d50d0ed65a8f214b6909ab3ef6fd3fd518))





# [0.21.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.20.1...v0.21.0) (2026-06-18)


### Features

* **bitbucket:** add multiline comment support for pull request comments ([edaf6ea](https://github.com/b1ff/atlassian-dc-mcp/commit/edaf6ea9a200afa811a8546f492d05fb37c4fe52))





## [0.20.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.20.0...v0.20.1) (2026-06-18)

**Note:** Version bump only for package atlassian-dc-mcp





# [0.20.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.19.1...v0.20.0) (2026-06-08)


### Features

* **bitbucket:** support creating and updating pull requests as drafts ([190c19a](https://github.com/b1ff/atlassian-dc-mcp/commit/190c19a075285d18d8391bdb7fdd32feec605d32))





## [0.19.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.19.0...v0.19.1) (2026-05-24)


### Bug Fixes

* **bitbucket:** clarify that reviewers param requires 'name', not 'slug' ([59c45dc](https://github.com/b1ff/atlassian-dc-mcp/commit/59c45dc917d9abf05939335b4ea62671a462bcda))





# [0.19.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.18.0...v0.19.0) (2026-04-27)


### Features

* **setup:** add CLI flags and non-interactive mode ([7de53f0](https://github.com/b1ff/atlassian-dc-mcp/commit/7de53f0b23704e84324b59bbcb8d830a1596f44a))





# [0.18.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.17.1...v0.18.0) (2026-04-24)


### Features

* **setup:** validate credentials via product services with retry and friendly errors ([6056320](https://github.com/b1ff/atlassian-dc-mcp/commit/60563200e62b513fe8f3b5b4a190edfa1be25a13))





## [0.17.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.17.0...v0.17.1) (2026-04-23)


### Bug Fixes

* enhance resolveOpenApiBase to normalize and strip generated path suffixes ([30f0517](https://github.com/b1ff/atlassian-dc-mcp/commit/30f0517a985c2757cd33423d05b9937d86c54490))
* prevent double-concatenation of API base path after setup CLI ([39cd1c7](https://github.com/b1ff/atlassian-dc-mcp/commit/39cd1c7c6dc6dc842b110c6650002487df534dd5))





# [0.17.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.16.0...v0.17.0) (2026-04-23)


### Features

* add interactive setup CLI with secure credential storage ([f317903](https://github.com/b1ff/atlassian-dc-mcp/commit/f317903a9975b66442f54e520a5a1656a69d1a1b))





# [0.16.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.15.0...v0.16.0) (2026-04-14)


### Features

* add keywords to package.json for npm search visibility ([0735f27](https://github.com/b1ff/atlassian-dc-mcp/commit/0735f27600d8215ba0c11c48916d3edc844f01b5))
* improve supply-chain transparency (closes [#26](https://github.com/b1ff/atlassian-dc-mcp/issues/26)) ([98912b2](https://github.com/b1ff/atlassian-dc-mcp/commit/98912b26bddc4cafd847eb526fa8f76546576203))





# [0.15.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.14.3...v0.15.0) (2026-04-07)


### Features

* **bitbucket:** improve updatePullRequest tool descriptions to prevent missing version parameter ([7999012](https://github.com/b1ff/atlassian-dc-mcp/commit/7999012a7abad2fa55dc5a2300abef516bd92631))





## [0.14.3](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.14.2...v0.14.3) (2026-04-02)


### Bug Fixes

* **bitbucket:** normalize project key and repo slug casing in API calls ([35cf924](https://github.com/b1ff/atlassian-dc-mcp/commit/35cf924d78974f73d59f2d6879873eb8bbe027e8))





## [0.14.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.14.1...v0.14.2) (2026-04-02)


### Bug Fixes

* resolve npm audit vulnerabilities in dependencies ([96d5997](https://github.com/b1ff/atlassian-dc-mcp/commit/96d5997da6b0d55d7ec2c0cba38980e340bbdc13))





## [0.14.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.14.0...v0.14.1) (2026-04-01)


### Bug Fixes

* use proper version for MCP server responces ([d1f5e5b](https://github.com/b1ff/atlassian-dc-mcp/commit/d1f5e5b59c592921f940916af008363414aa4c0e))





# [0.14.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.13.0...v0.14.0) (2026-03-23)


### Features

* **bitbucket:** add automatic filtering out resolved comment threads in PR activities ([f44244e](https://github.com/b1ff/atlassian-dc-mcp/commit/f44244ee739c7aa56dc11836f63af121d0e3e2c6))





# [0.13.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.12.2...v0.13.0) (2026-03-21)


### Features

* add ability to specify external config file to MCP, to provide configuration to MCP without specifying credentials in the file ([c97d380](https://github.com/b1ff/atlassian-dc-mcp/commit/c97d38004ebc7e233ea276a36c2e233536d2d0ca))
* **bitbucket:** add token-optimized response modes ([9c8f3c8](https://github.com/b1ff/atlassian-dc-mcp/commit/9c8f3c8c99be2fffb7a32ecf14def5e004a11512))
* **confluence:** add token-optimized content shaping ([0a23201](https://github.com/b1ff/atlassian-dc-mcp/commit/0a232014c8de1d8f1c0d10d3e1d9377949ca90ad))
* **jira:** add configurable issue field projections ([06c50a9](https://github.com/b1ff/atlassian-dc-mcp/commit/06c50a978f8d2e7b0f8c9e8a6e7f7706dcc879ab))





## [0.12.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.12.1...v0.12.2) (2026-03-21)


### Bug Fixes

* **jira:** address [#16](https://github.com/b1ff/atlassian-dc-mcp/issues/16) exposing labels and other hints through the customFields in the description of the tool. Update docs as well to reflect it. ([979a5fa](https://github.com/b1ff/atlassian-dc-mcp/commit/979a5fab8290f300c57a812be1cff4faa885a0ab))





## [0.12.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.12.0...v0.12.1) (2026-03-21)


### Bug Fixes

* **bitbucket:** [#22](https://github.com/b1ff/atlassian-dc-mcp/issues/22) address the issue that replies in PRs are invisible to LLM ([bb22fa1](https://github.com/b1ff/atlassian-dc-mcp/commit/bb22fa1e8cc80f3983c08f58bd6cdd735f7eb9d7))





# [0.12.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.11.2...v0.12.0) (2026-03-18)


### Features

* add support for dashboard api ([a7b1eef](https://github.com/b1ff/atlassian-dc-mcp/commit/a7b1eef732b8d7ee8e9f32aee0c6d6502bf18c95))





## [0.11.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.11.1...v0.11.2) (2026-03-12)


### Bug Fixes

* **confluence:** escape quotes in space search query ([5583bd1](https://github.com/b1ff/atlassian-dc-mcp/commit/5583bd1a5ae4b1e0b5328d14d7ed0a4a5a36154f))
* **confluence:** robustly escape CQL search text and add test suite ([8104211](https://github.com/b1ff/atlassian-dc-mcp/commit/8104211a695b8411aa9e5f4ba8a977ada58d2157))





## [0.11.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.11.0...v0.11.1) (2026-03-12)

**Note:** Version bump only for package atlassian-dc-mcp





# [0.11.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.10.2...v0.11.0) (2026-03-09)


### Features

* **bitbucket:** add pending comment support and submitPullRequestReview tool ([0bd74c2](https://github.com/b1ff/atlassian-dc-mcp/commit/0bd74c2243524a5e8a9f7f7c464a01e18e9db884))





## [0.10.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.10.1...v0.10.2) (2026-03-09)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.10.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.10.0...v0.10.1) (2026-03-09)

**Note:** Version bump only for package atlassian-dc-mcp





# [0.10.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.12...v0.10.0) (2026-01-31)


### Features

* **jira:** add status transition tools ([47dbb0f](https://github.com/b1ff/atlassian-dc-mcp/commit/47dbb0f3ea522f44718ff02e4829d215968a740d))





## [0.9.12](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.11...v0.9.12) (2026-01-03)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.11](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.10...v0.9.11) (2026-01-03)


### Bug Fixes

* remove JSON formatting on tools response, to reduce tokens ([1367aa0](https://github.com/b1ff/atlassian-dc-mcp/commit/1367aa0056172d5ba4170e9fe249ced2ead7b57f))





## [0.9.10](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.9...v0.9.10) (2026-01-03)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.9](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.8...v0.9.9) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.8](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.7...v0.9.8) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.7](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.6...v0.9.7) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.6](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.3...v0.9.6) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.5](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.3...v0.9.5) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.4](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.3...v0.9.4) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.3](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.2...v0.9.3) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.9.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.0...v0.9.2) (2025-09-13)


### Features

* add scripts and workflow for MCP Registry publishing ([ca5e453](https://github.com/b1ff/atlassian-dc-mcp/commit/ca5e45340214bd9c62b5d1e8e370ee075c8c7eeb))





## [0.9.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.9.0...v0.9.1) (2025-09-13)

**Note:** Version bump only for package atlassian-dc-mcp





# [0.9.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.8.2...v0.9.0) (2025-09-13)


### Features

* preparation to publish to MCP registry ([1fdb772](https://github.com/b1ff/atlassian-dc-mcp/commit/1fdb772b419a5c472fafa2de4304e471471447c5))





## [0.8.3](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.8.0...v0.8.3) (2025-09-06)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.8.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.8.0...v0.8.2) (2025-09-06)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.8.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.8.0...v0.8.1) (2025-09-06)

**Note:** Version bump only for package atlassian-dc-mcp





# [0.8.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.7.0...v0.8.0) (2025-09-06)


### Features

* **jira:** introduce issue update functionality ([d9c20cb](https://github.com/b1ff/atlassian-dc-mcp/commit/d9c20cbcacc20a50131666a7276dedf46a5ee544))





# [0.7.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.6.0...v0.7.0) (2025-08-03)


### Bug Fixes

* update bitbucket tool name given that anthropic API does not accept long name generated by claude code. ([c670e7b](https://github.com/b1ff/atlassian-dc-mcp/commit/c670e7ba8e4c509cb486f72fedf012509e9234d2))


### Features

* **bitbucket:** add support for fetching pull request diffs based on the specified path ([29150f3](https://github.com/b1ff/atlassian-dc-mcp/commit/29150f32f37966e47bda3d4e322fef4923bf7df3))
* **bitbucket:** add support for PR changes and comments posting ([3b1f95b](https://github.com/b1ff/atlassian-dc-mcp/commit/3b1f95bcc3731cc787ffb76cfce710e980e1cb58))
* **bitbucket:** reduce size of PR comments ([125d990](https://github.com/b1ff/atlassian-dc-mcp/commit/125d9907eb1b7b81256e66b86b602ccc472e1200))
* **jira:** add support for custom fields when creating issues ([f931131](https://github.com/b1ff/atlassian-dc-mcp/commit/f9311314ee16ab7602c8ce016ff4f50a35bacdc3))





## [0.6.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.6.0...v0.6.1) (2025-05-26)


### Bug Fixes

* update bitbucket tool name given that anthropic API does not accept long name generated by claude code. ([c670e7b](https://github.com/b1ff/atlassian-dc-mcp/commit/c670e7ba8e4c509cb486f72fedf012509e9234d2))





# [0.6.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.5.0...v0.6.0) (2025-05-26)


### Features

* add the ability to read PR comments for bitbucket. ([3a895f5](https://github.com/b1ff/atlassian-dc-mcp/commit/3a895f5e353b62fb71985ea14d6b57a24740662b))





# [0.5.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.4...v0.5.0) (2025-05-14)


### Features

* **bitbucket:** add support of api base path instead of only host to support paths based installations. ([dea959b](https://github.com/b1ff/atlassian-dc-mcp/commit/dea959bf64493a90a9a5058db6bf80c462de2ee7))
* **confluence:** add support of a base path in configuration to be useful for the sub-path installation. ([e3e05dd](https://github.com/b1ff/atlassian-dc-mcp/commit/e3e05dd4dc18b9dca730ab4d50d90f54fbf116c8))
* **jira:** add support of api base path instead of only host to support paths based installations. ([e42cf70](https://github.com/b1ff/atlassian-dc-mcp/commit/e42cf70f885e2dda3e2cac5c02f697fbbb19cb98))





# [0.4.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.4...v0.4.0) (2025-05-03)


### Features

* **confluence:** add support of a base path in configuration to be useful for the sub-path installation. ([e3e05dd](https://github.com/b1ff/atlassian-dc-mcp/commit/e3e05dd4dc18b9dca730ab4d50d90f54fbf116c8))





## [0.3.5](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.4...v0.3.5) (2025-03-08)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.3.4](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.3...v0.3.4) (2025-03-08)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.3.3](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.2...v0.3.3) (2025-03-08)


### Bug Fixes

* **ci:** prevent package-lock.json from being incorrectly modified during publish ([670246c](https://github.com/b1ff/atlassian-dc-mcp/commit/670246c1ae69948c1e6640764477fa16b2bb830a))
* **confluence:** clearly indicate in tools descriptions that it is data center edition, so the LLMs can make fewer mistakes using it. ([3577d7c](https://github.com/b1ff/atlassian-dc-mcp/commit/3577d7c5bf4842fb4d0616d820d795d1e12f862d))





## [0.3.2](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.1...v0.3.2) (2025-03-07)


### Bug Fixes

* **jira:** indicate clearly in tools descriptions and in the fields descriptions that it is JIRA Data Center edition with own formats and own instance details. ([5747bb1](https://github.com/b1ff/atlassian-dc-mcp/commit/5747bb14277937be41a0f84d8a785f665e99f26e))





## [0.3.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.3.0...v0.3.1) (2025-03-03)


### Bug Fixes

* give confluence create a hint what format to use for body. ([d8167f0](https://github.com/b1ff/atlassian-dc-mcp/commit/d8167f0b4c18a634db6fde791be74e1e8b9a22a1))





# [0.3.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.2.1...v0.3.0) (2025-03-03)


### Features

* add jira client ([0bcb329](https://github.com/b1ff/atlassian-dc-mcp/commit/0bcb32979a6c638dc759375de118a7d0eb3604fc))
* improve error details for confluence and bitbucket so the LLM is able to correct itself based on the error. ([96f469f](https://github.com/b1ff/atlassian-dc-mcp/commit/96f469f6562c38f7460a4e13096b7f55d45acc1c))
* use generated JIRA client instead of third-pary one. ([ff88084](https://github.com/b1ff/atlassian-dc-mcp/commit/ff88084c8bf5751c9288426e0c9aa73badc690de))





## [0.2.1](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.2.0...v0.2.1) (2025-03-03)


### Bug Fixes

* trigger jira re-build and publish. ([835ea26](https://github.com/b1ff/atlassian-dc-mcp/commit/835ea26d33a8bad8d3319881e0fbd21fd4654573))





# [0.2.0](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.1.6...v0.2.0) (2025-03-02)


### Features

* **confluence:** switched to generated client and added ability to search spaces by text. ([e423671](https://github.com/b1ff/atlassian-dc-mcp/commit/e4236719b6fc7b7a9122c910496376e12b7e9a97))





## [0.1.6](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.1.5...v0.1.6) (2025-03-02)


### Bug Fixes

* trigger jira re-build and publish. ([02454af](https://github.com/b1ff/atlassian-dc-mcp/commit/02454affd0e286675dca30523d9f47d6ef2dcc29))





## [0.1.5](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.1.4...v0.1.5) (2025-03-02)


### Bug Fixes

* **bitbucket:** remove dependencies from node-fetch polyfill since it is supported by node natively ([6268835](https://github.com/b1ff/atlassian-dc-mcp/commit/6268835a4ef80009b78f42dca073a04e0aca61e4))





## [0.1.4](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.1.3...v0.1.4) (2025-03-02)

**Note:** Version bump only for package atlassian-dc-mcp





## [0.1.3](https://github.com/b1ff/atlassian-dc-mcp/compare/v0.1.2...v0.1.3) (2025-03-02)


### Bug Fixes

* correct bin configurations and the relative paths. ([0bed1aa](https://github.com/b1ff/atlassian-dc-mcp/commit/0bed1aa86e94a1d0d589b43d1c50fad55025eb2c))





## 0.1.2 (2025-03-02)


### Bug Fixes

* binary executable is now non compiled ones. ([18fa866](https://github.com/b1ff/atlassian-dc-mcp/commit/18fa8661d71e3b1246f35869bec0acefe7ac2df5))





## 0.1.1 (2025-03-02)

**Note:** Version bump only for package atlassian-dc-mcp
