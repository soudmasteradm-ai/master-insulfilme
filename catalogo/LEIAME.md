# Catálogo de trabalhos (página oculta)

Endereço para enviar aos clientes: https://mastersoundofc.com.br/catalogo/

- Não aparece no menu do site, não está no sitemap e tem `noindex` (o Google não lista).
- Links diretos por menu: `/catalogo/#volante`, `/catalogo/#insulfilme`, `/catalogo/#outros`.
- Cada vídeo tem link próprio (botão compartilhar no player), ex.: `/catalogo/#volante/ms-01-capa-volante-gol-g7`.

## Adicionar fotos e vídeos novos
1. Vídeo/foto em `catalogo/midia/` (vídeo em MP4 H.264, 720p).
2. Capa (primeiro quadro, 432x768 WebP) em `catalogo/capas/` com o mesmo nome.
3. Uma linha nova em `catalogo/itens.js`, na categoria certa.

Preços e textos das opções também ficam em `catalogo/itens.js` (`mostrarPrecos: false` esconde os valores).
