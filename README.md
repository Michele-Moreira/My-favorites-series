# 🎬 Minhas Séries Favoritas

Galeria com as séries que eu mais gosto, com página de detalhe para cada uma, busca e filtro por gênero.
Os dados de cada série (resumo, temporadas, nota, criadores) vêm ao vivo do TMDB.

🔗 **Acesse:** https://my-favorites-series.vercel.app

![Galeria de séries](docs/preview.jpeg)

![Página da série Loki, com dados do TMDB](docs/serie.jpeg)

## Funcionalidades

- Galeria com as capas de 27 séries, na ordem das minhas favoritas
- Página de detalhe para cada série, com resumo, gêneros, temporadas, nota do público e quem criou,
  tudo vindo do TMDB
- Busca pelo nome da série, que funciona com ou sem acento ("invencivel" encontra "Invencível")
- Filtro por gênero, que pode ser combinado com a busca e fica salvo no endereço da página
- Tema claro e escuro, que começa igual ao do seu sistema e lembra a sua escolha
- Telas de carregando, de erro e de "página não encontrada"
- Layout responsivo, do celular ao desktop

## Antes e depois

Este foi o meu primeiro projeto, feito em 2025 só com HTML e CSS. Cada série tinha a sua própria página, então
eram 14 arquivos HTML praticamente iguais, onde só mudava o conteúdo. Para colocar uma série nova, eu precisava
criar mais um arquivo e mexer na galeria à mão.

Em 2026 eu refiz o projeto em React. Hoje as séries ficam em uma lista só, e **um** componente monta a página
de qualquer série a partir do endereço (`/serie/84958` é o Loki, por exemplo). Os textos não são mais escritos à mão:
vêm do TMDB. Para adicionar uma série nova, basta acrescentar uma linha na lista. Aproveitei para incluir o que
a versão antiga não tinha: busca e filtro.

A primeira versão está guardada na pasta [`legacy/`](legacy/), e o CSS dela continua sendo a base do visual.

## Tecnologias

- React + TypeScript
- Vite
- React Router
- API do TMDB, chamada por uma função da Vercel
- Vitest
- CSS puro (flex-box e grid)
- Deploy na Vercel

## O que aprendi

- **Separar os dados da tela:** criar um `type` para a série me fez pensar no formato de cada informação.
  O gênero virou uma lista para poder filtrar, e a nota virou número para poder ordenar.
- **Componentes e listas:** com `.map()`, um único `SerieCard` substitui as capas escritas à mão. Também
  entendi para que serve o `key` e por que ele precisa ser único.
- **Estado com `useState`:** a busca e o filtro guardam o que a pessoa digitou ou escolheu, e a galeria se
  atualiza sozinha a cada mudança. Depois passei o filtro para o endereço da página (`useSearchParams`), para
  ele não sumir quando a pessoa volta da página de uma série.
- **Rotas:** com o React Router, o endereço da página (`:id`) diz qual série mostrar. Os endereços antigos,
  com o nome da série, redirecionam para o novo. Também aprendi que a Vercel precisa de um `vercel.json`
  para não dar erro 404 quando alguém abre esse endereço direto.
- **Buscar dados de uma API:** um hook próprio (`useSerie`) pede os dados ao TMDB e controla as telas de
  carregando e de erro.
- **Proteger a chave da API:** o token do TMDB não vai para o navegador. No meu computador, o Vite repassa o
  pedido; no ar, quem repassa é uma função da Vercel (`api/tmdb.ts`), que só aceita os caminhos que o site usa.
- **Context API:** o tema mora num contexto (`TemaProvider`) e qualquer componente lê com o hook `useTema`,
  sem precisar passar o tema de componente em componente. O CSS só troca o valor das variáveis de cor quando o
  `<html>` ganha `data-tema="claro"`.
- **Testes:** escrevi meus primeiros testes com Vitest, para as funções que formatam os dados e para a busca
  sem acento.
- **TypeScript como rede de segurança:** ele avisou na hora quando eu usei um campo que não existia. Mas ele
  não confere se uma imagem existe de verdade, e isso eu aprendi testando.

## Como rodar no seu computador

1. Crie uma conta no [TMDB](https://www.themoviedb.org/) e gere um token de leitura da API.
2. Crie um arquivo `.env.local` na raiz com `TMDB_TOKEN=seu_token`.
3. Rode:

```bash
npm install
npm run dev
```

Para rodar os testes: `npm test`.

---

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.
