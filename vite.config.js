import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Rolldown matches chunk groups by module path, so each group lists the
// packages it depends on as well (Rollup's object form pulled those in itself)
const nodeModules = (...packages) =>
  new RegExp(`[\\\\/]node_modules[\\\\/](${packages.join('|')})[\\\\/]`)

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.md'],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: nodeModules('react', 'react-dom', 'scheduler', 'react-router', 'react-router-dom'),
            },
            {
              name: 'chakra',
              test: nodeModules(
                '@chakra-ui', '@emotion', 'framer-motion', 'motion-dom', 'motion-utils',
                '@zag-js', '@popperjs', 'react-remove-scroll', 'react-remove-scroll-bar',
                'react-focus-lock', 'focus-lock', 'react-clientside-effect', 'react-fast-compare',
                'aria-hidden', 'use-callback-ref', 'use-sidecar', 'react-style-singleton',
                'get-nonce', 'detect-node-es', 'tslib', 'stylis', 'hoist-non-react-statics',
                'copy-to-clipboard', 'toggle-selection', 'framesync', 'lodash.mergewith',
                'color2k', 'react-is'
              ),
            },
            {
              name: 'i18n',
              test: nodeModules('i18next', 'react-i18next', 'html-parse-stringify', 'void-elements'),
            },
          ],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})
