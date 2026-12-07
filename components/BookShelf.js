'use client';

import { useEffect, useState } from "react";
import Shelf from "@/components/Shelf";
import BookCard from "@/components/BookCard";
import BookForm from "@/components/BookForm";
import genres from "@/data/genres";

const STORAGE_KEY = "my-bookshelf-books";

const genreTabs = [{ key: "all", label: "전체" }, ...genres];

export default function BookShelf({ initialBooks }) {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialBooks;
  });
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  function toggleRead(id) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  }

  function changeRating(id, rating) {
    setBooks(
      books.map((book) => (book.id === id ? { ...book, rating } : book))
    );
  }

  function addBook(newBook) {
    setBooks([...books, newBook]);
  }

  function deleteBook(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  const totalCount = books.length;
  const readCount = books.filter((book) => book.isRead).length;
  const progress =
    totalCount === 0 ? 0 : Math.round((readCount / totalCount) * 100);

  const fiveStarBooks = books.filter((book) => book.rating === 5);

  const trimmedKeyword = keyword.trim();
  const filtered = books
    .filter((book) => genre === "all" || book.genre === genre)
    .filter((book) => book.title.includes(trimmedKeyword));
  const resultCount = filtered.length;

  const currentLabel = genreTabs.find((tab) => tab.key === genre).label;

  const originalIds = initialBooks.map((book) => book.id);

  return (
    <>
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
          ⭐ 별점 5점 추천: {fiveStarBooks.map((book) => book.title).join(", ")}
        </p>
      )}

      <BookForm genres={genres} onAddBook={addBook} />

      <input
        type="text"
        className="search-input"
        placeholder="책 제목으로 검색"
        aria-label="책 제목 검색"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {genreTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={genre === tab.key ? "tab active" : "tab"}
            onClick={() => setGenre(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Shelf title={`${currentLabel} (${resultCount}권)`}>
        {resultCount === 0 ? (
          <p className="empty-message">
            {trimmedKeyword
              ? `"${trimmedKeyword}"에 해당하는 책이 없습니다.`
              : "아직 등록된 책이 없습니다."}
          </p>
        ) : (
          filtered.map((book) => (
            <BookCard
              key={book.id}
              id={book.id}
              emoji={book.emoji}
              title={book.title}
              author={book.author}
              pages={book.pages}
              desc={book.desc}
              rating={book.rating}
              isRead={book.isRead}
              isBest={book.isBest}
              isMine={!originalIds.includes(book.id)}
              onToggleRead={toggleRead}
              onChangeRating={changeRating}
              onDeleteBook={deleteBook}
            />
          ))
        )}
      </Shelf>
    </>
  );
}
