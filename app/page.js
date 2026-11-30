import books from "@/data/books";
import BookShelfNoSSR from "@/components/BookShelfNoSSR";

export default function Home() {
  return (
    <main className="container">
      <h1>📚 나의 책장</h1>

      <BookShelfNoSSR initialBooks={books} />
    </main>
  );
}
