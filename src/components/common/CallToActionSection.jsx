import { ROSE_TO_CREAM_GRADIENT_BACKGROUND_STYLE } from './sectionBackgroundStyles';

const MEDIUM_BOTTOM_SPACING_STYLE = { marginBottom: 'var(--spacing-md)' };

export default function CallToActionSection({
  sectionLabel,
  sectionTitle,
  sectionSubtitle,
  subtitleStyle = MEDIUM_BOTTOM_SPACING_STYLE,
  sectionBackgroundStyle = ROSE_TO_CREAM_GRADIENT_BACKGROUND_STYLE,
  children,
}) {
  return (
    <section className="section text-center" style={sectionBackgroundStyle}>
      <div className="reveal">
        <span className="section-label">{sectionLabel}</span>
        <h2 className="section-title" style={MEDIUM_BOTTOM_SPACING_STYLE}>
          {sectionTitle}
        </h2>
        {sectionSubtitle && (
          <p className="section-subtitle" style={subtitleStyle}>
            {sectionSubtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
