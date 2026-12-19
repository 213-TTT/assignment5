import Shell from '../components/Shell.jsx';
import WorkCard from '../components/WorkCard.jsx';
import Bow from '../components/Bow.jsx';
import { works, mcWorks, shorts, posts, img, fmtNum } from '../data.js';

// 数据指标顺序与显示名，某个平台有哪个就显示哪一列
const METRICS = [
  { key: 'play', label: '播放', strong: true },
  { key: 'like', label: '点赞' },
  { key: 'comment', label: '评论' },
  { key: 'save', label: '收藏' },
  { key: 'share', label: '分享' },
  { key: 'recommend', label: '推荐' },
];

// 平台数据小表：表头 + 每平台一行，缺失指标显示为 —
function DataTable({ rows, showName = true }) {
  const cols = METRICS.filter((c) => rows.some((r) => r[c.key] != null));
  const tmpl = `${showName ? 'clamp(40px, 12vw, 50px) ' : ''}repeat(${cols.length}, minmax(0, 1fr))`;
  return (
    <div className="data-table">
      <div className="dt-row dt-head" style={{ gridTemplateColumns: tmpl }}>
        {showName && <span className="dt-name">平台</span>}
        {cols.map((c) => (
          <span key={c.key}>{c.label}</span>
        ))}
      </div>
      {rows.map((r) => (
        <div className="dt-row" key={r.name} style={{ gridTemplateColumns: tmpl }}>
          {showName && <span className="dt-name">{r.name}</span>}
          {cols.map((c) => (
            <span key={c.key} className={c.strong ? 'dt-strong' : undefined}>
              {r[c.key] != null ? fmtNum(r[c.key]) : '—'}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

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
                  <div className="mc-placeholder">
                    {m.link ? (
                      <a
                        className="mc-link"
                        href={m.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        在抖音观看 →
                      </a>
                    ) : (
                      '视频待上传'
                    )}
                  </div>
                )}
                <div className="mc-meta">
                  <span className="mc-num">{m.num}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  {m.tags && <span className="mc-tags">{m.tags.join(' ')}</span>}
                  {m.stats && <span className="mc-stats">{m.stats}</span>}
                  {m.link && m.video && (
                    <a
                      className="mc-link-inline"
                      href={m.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {m.linkLabel || '查看原片'} →
                    </a>
                  )}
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
            几条数据表现较好的短视频，站内可直接播放，下方标注各平台的后台数据。
          </p>
          <div className="shorts-grid">
            {shorts.map((s) => {
              const card = (
                <>
                  <div className="short-cover">
                    {s.video ? (
                      <video
                        className="short-video"
                        src={img(s.video)}
                        poster={s.poster ? img(s.poster) : undefined}
                        controls
                        playsInline
                        preload="metadata"
                      />
                    ) : s.cover ? (
                      <img src={img(s.cover)} alt={s.title} />
                    ) : (
                      <span className="short-empty">封面待补充</span>
                    )}
                    {!s.video && s.cover && (
                      <span className="short-play" aria-hidden="true">▶</span>
                    )}
                  </div>
                  <div className="short-meta">
                    <h3>{s.title}</h3>
                    <span className="short-date">
                      {s.date} · {s.tags.join(' ')}
                    </span>
                    <p>{s.desc}</p>
                    <DataTable rows={s.platforms} />
                    <span className="short-stats">
                      三平台合计播放{' '}
                      {fmtNum(s.platforms.reduce((sum, p) => sum + p.play, 0))}
                      {' · '}合计点赞{' '}
                      {fmtNum(s.platforms.reduce((sum, p) => sum + (p.like || 0), 0))}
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

      {/* 04 图文 */}
      <section className="section alt" id="posts">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">04</span>
            <h2>图文</h2>
            <div className="spacer" />
            <span className="note">Posts · {posts.length}</span>
          </div>
          <p className="reveal" style={{ color: 'var(--ink-2)', maxWidth: 660, marginBottom: 30 }}>
            以图和文字为主的内容记录，包含选题、排版与文案。
          </p>
          <div className="posts-grid">
            {posts.map((p) => {
              const body = (
                <>
                  <div className="post-cover">
                    {p.cover ? (
                      <img src={img(p.cover)} alt={p.title} />
                    ) : (
                      <span className="post-empty">封面待补充</span>
                    )}
                  </div>
                  <div className="post-meta">
                    <span className="post-platform">{p.platform}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    {p.tags && (
                      <span className="post-tags">{p.tags.join(' ')}</span>
                    )}
                    {METRICS.some((c) => p[c.key] != null) && (
                      <DataTable rows={[{ name: p.platform, ...p }]} showName={false} />
                    )}                  </div>
                </>
              );
              return p.link ? (
                <a
                  className="post-card reveal"
                  key={p.num}
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {body}
                </a>
              ) : (
                <div className="post-card reveal" key={p.num}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Shell>
  );
}
