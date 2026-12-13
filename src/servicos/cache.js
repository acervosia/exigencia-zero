const nome = 'exigencia-zero-VERSAO'
const arquivos = ARQUIVOS
self.addEventListener('install', evento => {
  evento.waitUntil(caches.open(nome).then(cache => cache.addAll(arquivos)))
})
self.addEventListener('activate', evento => {
  evento.waitUntil(caches.keys().then(chaves => Promise.all(chaves
    .filter(c => c.startsWith('exigencia-zero-') && c !== nome)
    .map(c => caches.delete(c)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', evento => {
  const url = new URL(evento.request.url)
  if (evento.request.method !== 'GET' || url.origin !== location.origin) return
  const alvo = url.pathname === '/' ? '/index.html' : url.pathname
  if (!arquivos.includes(alvo)) return
  evento.respondWith(caches.open(nome).then(async cache => (await cache.match(alvo)) || fetch(evento.request)))
})
