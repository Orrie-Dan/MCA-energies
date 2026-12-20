import { build } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const mode = process.argv.includes('--review') ? 'review' : 'production'
await build({mode})
const server = 'node_modules/.vite/mca-render'
await build({mode, build:{ ssr:'src/render.tsx', outDir:server, copyPublicDir:false, emptyOutDir:true,
  rollupOptions:{output:{entryFileNames:'render.mjs'}} }})
const { paths, render } = await import(pathToFileURL(resolve(server,'render.mjs')))
const template = await readFile('out/index.html','utf8')
for (const path of paths) {
  const {lang, metadata, html} = render(path)
  const page = template.replace('lang="en"', 'lang="'+lang+'"')
    .replace('<!--metadata-->', () => metadata).replace('<!--page-->', () => html)
  await mkdir('out'+path,{recursive:true})
  await writeFile('out'+path+'index.html',page)
}
const entry = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>MCA Energies</title>'
const link = '<a href="/en/">MCA Energies</a></html>'
await writeFile('out/index.html',entry+'<meta http-equiv="refresh" content="0;url=/en/">'+link)
await writeFile('out/404.html',entry+link)
console.log('Prerendered '+paths.length+' pages in out/')
