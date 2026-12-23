export default function EditorialVisual({ className = '', label, title, mark = 'S/B', detail, imageSrc, imageAlt }) {
  return <div className={`editorial-visual${imageSrc ? ' has-photo' : ''} ${className}`} role="img" aria-label={imageAlt || `${label}: ${title}`}>
    {imageSrc && <img className="editorial-photo" src={imageSrc} alt="" loading="lazy"/>}
    <div className="visual-frame">
      <span className="visual-kicker">{label}</span>
      <span className="visual-mark" aria-hidden="true">{mark}</span>
      <div className="visual-title"><span>{detail}</span><strong>{title}</strong></div>
      <span className="visual-index">SHINEBOLDBEAUTY · 01</span>
    </div>
  </div>;
}
