import Shell from '../components/Shell.jsx';
import Bow from '../components/Bow.jsx';
import { profile, skills, honors, hobbies, img } from '../data.js';

export default function Resume() {
  return (
    <Shell active="index01.html">
      <header className="resume-head">
        <div className="container resume-head-inner">
          <div className="avatar-wrap reveal in">
            <img className="avatar" src={img(profile.avatar)} alt="高誉奇" />
            <span className="bow-sticker avatar-bow" aria-hidden="true">
              <Bow size={38} />
            </span>
          </div>
          <div className="reveal in">
            <div className="en">Curriculum Vitae</div>
            <h1>{profile.name}</h1>
            <div className="tagline">「{profile.tagline}」</div>
            <div className="contact-chip-row">
              <a className="chip" href={`mailto:${profile.contact.email}`}>
                ✉ {profile.contact.email}
              </a>
              <a
                className="chip"
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
              >
                ⌘ GitHub
              </a>
              <span className="chip">♪ 抖音 · {profile.contact.douyin.name}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="resume-grid">
          {/* 左栏 */}
          <div>
            <div className="resume-block reveal">
              <h3>个人简介</h3>
              <p>{profile.intro}</p>
            </div>

            <div className="resume-block reveal">
              <h3>专业技能</h3>
              {skills.map((s) => (
                <div className="skill-group" key={s.group}>
                  <div className="gname">{s.group}</div>
                  <div className="skill-chips">
                    {s.items.map((it) => (
                      <span key={it}>{it}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="resume-block reveal">
              <h3>兴趣爱好</h3>
              {hobbies.map((h) => (
                <div key={h.title}>
                  <div
                    style={{
                      fontFamily: 'var(--serif)',
                      fontSize: 17,
                      fontWeight: 700,
                    }}
                  >
                    {h.title}
                  </div>
                  <p style={{ marginTop: 4 }}>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 右栏 */}
          <div>
            <div className="resume-block reveal">
              <h3>教育背景</h3>
              <div className="edu-item">
                <div className="school">{profile.edu.school}</div>
                <div className="meta">{profile.edu.major}</div>
                <div className="meta">{profile.edu.grade}</div>
              </div>
            </div>

            <div className="resume-block reveal">
              <h3>荣誉证书</h3>
              <ul className="honor-list">
                {honors
                  .filter((h) => h !== '班级团支书')
                  .map((h) => (
                    <li key={h}>{h}</li>
                  ))}
              </ul>
            </div>

            <div className="resume-block reveal">
              <h3>学生工作</h3>
              <div className="edu-item">
                <div className="school" style={{ fontSize: 18 }}>
                  班级团支书
                </div>
                <p style={{ marginTop: 6 }}>
                  负责班级团务组织与协调工作，获评“优秀班干部奖学金”。
                </p>
              </div>
            </div>

            <div className="resume-block reveal">
              <h3>联系方式</h3>
              <p>
                邮箱：
                <a href={`mailto:${profile.contact.email}`} style={{ textDecoration: 'underline' }}>
                  {profile.contact.email}
                </a>
                <br />
                GitHub：
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  {profile.contact.github}
                </a>
                <br />
                抖音：{profile.contact.douyin.name}（抖音号 {profile.contact.douyin.id}）
              </p>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
