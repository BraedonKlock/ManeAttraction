import { CheckmarkIcon } from '../icons/SiteIcons';

export default function FeatureChecklist({ featureLabels, checklistStyle }) {
  return (
    <div className="about-features" style={checklistStyle}>
      {featureLabels.map((featureLabel) => (
        <div key={featureLabel} className="about-feature">
          <CheckmarkIcon />
          <span>{featureLabel}</span>
        </div>
      ))}
    </div>
  );
}
