import { useEffect } from 'react';
import Bow from './Bow.jsx';
import { navItems } from '../data.js';

const currentPage = () => {
  const path = (typeof window !== 'undefined' && window.location.pathname) || '';
  const file = path.split('/').pop() || 'index.html';
  return file === '' ? 'index.html' : file;
};

export default function Shell({ children, active }) {
  useEffect(() => {
    const progress = document.getElementById('scroll-progress');
    const nav = document.getElementById('site-nav');
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      if (progress) progress.style.width = `${(scrolled / max) * 100}%`;
      if (nav) nav.classList.toggle('scrolled', scrolled > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const page = active || currentPage();

  return (
    <>
      <div id="scroll-progress" className="progress" />
      <nav id="site-nav" className="nav">
        <div className="nav-inner">
          <a className="brand" href="index.html">
            <Bow size={26} className="brand-bow" />
            高誉奇 <small>Yuki</small>
          </a>
          <ul className="nav-links">
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={n.href === page ? 'active' : ''}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <main>{children}</main>
      <div className="dot-band" aria-hidden="true" />
      <footer className="footer">
        <div className="container footer-inner">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Bow size={24} />
            © {new Date().getFullYear()} 高誉奇 Yuki · 网络与新媒体（智能传播）
          </span>
          <span>
            <a href="https://github.com/213-TTT" target="_blank" rel="noreferrer">
              GitHub
            </a>
            {' · '}
            <a href="mailto:g2643702793@163.com">邮箱</a>
          </span>
        </div>
      </footer>
    </>
  );
}
