export default function SectionHeader({ sectionLabel, sectionTitle, sectionSubtitle }) {
  return (
    <div className="section-header reveal">
      <span className="section-label">{sectionLabel}</span>
      <h2 className="section-title">{sectionTitle}</h2>
      {sectionSubtitle && <p className="section-subtitle">{sectionSubtitle}</p>}
    </div>
  );
}
