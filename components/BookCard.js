import Link from "next/link";
import ReadButton from "@/components/ReadButton";
import StarRating from "@/components/StarRating";

export default function BookCard({
  id,
  emoji = "📘",
  title,
  author,
  pages,
  desc,
  rating = 0,
  isRead = false,
  isBest = false,
  isMine = false,
  onToggleRead,
  onChangeRating,
  onDeleteBook,
}) {
  const titleStyle = { fontWeight: "bold" };

  return (
    <div className="book-card" title={desc}>
      {/* 책 제목 */}
      <h3 className="book-title" style={titleStyle}>
        {isMine ? (
          <span>
            {emoji} {title}
          </span>
        ) : (
          <Link href={`/books/${id}`}>
            {emoji} {title}
          </Link>
        )}
        {isBest && <span className="best-badge">BEST</span>}
        {isMine && <span className="mine-badge">내가 추가</span>}
      </h3>
      <p className="book-author">
        {author}
        {pages > 0 && ` · ${pages}쪽`}
      </p>
      <StarRating id={id} rating={rating} onChangeRating={onChangeRating} />
      <ReadButton id={id} isRead={isRead} onToggleRead={onToggleRead} />
      <p className="book-desc">{desc}</p>
      <button
        type="button"
        className="delete-button"
        onClick={() => onDeleteBook(id)}
      >
        삭제
      </button>
    </div>
  );
}
