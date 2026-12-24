import { fileURLToPath } from 'node:url';

import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

import { imagetools } from 'vite-imagetools';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';

export default {
  base: './',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },

  css: {
    preprocessorOptions: {
      scss: { additionalData: "@use '@/styles/helpers' as *;\n" },
    },
  },

  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),

    tailwindcss(),
    imagetools(),

    svgr(),
  ],
};
