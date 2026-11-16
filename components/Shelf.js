export default function Shelf({ title, children }) {
  return (
    <section className="shelf">
      <h2 className="shelf-title">{title}</h2>
      <div className="shelf-books">{children}</div>
    </section>
  );
}
