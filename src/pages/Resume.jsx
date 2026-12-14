import Shell from '../components/Shell.jsx';
import Bow from '../components/Bow.jsx';
import ResumeBody from '../components/ResumeBody.jsx';
import { profile, img } from '../data.js';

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
              <a
                className="chip"
                href={profile.contact.douyin.url}
                target="_blank"
                rel="noreferrer"
              >
                ♪ 抖音 · {profile.contact.douyin.name}
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <ResumeBody />
      </div>
    </Shell>
  );
}
