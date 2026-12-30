import { defineConfig, lazyPlugins } from 'vite-plus';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig((_env) => {
  const svPlugin = svelte({
    compilerOptions: {
      runes: (o) => (o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
      experimental: { async: true },
    },
  });

  return {
    plugins: lazyPlugins(() => [svPlugin]),
    base: '/basejuso-playground/',
    build: { minify: 'oxc' },
    preview: { port: 8000 },
    server: { port: 8000 },

    fmt: {
      ignorePatterns: ['pnpm-lock.yaml'],
      useTabs: false,
      tabWidth: 2,
      singleQuote: true,
      sortPackageJson: true,
    },
    lint: {
      jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
      rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
      options: { typeAware: true, typeCheck: true },
    },
  };
});
