export const metadata = {
  title: "소개",
};

export default function About() {
  return (
    <main className="container">
      <h1>📖 나의 책장 소개</h1>
      <p>읽은 책과 읽고 있는 책을 기록하는 개인 책장입니다.</p>

      <h2>할 수 있는 일</h2>
      <ul>
        <li>책 제목 검색과 장르별 보기</li>
        <li>읽음 상태와 별점 기록</li>
        <li>책 추가와 삭제 (이 브라우저에 저장)</li>
        <li>책 제목을 눌러 상세 정보 보기</li>
      </ul>

      <h2>도서 API</h2>
      <ul>
        <li>
          <a href="/api/books">/api/books</a> — 전체 책 목록 (JSON)
        </li>
        <li>
          <a href="/api/books?genre=it">/api/books?genre=it</a> — 장르별 목록
        </li>
      </ul>
    </main>
  );
}
