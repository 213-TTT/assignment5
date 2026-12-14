import Shell from '../components/Shell.jsx';
import ThreeScene from '../components/ThreeScene.jsx';
import WorkCard from '../components/WorkCard.jsx';
import { profile, works } from '../data.js';

export default function Home() {
  return (
    <Shell active="index.html">
      <header className="hero">
        <ThreeScene />
        <div className="hero-content">
          <span className="hero-eyebrow reveal in">Personal Site · 2025</span>
          <h1 className="reveal in">
            探索多元边界的
            <br />
            <span className="accent">“新”新传人</span>
          </h1>
          <p className="hero-sub reveal in">{profile.intro}</p>
          <div className="hero-ctas reveal in">
            <a className="btn btn-primary" href="index02.html">
              浏览作品集 →
            </a>
            <a className="btn btn-ghost" href="index01.html">
              我的简历
            </a>
          </div>
        </div>
        <div className="hero-scroll">Scroll ↓</div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="index">01</span>
            <h2>精选作品</h2>
            <div className="spacer" />
            <span className="note">Selected Works</span>
          </div>
          <div className="works-grid">
            {works.map((w) => (
              <WorkCard key={w.num} work={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container center">
          <div className="reveal">
            <h2 style={{ marginBottom: 16 }}>想了解更多？</h2>
            <p
              style={{
                color: 'var(--ink-2)',
                maxWidth: 540,
                margin: '0 auto 28px',
              }}
            >
              在简历页查看我的教育背景、技能与荣誉，或在关于页找到我的联系方式与摄影作品。
            </p>
            <a className="btn btn-ghost" href="index01.html">
              查看简历
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
