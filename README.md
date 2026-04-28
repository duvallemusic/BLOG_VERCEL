# Blog com App Router (Next.js)

Aplicacao de blog criada com Next.js usando App Router, rotas dinamicas por `slug`, carregamento de dados no servidor e SEO dinamico com `generateMetadata`.

## Funcionalidades

- Listagem de artigos na home (`app/page.tsx`)
- Rota dinamica para artigo (`app/artigos/[slug]/page.tsx`)
- Data fetching com Server Components (sem `useEffect` nas paginas)
- Geração de `slug` com `slugify`
- SEO dinamico por artigo (`title` e `description`)
- SSG com `generateStaticParams` e `dynamic = "force-static"`

## Estrutura principal

```txt
app/
  artigos/[slug]/page.tsx
  layout.tsx
  page.tsx
data/
  artigos.json
lib/
  artigos.ts
```

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm

## Instalação

```bash
npm install
```

## Rodando em desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```

## Fonte de dados (JSON local ou API)

Por padrão, o projeto usa `data/artigos.json`.

No arquivo `lib/artigos.ts`:

- `ARTIGOS_SOURCE=local` -> usa JSON local
- `ARTIGOS_SOURCE=api` -> busca da API definida em `ARTIGOS_API_URL`

### Exemplo com API

Crie um arquivo `.env.local`:

```env
ARTIGOS_SOURCE=api
ARTIGOS_API_URL=https://crudcrud.com/api/SUA_CHAVE/artigos
```

Se nao definir essas variaveis, a aplicacao continua funcionando com o JSON local.

## SEO dinamico

Na rota `app/artigos/[slug]/page.tsx`, a funcao `generateMetadata` gera:

- `title` especifico para cada artigo
- `description` com base na descricao do artigo

Isso melhora indexacao e compartilhamento.

## Observacoes

- As paginas do App Router sao Server Components por padrao.
- O carregamento dos artigos acontece no servidor com funcoes `async`.
