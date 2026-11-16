import Shelf from "@/components/Shelf";
import BookCard from "@/components/BookCard";

export default function GenreSection({ label, books }) {
  return (
    <Shelf title={`${label} (${books.length})`}>
      {books.length === 0 ? (
        <p className="empty-message">아직 등록된 책이 없습니다.</p>
      ) : (
        books.map((book) => (
          <BookCard
            key={book.id}
            emoji={book.emoji}
            title={book.title}
            author={book.author}
            pages={book.pages}
            desc={book.desc}
            rating={book.rating}
            isRead={book.isRead}
            isBest={book.isBest}
          />
        ))
      )}
    </Shelf>
  );
}
