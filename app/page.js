import books from "@/data/books";
import BookShelfNoSSR from "@/components/BookShelfNoSSR";

export default function Home() {
  return (
    <main className="container">
      <h1>📖 내 책 목록</h1>

      <BookShelfNoSSR initialBooks={books} />
    </main>
  );
}
