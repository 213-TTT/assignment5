import { useId } from 'react';

// 手绘线稿风蝴蝶结：翅膀内填波点，把 DOT & BOW 两个元素合为一体
export default function Bow({
  size = 56,
  className = '',
  sway = false,
  dots = true,
  style,
}) {
  const uid = useId().replace(/[:]/g, '');
  const dotId = `bow-dots-${uid}`;
  const left = 'M60 45C40 15 9 12 11 33c2 21 29 20 49 12';
  const right = 'M60 45c20-30 51-33 49-12-2 21-29 20-49 12';

  return (
    <svg
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      width={size}
      height={Math.round(size * 0.75)}
      viewBox="0 0 120 90"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <defs>
        <pattern id={dotId} width="7.5" height="7.5" patternUnits="userSpaceOnUse">
          <circle cx="2.4" cy="2.4" r="1.45" fill="currentColor" />
        </pattern>
      </defs>

      {/* 翅膀内的波点填充 */}
      <g opacity="0.42">
        <path d={left} fill={`url(#${dotId})`} />
        <path d={right} fill={`url(#${dotId})`} />
      </g>

      <g
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 左翼 / 右翼 */}
        <path d={left} />
        <path d={right} />
        {/* 左右飘带 */}
        <path d="M56 51c-6 15-17 25-30 31 12-9 21-21 25-33" strokeWidth="2.4" />
        <path d="M64 51c6 15 17 25 30 31-12-9-21-21-25-33" strokeWidth="2.4" />
        {/* 中心结 */}
        <ellipse cx="60" cy="46" rx="8.5" ry="10" />
      </g>

      {dots && (
        <g fill="currentColor">
          <circle cx="26" cy="29" r="2.3" />
          <circle cx="38" cy="23" r="1.7" />
          <circle cx="41" cy="36" r="2.5" />
          <circle cx="94" cy="29" r="2.3" />
          <circle cx="82" cy="23" r="1.7" />
          <circle cx="79" cy="36" r="2.5" />
        </g>
      )}
    </svg>
  );
}
