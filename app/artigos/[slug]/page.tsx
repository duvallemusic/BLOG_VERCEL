import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarArtigoPorSlug, listarArtigos } from "@/lib/artigos";

type ArtigoPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-static";

export async function generateStaticParams() {
  const artigos = await listarArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug
  }));
}

export async function generateMetadata({
  params
}: ArtigoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await buscarArtigoPorSlug(slug);

  if (!artigo) {
    return {
      title: "Artigo nao encontrado | Blog Vercel",
      description: "O artigo solicitado nao foi encontrado."
    };
  }

  return {
    title: `${artigo.titulo} | Blog Vercel`,
    description: artigo.descricao
  };
}

export default async function ArtigoPage({ params }: ArtigoPageProps) {
  const { slug } = await params;
  const artigo = await buscarArtigoPorSlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main className="container">
      <article className="detalhe-artigo">
        <h1>{artigo.titulo}</h1>
        <p className="meta-artigo">
          Por {artigo.autor} em{" "}
          {new Date(artigo.dataPublicacao).toLocaleDateString("pt-BR")}
        </p>
        <p>{artigo.conteudo}</p>
      </article>
    </main>
  );
}
