const STAR_VALUES = [1, 2, 3, 4, 5];

export default function StarRating({ id, rating = 0, onChangeRating }) {
  return (
    <div className="book-rating">
      {STAR_VALUES.map((value) => (
        <button
          key={value}
          type="button"
          className="star-button"
          aria-label={`별점 ${value}점`}
          onClick={() => onChangeRating(id, value)}
        >
          {value <= rating ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
