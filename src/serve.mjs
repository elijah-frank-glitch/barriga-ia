import { createServer } from 'node:http'
import { createReadStream, statSync, readFileSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
const types = { '.pdf':'application/pdf','.png':'image/png', '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.vtt':'text/vtt; charset=utf-8','.mp4':'video/mp4','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.json':'application/json' }
const dir = resolve('dist')
const headers = Object.fromEntries(JSON.parse(readFileSync('vercel.json')).headers[0].headers.map(({key,value})=>[key,value]))
export const server = createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
  let path
  try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname) } catch {return res.writeHead(400).end()}
  if (path.includes('\\') || path.includes('\0') || path.includes('..')) return res.writeHead(400).end()
  if (path === '/') path='/index.html'
  const asset = resolve(dir,'.'+path+(extname(path)?'':'.html'))
  if(!asset.startsWith(dir+sep)) return res.writeHead(400).end()
  const stat = statSync(asset, {throwIfNoEntry:false})
  if(!stat?.isFile()) { res.writeHead(404,{...headers,'Content-Type':types['.html']}); return createReadStream(resolve(dir,'404.html')).pipe(res) }
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
  const start = range ? Number(range[1]) : 0, end = range?.[2] ? Math.min(Number(range[2]),stat.size-1) : stat.size-1
  if (start>end||start>=stat.size) return res.writeHead(416).end()
  if(range) res.setHeader('Content-Range',`bytes ${start}-${end}/${stat.size}`)
  res.writeHead(range?206:200,{...headers,'Content-Type':types[extname(asset)]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes'})
  if(req.method==='HEAD') return res.end()
  createReadStream(asset,{start,end}).pipe(res)
})
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port))
