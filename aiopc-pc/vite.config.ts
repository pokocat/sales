import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

function figmaVersionedPackageResolver() {
  return {
    name: 'figma-versioned-package-resolver',
    async resolveId(id, importer, options) {
      const match = id.match(/^(@[^/]+\/[^/@]+|[^/@]+)@\d+(?:\.\d+)*(.*)$/)

      if (!match) {
        return
      }

      return this.resolve(`${match[1]}${match[2]}`, importer, {
        ...options,
        skipSelf: true,
      })
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    figmaVersionedPackageResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@aiopc/supply-domain': path.resolve(__dirname, '../aiopc-shared/supply-domain.ts'),
      '@aiopc/erp-sync': path.resolve(__dirname, '../aiopc-shared/erp-sync-client.ts'),
      '@aiopc/supply-workflow': path.resolve(__dirname, '../aiopc-shared/supply-workflow-client.ts'),
      '@aiopc/business-rules': path.resolve(__dirname, '../aiopc-shared/business-rules.ts'),
    },
  },
})
