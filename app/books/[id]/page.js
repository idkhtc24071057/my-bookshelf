import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import books from "@/data/books";
import genres from "@/data/genres";

function findBook(id) {
  return books.find((book) => book.id === Number(id));
}

export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = findBook(id);
  return { title: book ? book.title : "없는 책" };
}

export default function BookDetailPage({ params }) {
  return (
    <main className="container">
      <Link href="/" className="back">
        ← 책장으로
      </Link>

      <Suspense fallback={<p className="loading">📚 불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = findBook(id);

  if (!book) notFound();

  const genreInfo = genres.find((genre) => genre.key === book.genre);
  const stars = "★".repeat(book.rating) + "☆".repeat(5 - book.rating);

  return (
    <article className="detail">
      <div className="detail-emoji">{book.emoji || "📘"}</div>
      <p className="detail-genre">
        {genreInfo ? genreInfo.label : book.genre}
      </p>
      <h1 className="detail-title">
        {book.title}
        {book.isBest && <span className="best-badge">BEST</span>}
      </h1>
      <p className="book-author">
        {book.author}
        {book.pages > 0 && ` · ${book.pages}쪽`}
      </p>
      <p className="book-rating">{stars}</p>
      <p className="detail-desc">{book.desc}</p>
    </article>
  );
}
