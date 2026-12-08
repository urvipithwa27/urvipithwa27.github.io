/** @type {import('next').NextConfig} */
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isUserSite = repoName.endsWith('.github.io');
const basePath =
  process.env.GITHUB_ACTIONS && !isUserSite && repoName ? `/${repoName}` : '';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    LAST_UPDATED: process.env.LAST_UPDATED,
  },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

module.exports = nextConfig;
