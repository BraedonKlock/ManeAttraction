const CENTERED_HERO_CONTENT_STYLE = { textAlign: 'center', display: 'block' };
const FULL_WIDTH_HERO_TITLE_STYLE = { maxWidth: '100%' };
const CENTERED_HERO_DESCRIPTION_STYLE = { maxWidth: '600px', margin: '0 auto' };

export default function PageHeroBanner({
  backgroundImageSource,
  backgroundImageAlternativeText,
  minimumHeight,
  heroLabel,
  heroTitle,
  heroDescription,
}) {
  return (
    <section className="hero" style={{ minHeight: minimumHeight }}>
      <div className="hero-background">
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
