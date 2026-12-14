import Shell from '../components/Shell.jsx';
import Bow from '../components/Bow.jsx';
import { profile, img } from '../data.js';

export default function About() {
  return (
    <Shell active="index03.html">
      <header className="about-lead">
        <div className="container">
          <Bow size={84} sway className="hero-bow reveal in" />
          <div
            className="en reveal in"
            style={{
              letterSpacing: '0.3em',
              color: 'var(--muted)',
              fontSize: 13,
              textTransform: 'uppercase',
            }}
          >
            About Me
          </div>
          <h1 className="reveal in" style={{ marginTop: 8 }}>
            你好，我是 Yuki
          </h1>
          <p className="reveal in">{profile.intro}</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="dot-tile" aria-hidden="true" />
            <span className="index">01</span>
            <h2>联系方式</h2>
            <div className="spacer" />
            <span className="note">Get in touch</span>
          </div>
          <div className="reveal" style={{ maxWidth: 640 }}>
            <p style={{ fontSize: 16, marginBottom: 22, color: 'var(--ink-2)' }}>
              欢迎交流作品、技术，或者约一次拍摄 👇
            </p>
            <div className="contact-chip-row" style={{ marginTop: 0 }}>
              <a className="chip" href={`mailto:${profile.contact.email}`}>
                ✉ {profile.contact.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="accounts">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">02</span>
            <h2>个人账号</h2>
            <div className="spacer" />
            <span className="note">Elsewhere</span>
          </div>
          <div className="account-grid">
            <a
              className="account-card reveal"
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="platform">GitHub</span>
              <span className="handle">213-TTT</span>
              <span className="desc">
                课程作业与个人项目的代码仓库，本站及各个交互页面的源码都在这里。
              </span>
              <span className="account-tags">
                <span>React</span>
                <span>Vite</span>
                <span>Astro</span>
                <span>GitHub Pages</span>
              </span>
              <span className="go">前往主页 →</span>
            </a>
            <a
              className="account-card reveal"
              href={profile.contact.douyin.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="platform">抖音</span>
              <span className="handle">{profile.contact.douyin.name}</span>
              <span className="desc">
                抖音号 {profile.contact.douyin.id} · 日常记录与影像创作。
              </span>
              <img
                className="account-thumb"
                src={img(profile.contact.douyin.shot)}
                alt="抖音主页截图"
              />
              <span className="go">前往主页 →</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <Bow size={32} className="head-bow" />
            <span className="index">03</span>
            <h2>摄影作品</h2>
            <div className="spacer" />
            <span className="note">Photography · 待补充</span>
          </div>
          <p className="reveal" style={{ color: 'var(--ink-2)', marginBottom: 28 }}>
            业余摄影爱好者，曾为多位朋友拍摄写真出片。作品图正在整理中，后续会在此处展示——先留好版面 ✨
          </p>
          <div className="photo-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div className="ph reveal" key={i}>
                摄影作品 {String(i).padStart(2, '0')}
                <br />
                <span style={{ fontSize: 11 }}>待补充</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head reveal">
            <span className="dot-tile" aria-hidden="true" />
            <span className="index">04</span>
            <h2>关于这个站点</h2>
            <div className="spacer" />
            <span className="note">Colophon</span>
          </div>
          <div className="reveal" style={{ color: 'var(--ink-2)', maxWidth: 720 }}>
            <p style={{ marginBottom: 12 }}>
              本站是新媒体交互设计课程的个人作业，采用 React + Vite 构建，首屏使用 Three.js
              渲染 3D 线框场景，并通过 GitHub Actions 自动部署到 GitHub Pages。
            </p>
            <p>
              视觉风格参照「纸墨编辑风」：米白纸底、近黑墨色、思源宋体标题与点阵纹理，希望让页面像一本可以翻阅的个人刊物。
            </p>
          </div>
        </div>
      </section>
    </Shell>
  );
}
