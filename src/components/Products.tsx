import Link from 'next/link'

const products = [
  {
    name: '度支 dooz',
    description: '通过燃尽图可视化制造视觉压力，帮你真正省钱的极简预算工具。',
    tags: ['iOS', 'Android', '效率工具'],
    href: 'https://dooz.zhcunxia.com',
    downloadHref: 'https://dooz.zhcunxia.com/app-release.apk',
    icon: (
      <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center text-xl font-bold">
        D
      </div>
    ),
  },
]

export default function Products() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            产品
          </h2>
          <p className="text-gray-500">正在打磨的工具</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="group p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg hover:border-blue-100 transition"
            >
              <Link
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="mb-4">{product.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs text-gray-500 bg-white rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>

              <a
                href={product.downloadHref}
                className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition"
                download
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                下载 Android APK
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
