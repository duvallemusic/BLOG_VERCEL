import slugify from "slugify";
import artigosJson from "@/data/artigos.json";

export type Artigo = {
  id: string;
  titulo: string;
  descricao: string;
  autor: string;
  dataPublicacao: string;
  conteudo: string;
  slug: string;
};

type FonteDados = "local" | "api";

const FONTE_DADOS = (process.env.ARTIGOS_SOURCE ?? "local") as FonteDados;
const API_URL = process.env.ARTIGOS_API_URL;

const slugifyTitulo = (titulo: string) =>
  slugify(titulo, { lower: true, strict: true, locale: "pt" });

function normalizarArtigos(artigos: Omit<Artigo, "slug">[]): Artigo[] {
  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugifyTitulo(artigo.titulo)
  }));
}

async function buscarArtigosDaApi(): Promise<Artigo[]> {
  if (!API_URL) {
    throw new Error(
      "Defina ARTIGOS_API_URL para usar ARTIGOS_SOURCE=api."
    );
  }

  const resposta = await fetch(API_URL, {
    cache: "no-store"
  });

  if (!resposta.ok) {
    throw new Error("Nao foi possivel carregar artigos da API.");
  }

  const artigos = (await resposta.json()) as Omit<Artigo, "slug">[];
  return normalizarArtigos(artigos);
}

export async function listarArtigos(): Promise<Artigo[]> {
  if (FONTE_DADOS === "api") {
    return buscarArtigosDaApi();
  }

  return normalizarArtigos(artigosJson);
}

export async function buscarArtigoPorSlug(slug: string): Promise<Artigo | null> {
  const artigos = await listarArtigos();
  return artigos.find((artigo) => artigo.slug === slug) ?? null;
}
