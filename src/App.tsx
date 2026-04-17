import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Github, Twitter, Music } from 'lucide-react';

export default function App() {
  const [readmeContent, setReadmeContent] = useState<string>('');
  const avatarUrl = "https://unavatar.io/x/Haiku_Hikari";

  useEffect(() => {
    fetch('/README.md')
      .then((res) => res.text())
      .then((text) => setReadmeContent(text))
      .catch((err) => {
        console.error('Failed to load README.md', err);
        setReadmeContent('# Failed to load README.md');
      });
  }, []);

  return (
    /* 
      1. overflow-x-hidden: 彻底切断水平溢出，防止右下角大文字撑开页面宽度。
      2. selection: 增加自定义选区颜色（可选，增加精致感）。
    */
    <div className="min-h-screen w-full bg-[var(--bg-color)] flex flex-col md:flex-row overflow-x-hidden selection:bg-[var(--accent-soft)]">

      {/* Left Sidebar */}
      <aside className="w-full md:w-[360px] p-10 md:px-[48px] md:py-[64px] flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-[var(--border-color)] bg-[var(--bg-color)] relative z-10 md:sticky md:top-0 md:h-screen">
        <div className="flex flex-col items-start">
          <div className="w-[100px] h-[100px] rounded-[24px] overflow-hidden mb-[32px] border-2 border-[var(--accent-color)] p-[4px] bg-[var(--bg-color)]">
            <img
              src={avatarUrl}
              alt="Avatar"
              className="w-full h-full rounded-[18px] object-cover bg-[var(--accent-soft)]"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-[42px] font-serif font-normal mb-[12px] text-[var(--text-main)] tracking-tight">
            Yume
          </h1>

          <p className="text-[15px] leading-[1.6] text-[var(--text-muted)] mb-[48px] max-w-[240px]">
            我是Yume<br />
            爱听歌咪
          </p>

          <nav className="flex flex-col gap-[12px] w-full">
            <SocialLink href="https://vlnc.top/x" icon={<Twitter className="w-4 h-4" />} label="Twitter" />
            <SocialLink href="https://vlnc.top/github" icon={<Github className="w-4 h-4" />} label="GitHub" />
            <SocialLink href="https://vlnc.top/lastfm" icon={<Music className="w-4 h-4" />} label="Lastfm" />
          </nav>
        </div>
      </aside>

      {/* Right Content */}
      {/* 
        overflow-hidden: 确保右下角的装饰文字不会触发浏览器的滚动条
      */}
      <main className="flex-1 p-10 md:px-[80px] md:py-[64px] bg-[var(--bg-color)] relative overflow-hidden flex flex-col">

        {/* 
          break-words: 防止长单词/链接撑破布局
        */}
        <div className="max-w-[480px] relative z-10 break-words">
          {readmeContent ? (
            <div className="markdown-body prose prose-gray max-w-none prose-pre:bg-[var(--accent-soft)] prose-pre:text-[var(--text-main)]">
              <ReactMarkdown>{readmeContent}</ReactMarkdown>
            </div>
          ) : (
            <div className="animate-pulse space-y-5 mt-4">
              <div className="h-8 bg-[var(--border-color)] rounded w-1/3 mb-8"></div>
              <div className="h-4 bg-[var(--border-color)] rounded w-3/4"></div>
              <div className="h-4 bg-[var(--border-color)] rounded w-1/2"></div>
            </div>
          )}
        </div>

        {/* Tech Stack Decor */}
        <div className="mt-auto pt-[40px] border-t border-[var(--border-color)] flex flex-wrap gap-x-[24px] gap-y-[12px] max-w-[480px] z-10 relative">
          {['React', 'Vite', 'Tailwind', 'Cloudflare Pages'].map(tech => (
            <span key={tech} className="text-[12px] text-[var(--text-muted)] font-mono opacity-70 hover:opacity-100 transition-opacity cursor-default">
              {tech}
            </span>
          ))}
        </div>

        {/* 
          Background Decoration 
          - 修改了 right 和 bottom，确保它在 container 内部 
        */}
        <div className="absolute bottom-[-20px] right-[-20px] text-[180px] font-serif opacity-[0.03] pointer-events-none text-[var(--accent-color)] z-0 select-none hidden md:block leading-none">
          Yume
        </div>
      </main>

      <style>{`
        /* 全局彻底隐藏滚动条 UI，但保持滚动功能 */
        :root {
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
        }
        ::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Webkit */
        }
        
        /* 针对 Markdown 内部可能产生的横向溢出（如长代码）进行修饰 */
        .markdown-body pre {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .markdown-body pre::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center text-[14px] font-medium text-[var(--text-main)] px-[16px] py-[10px] rounded-[12px] bg-[var(--accent-soft)] hover:bg-[var(--border-color)] transition-all w-fit no-underline"
    >
      <div className="text-[var(--accent-color)] mr-[10px] flex items-center justify-center">
        {icon}
      </div>
      {label}
    </a>
  );
}