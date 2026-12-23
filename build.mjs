// Run with node build.mjs for GitHub Pages, or node build.mjs --hospital for handoff.
import {mkdirSync,writeFileSync,copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {html,index,pages} from './src/layout.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const hospital = process.argv.includes('--hospital')
const out = hospital ? 'dist' : 'docs'
mkdirSync(out+'/assets', {recursive:true})
if (hospital) {
  for (const file of ['mark.svg','chimei.png','lungs.webp','learn.webp','copd.webp','ventilator.webp','style.css','site.js','internship.pdf'])
    copyFileSync('docs/assets/'+file, 'dist/assets/'+file)
}
const write = (name,contents) => writeFileSync(`${out}/${name}`,contents.replace(/[ \t]+$/gm,'')+'\n','utf8')
write('assets/search-index.js', 'window.RT_INDEX = '+JSON.stringify(index,null,2)+';')
write('index.html',html(null,!hospital))
for(const page of pages) write(page.id+'.html',html(page,!hospital))
console.log(`Built ${pages.length+1} pages in ${out}/${hospital?' (hospital)':' (preview)'}`)
