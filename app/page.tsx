import Link from "next/link";
import { listarArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function HomePage() {
  const artigos = await listarArtigos();

  return (
    <main className="container">
      <h1>Artigos do Blog</h1>
      <p>Conteudo carregado no servidor com App Router.</p>

      <section className="lista-artigos">
        {artigos.map((artigo) => (
          <article key={artigo.id} className="card-artigo">
            <h2>
              <Link href={`/artigos/${artigo.slug}`}>{artigo.titulo}</Link>
            </h2>
            <p>{artigo.descricao}</p>
            <small>
              Por {artigo.autor} em{" "}
              {new Date(artigo.dataPublicacao).toLocaleDateString("pt-BR")}
            </small>
          </article>
        ))}
      </section>
    </main>
  );
}
