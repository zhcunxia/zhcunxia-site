export const metadata = {
  title: '关于 - zhcunxia',
  description: '关于 zhcunxia，独立开发者。',
}

const skills = [
  {
    category: '前端',
    items: ['React', 'React Native', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  { category: '后端 / 云', items: ['Node.js', '腾讯云 CloudBase', '云函数'] },
  { category: '产品', items: ['产品规划', 'UI/UX 设计', '增长运营'] },
]

const timeline = [
  {
    year: '2026',
    title: '独立开发启程',
    desc: '开始全职独立开发，聚焦效率工具与个人创作，推出第一款产品「度支 dooz」。',
  },
  {
    year: '2025',
    title: '产品与技术积累',
    desc: '在移动端与云服务领域持续深耕，为独立产品奠定技术与设计基础。',
  },
]

export default function About() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">关于我</h1>

        <div className="prose prose-gray mb-12">
          <p className="text-gray-600 leading-relaxed mb-4">
            你好，我是 zhcunxia，一名独立开发者。
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            我关注效率工具与个体创作，相信技术应该让生活更简单。目前专注于打造小而美的产品，第一款产品是「度支
            dooz」——一款通过燃尽图帮助用户控制预算的极简记账工具。
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            在这个网站上，我会展示自己的产品、分享开发过程中的思考，并记录独立开发者的成长路径。
          </p>
          <p className="text-gray-600 leading-relaxed">
            如果你对我的作品感兴趣，欢迎通过联系页面找到我。
          </p>
        </div>

        {/* 技能栈 */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">技能栈</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="p-4 rounded-xl bg-white border border-gray-100"
              >
                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-1 text-xs text-gray-600 bg-gray-50 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 经历时间线 */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">经历</h2>
          <div className="space-y-6">
            {timeline.map((item) => (
              <div key={item.year} className="flex gap-4">
                <div className="flex-shrink-0 w-16 text-sm font-semibold text-primary">
                  {item.year}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
