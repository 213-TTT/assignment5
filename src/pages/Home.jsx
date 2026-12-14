import { useEffect, useState } from 'react';
import Shell from '../components/Shell.jsx';
import WorkCard from '../components/WorkCard.jsx';
import ResumeBody from '../components/ResumeBody.jsx';
import GiftIntro from '../components/GiftIntro.jsx';
import Bow from '../components/Bow.jsx';
import { profile, works } from '../data.js';

// 首页默认展示的作品数量，其余通过「展开更多」显示
const PREVIEW_COUNT = 2;

export default function Home() {
  const [expanded, setExpanded] = useState(false);
  // 导入页：本次会话只出现一次；访问 ?intro=1 可强制显示
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const force = new URLSearchParams(window.location.search).get('intro');
    if (force === '1') return true;
    try {
      return !window.sessionStorage.getItem('giftIntroDone');
    } catch {
      return true;
    }
  });

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem('giftIntroDone', '1');
    } catch {
      /* 忽略隐私模式下的存储异常 */
    }
    setShowIntro(false);
  };

  const shownWorks = expanded ? works : works.slice(0, PREVIEW_COUNT);
  const restCount = works.length - PREVIEW_COUNT;

  // 展开后新插入的卡片需要补上 reveal 的显示态
  useEffect(() => {
    if (!expanded) return undefined;
    const raf = requestAnimationFrame(() => {
      document
        .querySelectorAll('#works .reveal:not(.in)')
        .forEach((el) => el.classList.add('in'));
    });
    return () => cancelAnimationFrame(raf);
  }, [expanded]);

  return (
    <Shell active="index.html">
      {showIntro && <GiftIntro onDone={finishIntro} />}
      <header className="hero">
        <div className="dot-disc half hero-dot" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-eyebrow reveal in">Personal Site · 2025</span>
          <h1 className="reveal in">
            探索多元边界的
            <br />
            <span className="accent">“新”新传人</span>
          </h1>
          <p className="hero-sub reveal in">
            高誉奇 Yuki · 西北大学 2025 级 网络与新媒体（智能传播方向）
          </p>
          <div className="hero-ctas reveal in">
            <a className="btn btn-primary" href="#resume">
              查看简历 ↓
            </a>
            <a className="btn btn-ghost" href="#works">
              作品集
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <Bow size={260} className="hero-big-bow" />
        </div>
        <div className="hero-scroll">Scroll ↓</div>
      </header>

      {/* 01 个人简历：首页主体 */}
      <section className="section" id="resume">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={34} className="head-bow" />
            <span className="index">01</span>
            <h2>个人简历</h2>
            <div className="spacer" />
            <span className="note">Curriculum Vitae</span>
          </div>
          <ResumeBody showContact={false} />
          <div className="reveal center" style={{ marginTop: 8 }}>
            <a className="btn btn-ghost" href="index01.html">
              查看完整简历 →
            </a>
          </div>
        </div>
      </section>

      <div className="dot-band" aria-hidden="true" />

      {/* 02 作品集：默认收起，展开更多 */}
      <section className="section alt" id="works">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={34} className="head-bow" />
            <span className="index">02</span>
            <h2>作品集</h2>
            <div className="spacer" />
            <span className="note">
              Selected Works · {shownWorks.length}/{works.length}
            </span>
          </div>
          <div className="works-grid">
            {shownWorks.map((w) => (
              <WorkCard key={w.num} work={w} />
            ))}
          </div>
          <div className="reveal center" style={{ marginTop: 36 }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
            >
              {expanded
                ? '收起 ↑'
                : `展开更多作品（还有 ${restCount} 个）↓`}
            </button>
          </div>
        </div>
      </section>
    </Shell>
  );
}
