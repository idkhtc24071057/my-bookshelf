'use client';

import { useState } from "react";

export default function BookForm({ genres, onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState(genres[0].key);

  const isTitleEmpty = title.trim() === "";

  function handleSubmit(e) {
    e.preventDefault();
    if (isTitleEmpty) return;

    onAddBook({
      id: Date.now(),
      title: title.trim(),
      author: author.trim() || "저자 미상",
      genre,
      rating: 0,
      isRead: false,
      isBest: false,
    });

    setTitle("");
    setAuthor("");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-input"
        placeholder="책 제목 (필수)"
        aria-label="책 제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        className="form-input"
        placeholder="저자"
        aria-label="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select
        className="form-select"
        aria-label="장르"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        {genres.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>
      <button type="submit" className="form-button" disabled={isTitleEmpty}>
        책 추가
      </button>
    </form>
  );
}
