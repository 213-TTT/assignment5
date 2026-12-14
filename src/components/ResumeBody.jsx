import { profile, skills, honors, hobbies } from '../data.js';

// 简历主体：首页与简历页共用
export default function ResumeBody({ showContact = true }) {
  return (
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

        {showContact && (
          <div className="resume-block reveal">
            <h3>联系方式</h3>
            <p>
              邮箱：
              <a
                href={`mailto:${profile.contact.email}`}
                style={{ textDecoration: 'underline' }}
              >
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
              抖音：
              <a
                href={profile.contact.douyin.url}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                {profile.contact.douyin.name}
              </a>
              （抖音号 {profile.contact.douyin.id}）
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
