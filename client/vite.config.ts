import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

/**
 * Lists the JS chunks the hero's 3D scene needs (minus what the entry already loads) in index.html,
 * so the home page can start fetching them at once instead of after the app has booted.
 */
function preloadHero3d(): Plugin {
  return {
    name: 'preload-hero-3d',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;
        const walk = (name: string, into: Set<string>) => {
          const c = bundle[name];
          if (!c || c.type !== 'chunk' || into.has(name)) return;
          into.add(name);
          c.imports.forEach((i) => walk(i, into));
        };
        const eager = new Set<string>();
        const hero = new Set<string>();
        for (const [name, c] of Object.entries(bundle)) {
          if (c.type !== 'chunk') continue;
          if (c.isEntry) walk(name, eager);
          if (c.facadeModuleId?.endsWith('/three/HeroScene.tsx')) walk(name, hero);
        }
        const files = [...hero].filter((f) => !eager.has(f)).map((f) => '/' + f);
        return html.replace('/*HERO_CHUNKS*/[]', JSON.stringify(files));
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadHero3d()],
  resolve: {
    alias: { '@shared': fileURLToPath(new URL('../shared', import.meta.url)) },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          'motion-vendor': ['framer-motion'],
        },
      },
    },
  },
  server: {
    port: 5173,
    fs: { allow: ['..'] },
    proxy: { '/api': { target: 'http://localhost:5050', changeOrigin: true } },
  },
});
