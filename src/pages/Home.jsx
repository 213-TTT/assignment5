import { useEffect, useState } from 'react';
import Shell from '../components/Shell.jsx';
import WorkCard from '../components/WorkCard.jsx';
import ResumeBody from '../components/ResumeBody.jsx';
import GiftIntro from '../components/GiftIntro.jsx';
import Bow from '../components/Bow.jsx';
import { profile, works, img } from '../data.js';

const PREVIEW_COUNT = 2;

export default function Home() {
  const [expanded, setExpanded] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const force = new URLSearchParams(window.location.search).get('intro');
    if (force === '1') return true;
    try { return !window.sessionStorage.getItem('giftIntroDone'); }
    catch { return true; }
  });

  const finishIntro = () => {
    try { window.sessionStorage.setItem('giftIntroDone', '1'); } catch {}
    setShowIntro(false);
  };

  const shownWorks = expanded ? works : works.slice(0, PREVIEW_COUNT);
  const restCount = works.length - PREVIEW_COUNT;

  useEffect(() => {
    if (!expanded) return undefined;
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll('#works .reveal:not(.in)').forEach((el) => el.classList.add('in'));
    });
    return () => cancelAnimationFrame(raf);
  }, [expanded]);

  return (
    <Shell active="index.html">
      {showIntro && <GiftIntro onDone={finishIntro} />}

      <header className="editorial-hero">
        <div className="editorial-hero-top">
          <span>INDEPENDENT PORTFOLIO</span>
          <span>西安 · 2025—2026</span>
        </div>
        <div className="editorial-hero-grid">
          <div className="editorial-copy">
            <p className="editorial-kicker reveal in"><i /> HELLO, I'M YUKI</p>
            <h1 className="editorial-title reveal in">
              把好奇心
              <br />
              <em>变成作品。</em>
            </h1>
            <p className="editorial-description reveal in">
              {profile.name} / Yuki
              <br />
              西北大学 · 网络与新媒体（智能传播方向）
              <br />
              在文学、传播、技术与视觉之间，持续探索表达的更多可能。
            </p>
            <div className="editorial-actions reveal in">
              <a className="editorial-primary" href="#works">探索我的作品 <span>↗</span></a>
              <a className="editorial-secondary" href="index01.html">个人简历 <span>＋</span></a>
            </div>
            <div className="editorial-caption reveal in">
              <span>01 / 04</span>
              <span>SCROLL TO EXPLORE</span>
            </div>
          </div>

          <div className="editorial-portrait reveal in">
            <div className="portrait-frame">
              <img src={img(profile.avatar)} alt={profile.name} />
              <div className="portrait-stamp">Y<br/><small>UKI</small></div>
            </div>
            <div className="portrait-bow"><Bow size={138} sway /></div>
            <span className="portrait-side-note">A LITTLE BIT OF EVERYTHING</span>
            <span className="portrait-index">FIG. 01 — THE CREATOR</span>
          </div>
        </div>
        <div className="editorial-hero-bottom">
          <span>CURIOUS MIND · CREATIVE HEART</span>
          <span>SCROLL ↓</span>
        </div>
      </header>

      <section className="editorial-intro">
        <div className="container editorial-intro-grid">
          <div className="intro-index"><span>01</span><i /></div>
          <div>
            <p className="micro-label">A NOTE ABOUT ME</p>
            <h2>不被单一标签定义，<br/><em>让兴趣自由生长。</em></h2>
          </div>
          <div className="intro-aside">
            <p>{profile.intro}</p>
            <a href="index03.html">更多关于我 <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="section editorial-resume" id="resume">
        <div className="container">
          <div className="editorial-section-heading">
            <div><span>02 / PROFILE</span><h2>关于我的<span> · </span>一些关键词</h2></div>
            <a href="index01.html">完整简历 ↗</a>
          </div>
          <ResumeBody showContact={false} />
        </div>
      </section>

      <section className="editorial-work-section" id="works">
        <div className="container">
          <div className="editorial-section-heading">
            <div><span>03 / SELECTED WORKS</span><h2>把想法，做成看得见的东西。</h2></div>
            <span className="work-count">0{works.length} PROJECTS</span>
          </div>
          <div className="editorial-work-grid">
            {shownWorks.map((w, index) => (
              <div className={index === 0 ? 'editorial-work-featured' : 'editorial-work-item'} key={w.num}>
                <WorkCard work={w} />
              </div>
            ))}
          </div>
          <div className="editorial-more">
            <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded ? '收起作品 ↑' : `查看全部作品（还有 ${restCount} 个） ↗`}
            </button>
          </div>
        </div>
      </section>

      <section className="editorial-endnote">
        <div className="container">
          <Bow size={72} sway />
          <p>THANK YOU FOR STOPPING BY.</p>
          <h2>期待下一次<br/><em>灵感碰面。</em></h2>
          <a href="index03.html">与我联系 ↗</a>
        </div>
      </section>
    </Shell>
  );
}
