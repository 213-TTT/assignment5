/**
 * 缎面蝴蝶结：两个饱满的翼 + 中间结 + 两条斜切飘带
 * tails=false 可去掉飘带（默认带尾巴）
 */
export default function Bow({
  size = 56,
  className = '',
  sway = false,
  tails = true,
  style,
}) {
  return (
    <svg
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      width={size}
      height={Math.round(size * (tails ? 0.7 : 0.5))}
      viewBox={tails ? '0 0 200 140' : '0 0 200 100'}
      fill="none"
      style={style}
      aria-hidden="true"
    >
      {tails && (
        <g fill="currentColor">
          {/* 两条斜切飘带，从结下方左右分开垂下 */}
          <path d="M84 65 38 125 58 139 104 79Z" />
          <path d="M116 65 162 125 142 139 96 79Z" />
        </g>
      )}

      <g fill="currentColor">
        {/* 左翼 */}
        <path d="M100 58C88 26 50 4 30 8L12 58C34 92 72 100 100 74Z" />
        {/* 右翼 */}
        <path d="M100 58c12-32 50-54 70-50l18 50c-22 34-60 42-88 16Z" />
        {/* 中心结 */}
        <ellipse cx="100" cy="58" rx="11" ry="17" />
      </g>
    </svg>
  );
}
