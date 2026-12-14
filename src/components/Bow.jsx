/**
 * 缎面蝴蝶结：两个饱满的翼 + 中间结，外形参照黑色丝带蝴蝶结
 * tails=true 时额外画出两条下垂飘带（用于导入页礼盒）
 */
export default function Bow({
  size = 56,
  className = '',
  sway = false,
  tails = false,
  style,
}) {
  return (
    <svg
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      width={size}
      height={Math.round(size * 0.7)}
      viewBox="0 0 200 140"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      {tails && (
        <g fill="currentColor">
          <rect
            x="87"
            y="66"
            width="26"
            height="72"
            rx="2"
            transform="rotate(-19 100 66)"
          />
          <rect
            x="87"
            y="66"
            width="26"
            height="72"
            rx="2"
            transform="rotate(19 100 66)"
          />
        </g>
      )}

      <g fill="currentColor">
        {/* 左翼：外缘斜切，内缘弧线 */}
        <path d="M100 64C86 44 50 22 30 24L12 66C34 84 70 92 100 76Z" />
        {/* 右翼 */}
        <path d="M100 64c14-20 50-42 70-40l18 42c-22 18-58 26-88 10Z" />
        {/* 中心结 */}
        <ellipse cx="100" cy="64" rx="9.5" ry="13.5" />
      </g>
    </svg>
  );
}
