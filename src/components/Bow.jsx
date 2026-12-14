import { useId } from 'react';

/**
 * 蝴蝶结图形
 * solid=true（默认）：实心黑丝带蝴蝶结，接近 🎀 的饱满形态
 * solid=false：手绘线稿风（翅膀内填波点）
 * dots=true：翅膀内挖白色波点（建议仅大尺寸使用）
 */
export default function Bow({
  size = 56,
  className = '',
  sway = false,
  dots = false,
  solid = true,
  style,
}) {
  const uid = useId().replace(/[:]/g, '');
  const dotId = `bow-dots-${uid}`;
  const left = 'M60 45C40 15 9 12 11 33c2 21 29 20 49 12';
  const right = 'M60 45c20-30 51-33 49-12-2 21-29 20-49 12';

  return (
    <svg
      className={['bow', sway ? 'bow-sway' : '', solid ? 'bow-solid' : '', className]
        .filter(Boolean)
        .join(' ')}
      width={size}
      height={Math.round(size * 0.75)}
      viewBox="0 0 120 90"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      {solid ? (
        <>
          <g fill="currentColor">
            {/* 左右两个饱满的环 */}
            <ellipse cx="31" cy="40" rx="26" ry="19" transform="rotate(-10 31 40)" />
            <ellipse cx="89" cy="40" rx="26" ry="19" transform="rotate(10 89 40)" />
            {/* 两条飘带 */}
            <path d="M54 52 42 84 56 81 60 53Z" />
            <path d="M66 52 78 84 64 81 60 53Z" />
            {/* 中心结 */}
            <ellipse cx="60" cy="43" rx="9" ry="12" />
          </g>
          {dots && (
            <g fill="var(--paper, #ffffff)">
              <circle cx="24" cy="34" r="4" />
              <circle cx="40" cy="30" r="3" />
              <circle cx="36" cy="49" r="4.5" />
              <circle cx="96" cy="34" r="4" />
              <circle cx="80" cy="30" r="3" />
              <circle cx="84" cy="49" r="4.5" />
            </g>
          )}
        </>
      ) : (
        <>
          <defs>
            <pattern id={dotId} width="7.5" height="7.5" patternUnits="userSpaceOnUse">
              <circle cx="2.4" cy="2.4" r="1.45" fill="currentColor" />
            </pattern>
          </defs>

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
            <path d={left} />
            <path d={right} />
            <path d="M56 51c-6 15-17 25-30 31 12-9 21-21 25-33" strokeWidth="2.4" />
            <path d="M64 51c6 15 17 25 30 31-12-9-21-21-25-33" strokeWidth="2.4" />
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
        </>
      )}
    </svg>
  );
}
