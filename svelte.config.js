import adapter from '@sveltejs/adapter-static';

const dev = process.env.NODE_ENV === 'development';
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isUserSite = repository.endsWith('.github.io');
const basePath = process.env.BASE_PATH ?? (repository && !isUserSite ? `/${repository}` : '');

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: '404.html',
      precompress: false
    }),
    paths: {
      base: dev ? '' : basePath
    }
  }
};

export default config;
