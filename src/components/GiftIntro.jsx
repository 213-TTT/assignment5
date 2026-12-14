import { useEffect, useState } from 'react';
import Bow from './Bow.jsx';

// 导入页：黑色礼盒 + 蝴蝶结，点击蝴蝶结扯下丝带进入首页
export default function GiftIntro({ onDone }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onDone, 1500);
  };

  return (
    <div className={`gift-intro${opening ? ' is-opening' : ''}`}>
      <div className="gift-stage">
        <div className="gift-box">
          <div className="gift-body" />
          <div className="gift-ribbon gift-ribbon-h" />
          <div className="gift-ribbon gift-ribbon-v" />
          <div className="gift-lid" />
        </div>

        <button
          type="button"
          className="gift-bow-btn"
          onClick={open}
          aria-label="点击蝴蝶结拆开礼物"
        >
          <Bow size={220} tails />
        </button>
      </div>

      <p className="gift-hint">轻点蝴蝶结 · 拆开礼物</p>
    </div>
  );
}
