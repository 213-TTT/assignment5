import Shell from '../components/Shell.jsx';
import WorkCard from '../components/WorkCard.jsx';
import Bow from '../components/Bow.jsx';
import { works } from '../data.js';

export default function Works() {
  return (
    <Shell active="index02.html">
      <header className="resume-head">
        <div className="container">
          <Bow size={78} sway className="hero-bow reveal in" />
          <div className="en reveal in" style={{ letterSpacing: '0.3em', color: 'var(--muted)', fontSize: 13, textTransform: 'uppercase' }}>
            Portfolio
          </div>
          <h1 className="reveal in" style={{ marginTop: 8 }}>作品集</h1>
          <p className="reveal in" style={{ color: 'var(--ink-2)', marginTop: 10, maxWidth: 620 }}>
            四个已上线的代表作品，涵盖古典文学改编、传播理论可视化、互动叙事与个人博客。点击卡片即可访问。
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="works-grid">
            {works.map((w) => (
              <WorkCard key={w.num} work={w} />
            ))}
          </div>
          <div className="reveal center" style={{ marginTop: 56, color: 'var(--muted)', fontSize: 13 }}>
            更多作品与过程记录，欢迎前往我的 GitHub →{' '}
            <a
              href="https://github.com/213-TTT"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'underline' }}
            >
              @213-TTT
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
