import Link from "next/link";

const features = [
  {
    href: "/vocabulary",
    title: "単語学習",
    description: "フラッシュカードと4択クイズで英単語を効率よく暗記。英検5級〜1級の全レベル対応。",
    icon: "📚",
    color: "bg-blue-50 border-blue-200 hover:border-blue-400",
    badge: "フラッシュカード",
    badgeColor: "bg-blue-100 text-blue-600",
  },
  {
    href: "/reading",
    title: "リーディング",
    description: "英文パッセージを読んで日本語訳に挑戦。模範解答と比較して自己採点。語彙・文法解説つき。",
    icon: "📖",
    color: "bg-green-50 border-green-200 hover:border-green-400",
    badge: "自己採点",
    badgeColor: "bg-green-100 text-green-600",
  },
  {
    href: "/writing",
    title: "ライティング",
    description: "穴埋め問題に4択で回答。文脈から適切な語彙を選ぶ力を鍛えよう。英検全レベル対応。",
    icon: "✏️",
    color: "bg-purple-50 border-purple-200 hover:border-purple-400",
    badge: "4択問題",
    badgeColor: "bg-purple-100 text-purple-600",
  },
  {
    href: "/syntax",
    title: "構文学習",
    description: "日本語を見て英単語を正しい順番に並べ替える問題。英検の重要構文を体系的に学ぼう。",
    icon: "🔤",
    color: "bg-amber-50 border-amber-200 hover:border-amber-400",
    badge: "並び替え",
    badgeColor: "bg-amber-100 text-amber-600",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">英語学習アプリ</h1>
        <p className="text-slate-500">英検5級〜1級対応の4つの学習機能で英語力をアップ</p>
      </div>

      <div className="flex flex-col gap-4">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className={`flex items-start gap-5 p-6 rounded-2xl border-2 transition-all duration-200 hover:shadow-md ${f.color}`}
          >
            <span className="text-4xl mt-0.5">{f.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold text-slate-800">{f.title}</h2>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${f.badgeColor}`}>
                  {f.badge}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
            </div>
            <svg className="w-5 h-5 text-slate-400 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      <p className="text-center text-xs text-slate-400 mt-10">
        データはブラウザのローカルストレージに保存されます。ログイン不要。
      </p>
    </div>
  );
}
