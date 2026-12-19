import Shell from '../components/Shell.jsx';
import WorkCard from '../components/WorkCard.jsx';
import Bow from '../components/Bow.jsx';
import { works, mcWorks, shorts, img } from '../data.js';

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
            网页作品、空间绘画与短视频三类实践。网页可在线访问，Mental Canvas
            作品站内直接播放，短视频可跳转抖音观看。
          </p>
        </div>
      </header>

      {/* 01 网页代表作 */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">01</span>
            <h2>网页代表作</h2>
            <div className="spacer" />
            <span className="note">Web Works · {works.length}</span>
          </div>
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

      {/* 02 Mental Canvas */}
      <section className="section alt" id="mental-canvas">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">02</span>
            <h2>Mental Canvas</h2>
            <div className="spacer" />
            <span className="note">Spatial Drawing · {mcWorks.length}</span>
          </div>
          <p className="reveal" style={{ color: 'var(--ink-2)', maxWidth: 660, marginBottom: 30 }}>
            用 Mental Canvas 在三维空间里作画，让画面不只是平面，而是可以穿行的场景。以下作品可在站内直接播放。
          </p>
          <div className="mc-grid">
            {mcWorks.map((m) => (
              <article className="mc-card reveal" key={m.num}>
                {m.video ? (
                  <video
                    className="mc-video"
                    controls
                    playsInline
                    preload="metadata"
                    poster={m.poster ? img(m.poster) : undefined}
                  >
                    <source src={img(m.video)} type="video/mp4" />
                  </video>
                ) : (
                  <div className="mc-placeholder">视频待上传</div>
                )}
                <div className="mc-meta">
                  <span className="mc-num">{m.num}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 短视频 */}
      <section className="section" id="shorts">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">03</span>
            <h2>短视频</h2>
            <div className="spacer" />
            <span className="note">Short Video · {shorts.length}</span>
          </div>
          <p className="reveal" style={{ color: 'var(--ink-2)', maxWidth: 660, marginBottom: 30 }}>
            几条数据表现较好的短视频，点击卡片前往抖音观看原片。
          </p>
          <div className="shorts-grid">
            {shorts.map((s) => {
              const card = (
                <>
                  <div className="short-cover">
                    {s.cover ? (
                      <img src={img(s.cover)} alt={s.title} />
                    ) : (
                      <span className="short-empty">封面待补充</span>
                    )}
                    {s.cover && (
                      <span className="short-play" aria-hidden="true">▶</span>
                    )}
                  </div>
                  <div className="short-meta">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="short-stats">
                      ♥ {s.like} · ▶ {s.play}
                    </span>
                  </div>
                </>
              );
              return s.link ? (
                <a
                  className="short-card reveal"
                  key={s.num}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {card}
                </a>
              ) : (
                <div className="short-card reveal" key={s.num}>
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Shell>
  );
}
