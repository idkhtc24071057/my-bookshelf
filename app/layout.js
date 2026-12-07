import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: {
    default: '나의 책장',
    template: '%s | 나의 책장',
  },
  description: '읽은 책과 읽고 있는 책을 기록하는 나의 책장',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
