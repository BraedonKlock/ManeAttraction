const CENTERED_HERO_CONTENT_STYLE = { textAlign: 'center', display: 'block' };
const FULL_WIDTH_HERO_TITLE_STYLE = { maxWidth: '100%' };
const CENTERED_HERO_DESCRIPTION_STYLE = { maxWidth: '600px', margin: '0 auto' };

export default function PageHeroBanner({
  backgroundImageSource,
  backgroundImageAlternativeText,
  backgroundImageFocalPoint,
  minimumHeight,
  heroLabel,
  heroTitle,
  heroDescription,
}) {
  return (
    <section className="hero" style={{ minHeight: minimumHeight }}>
      <div
        className={backgroundImageFocalPoint ? 'hero-background focal-point-hero-background' : 'hero-background'}
        style={
          backgroundImageFocalPoint && {
            '--desktop-focal-point': backgroundImageFocalPoint.desktop,
            '--mobile-focal-point': backgroundImageFocalPoint.mobile,
          }
        }
      >
        <img src={backgroundImageSource} alt={backgroundImageAlternativeText} />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content" style={CENTERED_HERO_CONTENT_STYLE}>
        <span className="hero-label">{heroLabel}</span>
        <h1 className="hero-title" style={FULL_WIDTH_HERO_TITLE_STYLE}>
          {heroTitle}
        </h1>
        {heroDescription && (
          <p className="hero-description" style={CENTERED_HERO_DESCRIPTION_STYLE}>
            {heroDescription}
          </p>
        )}
      </div>
    </section>
  );
}
