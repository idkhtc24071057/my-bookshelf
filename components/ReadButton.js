'use client';

export default function ReadButton({ id, isRead = false, onToggleRead }) {
  return (
    <button
      type="button"
      className="read-button"
      onClick={() => onToggleRead(id)}
    >
      {isRead ? "✅ 다 읽음" : "📖 읽는 중"}
    </button>
  );
}
