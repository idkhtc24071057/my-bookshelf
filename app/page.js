import books from "@/data/books";
import GenreSection from "@/components/GenreSection";

export default function Home() {
  const genres = [
    { key: "novel", label: "📖 소설" },
    { key: "essay", label: "☕ 에세이" },
    { key: "it", label: "💻 IT" },
    { key: "poem", label: "✒️ 시" },
  ];

  const totalCount = books.length;
  const readCount = books.filter((b) => b.isRead).length;
  const progress =
    totalCount === 0 ? 0 : Math.round((readCount / totalCount) * 100);

  const fiveStarBooks = books.filter((b) => b.rating === 5);

  return (
    <main className="container">
      <h1>📚 나의 책장</h1>

      <div className="stats">
        <div className="stat-card">
          전체 <strong>{totalCount}</strong>권
        </div>
        <div className="stat-card">
          다 읽은 책 <strong>{readCount}</strong>권
        </div>
        <div className="stat-card">
          독서 진행률 <strong>{progress}</strong>%
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {fiveStarBooks.length > 0 && (
        <p className="recommend">
          ⭐ 별점 5점 추천: {fiveStarBooks.map((b) => b.title).join(", ")}
        </p>
      )}

      {genres.map((genre) => (
        <GenreSection
          key={genre.key}
          label={genre.label}
          books={books.filter((b) => b.genre === genre.key)}
        />
      ))}
    </main>
  );
}
