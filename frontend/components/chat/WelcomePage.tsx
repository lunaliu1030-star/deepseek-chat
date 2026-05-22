"use client";

import { Sparkles, Heart } from "lucide-react";

interface WelcomePageProps {
  onSendExample: (content: string) => void;
}

const examples = [
  { text: "帮我解释量子计算的基本原理", icon: "🔬", gradient: "from-pink-400/20 to-fuchsia-400/20" },
  { text: "用 Python 实现一个快速排序", icon: "💻", gradient: "from-rose-400/20 to-pink-400/20" },
  { text: "分析这段代码的时间复杂度", icon: "📊", gradient: "from-fuchsia-400/20 to-purple-400/20" },
  { text: "帮我写一封英文商务邮件", icon: "✉️", gradient: "from-pink-300/20 to-rose-400/20" },
];

export default function WelcomePage({ onSendExample }: WelcomePageProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-5">
        {/* Animated logo */}
        <div className="relative">
          <div className="absolute -inset-3 animate-pulse rounded-3xl bg-gradient-to-r from-pink-400/30 via-fuchsia-400/30 to-rose-400/30 blur-xl" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-400 via-rose-400 to-fuchsia-500 shadow-lg shadow-pink-300/50">
            <Sparkles className="h-10 w-10 text-white drop-shadow-sm" />
          </div>
          <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-pink-500 shadow-md">
            <Heart className="h-3 w-3 fill-white text-white" />
          </div>
        </div>

        <div className="text-center">
          <h1 className="bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 bg-clip-text text-3xl font-bold text-transparent">
            DeepSeek Chat
          </h1>
          <p className="mt-2 text-sm text-pink-400/80">
            ✨ 有什么我可以帮你的吗？ ✨
          </p>
        </div>
      </div>

      <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        {examples.map((example) => (
          <button
            key={example.text}
            onClick={() => onSendExample(example.text)}
            className={`group relative flex items-start gap-3 overflow-hidden rounded-2xl border border-pink-200/60 bg-gradient-to-br ${example.gradient} p-5 text-left text-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-200/30 dark:border-pink-800/40 dark:hover:border-pink-600`}
          >
            <span className="text-xl transition-transform duration-300 group-hover:scale-125">
              {example.icon}
            </span>
            <span className="text-zinc-700 dark:text-zinc-300">{example.text}</span>
            <div className="absolute -bottom-8 -right-8 h-16 w-16 rounded-full bg-pink-300/10 transition-transform duration-500 group-hover:scale-150" />
          </button>
        ))}
      </div>
    </div>
  );
}
