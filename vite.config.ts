import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

export default defineConfig({
  plugins: [react(), tailwind(), {
    name: 'preparar-cache',
    apply: 'build',
    closeBundle() {
      const arquivos = readdirSync('dist', { recursive: true, withFileTypes: true })
        .filter(a => a.isFile() && a.name !== 'sw.js')
        .map(a => (a.parentPath + '/' + a.name).replaceAll('\\', '/').split('dist/').pop()!)
      const hash = createHash('sha256')
      for (const nome of arquivos) hash.update(readFileSync('dist/' + nome))
      const codigo = readFileSync('src/servicos/cache.js', 'utf8')
      writeFileSync('dist/sw.js', codigo.replace('VERSAO', hash.digest('hex').slice(0, 16))
        .replace('ARQUIVOS', JSON.stringify(arquivos.map(nome => '/' + nome))))
    },
  }],
})
