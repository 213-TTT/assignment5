export default function WorkCard({ work }) {
  return (
    <a
      className="work-card reveal"
      href={work.url}
      target="_blank"
      rel="noreferrer"
    >
      <div className="num">{work.num}</div>
      <div className="tag-row">
        {work.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      <h3>{work.title}</h3>
      <div className="sub">{work.subtitle}</div>
      <p>{work.desc}</p>
      <span className="go">访问作品</span>
    </a>
  );
}
