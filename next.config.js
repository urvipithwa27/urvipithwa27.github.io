/** @type {import('next').NextConfig} */
// const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
// const isUserSite = repoName.endsWith('.github.io');
// const basePath =
//   process.env.GITHUB_ACTIONS && !isUserSite && repoName ? `/${repoName}` : '';

// const nextConfig = {
//   output: 'export',
//   images: {
//     unoptimized: true,
//   },
//   env: {
//     LAST_UPDATED: process.env.LAST_UPDATED,
//     NEXT_PUBLIC_BASE_PATH: basePath,
//   },
//   ...(basePath ? { basePath, assetPrefix: basePath } : {}),
// };

// module.exports = nextConfig;

const nextConfig = {
    env: {
        LAST_UPDATED: process.env.LAST_UPDATED,
    },
}

module.exports = nextConfig
