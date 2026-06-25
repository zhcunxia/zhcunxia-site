export default function Footer() {
  return (
    <footer className="py-8 px-6 bg-gray-100 border-t border-gray-200">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          © 2026 zhcunxia · 独立开发者
        </p>
        <div className="flex gap-6">
          <a
            href="https://github.com/zhcunxia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-gray-600 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
