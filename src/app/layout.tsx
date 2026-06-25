import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'zhcunxia - 独立开发者',
  description:
    'zhcunxia 的个人品牌官网，展示独立开发产品与创作思考。',
  keywords: 'zhcunxia, 独立开发者, 度支, dooz, 产品',
  openGraph: {
    title: 'zhcunxia - 独立开发者',
    description: '做简单好用的数字工具。',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 text-gray-900 antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
