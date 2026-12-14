/**
 * 手绘感缎面蝴蝶结
 * 两个宽大平边的翼 + 方形结 + 两条长飘带，翼上带白色褶皱高光
 * 结心固定在 (100, 78)，占 viewBox 高度 49%，便于外部按结对齐
 * tails=false 可去掉飘带
 */
export default function Bow({
  size = 56,
  className = '',
  sway = false,
  tails = true,
  style,
}) {
  const showDetail = size >= 40;

  return (
    <svg
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      width={size}
      height={Math.round(size * 0.8)}
      viewBox="0 0 200 160"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      {/* 飘带 */}
      {tails && (
        <g fill="currentColor">
          <path d="M92 88C86 112 72 136 58 154L78 158C92 138 100 114 106 92Z" />
          <path d="M108 88c6 24 20 48 34 66l-20 4c-14-20-22-44-28-66Z" />
        </g>
      )}

      {/* 两翼 + 结 */}
      <g fill="currentColor">
        <path d="M88 60C68 42 36 34 18 40L12 47v62l6 7c20 6 52-2 70-24Z" />
        <path d="M112 60c20-18 52-26 70-20l6 7v62l-6 7c-20 6-52-2-70-24Z" />
        <rect x="87" y="61" width="26" height="34" rx="7" />
      </g>

      {/* 褶皱高光：仅较大尺寸绘制，避免小图标糊成一团 */}
      {showDetail && (
        <g
          stroke="var(--paper)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.9"
        >
          <path d="M34 56c18-12 38-6 50 8" />
          <path d="M26 100c20 8 42 2 56-12" />
          <path d="M166 56c-18-12-38-6-50 8" />
          <path d="M174 100c-20 8-42 2-56-12" />
        </g>
      )}
    </svg>
  );
}
