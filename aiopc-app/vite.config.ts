import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  const virtualPrefix = '\0figma-asset:'
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return virtualPrefix + id
      }
    },
    load(id) {
      if (id.startsWith(virtualPrefix)) {
        const raw = id.slice(virtualPrefix.length) // figma:asset/xxx.png
        const filename = raw.replace('figma:asset/', '')
        // 使用文件名作为 seed 生成稳定的 picsum 占位图，保证每次相同文件名得到同一张图
        const seed = filename.replace(/[^a-zA-Z0-9]/g, '').slice(0, 20) || 'placeholder'
        const url = `https://picsum.photos/seed/${seed}/800/800`
        // 作为默认导出返回字符串 URL，模拟静态资源 import 行为
        return `export default ${JSON.stringify(url)}`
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
      '@aiopc/supply-workflow': path.resolve(__dirname, '../aiopc-shared/supply-workflow-client.ts'),
      '@aiopc/erp-sync': path.resolve(__dirname, '../aiopc-shared/erp-sync-client.ts'),
      '@aiopc/business-rules': path.resolve(__dirname, '../aiopc-shared/business-rules.ts'),
    },
  },
})
