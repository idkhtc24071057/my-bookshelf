export default function BookCard({
  emoji = "📘",
  title,
  author,
  pages,
  desc,
  rating = 0,
  isRead = false,
  isBest = false,
}) {
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  const titleStyle = {fontWeight: "bold",};

  return (
    <div className="book-card" title={desc}>
      {/* 책 제목 */}
      <h3 className="book-title" style={titleStyle}>
        {emoji} {title}
        {isBest && <span className="best-badge">BEST</span>}
      </h3>
      <p className="book-author">
        {author} · {pages}쪽
      </p>
      <p className="book-rating">{stars}</p>
      <p className="book-status">{isRead ? "✅ 다 읽음" : "📖 읽는 중"}</p>
      <p className="book-desc">{desc}</p>
    </div>
  );
}
