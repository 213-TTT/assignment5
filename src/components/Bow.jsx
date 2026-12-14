/**
 * 蝴蝶结：直接使用抠好的透明 PNG（/images/bow.png）
 * 结心位于图片高度 28.5% 处，外部按此比例对齐
 */
const ASPECT = 1.34;

export default function Bow({ size = 56, className = '', sway = false, style }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/bow.png`}
      alt=""
      width={size}
      height={Math.round(size / ASPECT)}
      className={['bow', sway ? 'bow-sway' : '', className].filter(Boolean).join(' ')}
      style={style}
      aria-hidden="true"
      draggable="false"
    />
  );
}
