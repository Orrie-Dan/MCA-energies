import { defineConfig, loadEnv } from 'vite'
import { readdirSync } from 'node:fs'

export default defineConfig(({ command, mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const review = mode === 'review' || env.MCA_REVIEW === '1' || (command === 'serve' && mode === 'development')
  const files = readdirSync('public', { recursive:true })
    .filter(file => /\.(glb|pdf)$/i.test(file))
    .map(file => '/' + file.replaceAll('\\','/'))
  return {
    optimizeDeps: { entries:['index.html'] },
    server: { watch:{ ignored:['**/references/**','**/out/**','**/.next*/**'] } },
    esbuild: { jsx:'automatic' },
    define: {
      __PUBLIC_FILES__: JSON.stringify(files),
      'process.env.MCA_REVIEW': JSON.stringify(review ? '1' : '0'),
      'process.env.NEXT_PUBLIC_ENQUIRY_URL': JSON.stringify(env.VITE_ENQUIRY_URL ?? env.NEXT_PUBLIC_ENQUIRY_URL ?? ''),
      'process.env.NEXT_PUBLIC_ENQUIRY_PREVIEW': JSON.stringify(env.VITE_ENQUIRY_PREVIEW ?? env.NEXT_PUBLIC_ENQUIRY_PREVIEW ?? '0')
    },
    plugins: [{
      // The two bundled GSAP distributions use UMD. Give them module-local exports.
      name:'mca-gsap',
      transform(code,id) {
        const match = id.match(/\/vendor\/(gsap|ScrollTrigger)\.min\.js$/)
        if (match) return 'const api = {};\n(function(module,exports){\n' + code +
          '\n})({exports:api},api);\nexport const ' + match[1] + ' = api.' + match[1]
      }
    }],
    build: { outDir:'out', assetsDir:'static' },
    preview: { port:4173 }
  }
})
