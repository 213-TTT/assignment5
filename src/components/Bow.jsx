/**
 * 蝴蝶结：直接使用 🎀 字形并用 CSS 滤镜压成纯黑剪影，
 * 保证各平台的形状都与系统 emoji 一致，不会出现“画得不像”的问题。
 * size 对应 emoji 字号（px）。
 */
export default function Bow({ size = 56, className = '', sway = false, style }) {
  return (
    <span
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      style={{ fontSize: size, ...style }}
      aria-hidden="true"
    >
      🎀
    </span>
  );
}
