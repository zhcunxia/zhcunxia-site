import Link from 'next/link';

export const metadata = {
  title: '产品 - zhcunxia',
  description: 'zhcunxia 的产品矩阵。',
};

const products = [
  {
    name: '度支 dooz',
    tagline: '让预算可视化，让省钱更简单',
    description:
      '度支是一款极简预算工具，通过燃尽图可视化制造视觉压力，在消费决策瞬间提供阻力，帮助用户真正省钱。',
    href: 'https://dooz.zhcunxia.com',
    status: '已上线',
  },
];

export default function ProductsPage() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">产品矩阵</h1>
        <p className="text-gray-500 mb-10">这里展示我独立开发的产品。</p>

        <div className="space-y-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {product.name}
                  </h2>
                  <p className="text-primary font-medium">{product.tagline}</p>
                </div>
                <span className="px-3 py-1 text-xs text-green-700 bg-green-50 rounded-full">
                  {product.status}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
              <Link
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                访问官网
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
