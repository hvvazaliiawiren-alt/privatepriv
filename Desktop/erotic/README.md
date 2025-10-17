# Toque Picante — Site estático para GitHub Pages

Breve guia para publicar esta página estática no GitHub Pages.

O que está neste diretório:

- `index.html` — página principal.
- `css/styles.css` — estilos.
- `js/main.js` — script para CTA e ano no rodapé.
- `assets/ester.jpg` — (incluído). Sua foto foi colocada aqui como `ester.jpg`.

Como publicar:

1. Crie um repositório no GitHub (por exemplo `toque-picante`).
2. Faça commit dos arquivos deste diretório.
3. Coloque sua foto em `assets/ester.jpg`.
4. No arquivo `js/main.js` atualize `checkoutUrl` para o link real do checkout.

Kiwify — como obter o link do checkout

1. Entre na sua conta Kiwify e vá no produto que corresponde ao curso "Toque Picante".
2. Na página do produto procure pelo botão ou opção de "Link de compra" ou "Checkout". A Kiwify geralmente fornece um link público no formato:

	https://kiwify.com.br/product/SEU_ID_AQUI

3. Copie esse link e cole no arquivo `js/main.js` substituindo `SEU_ID_AQUI` na variável `checkoutUrl`.

Exemplo:

```js
const checkoutUrl = 'https://kiwify.com.br/product/abcd1234';
```

Se preferir, você também pode configurar o botão para abrir um modal ou usar um widget da Kiwify — envie o snippet que a Kiwify fornecer e eu posso integrar.
5. No GitHub, vá em Settings → Pages e selecione a branch principal (`main`/`master`) e a pasta `/ (root)` como source. Salve.

Considerações de conteúdo:

- O tom do site é sugestivo e focado na instrutora. Evite imagens explícitas e respeite as regras de plataformas de hospedagem.
