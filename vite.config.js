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
                '@chakra-ui', '@ark-ui', '@zag-js', '@pandacss', '@emotion', 'next-themes',
                'stylis', 'hoist-non-react-statics', 'react-is',
                'framer-motion', 'motion-dom', 'motion-utils'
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
