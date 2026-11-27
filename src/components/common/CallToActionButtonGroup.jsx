const BUTTON_GROUP_LAYOUT_STYLE = {
  display: 'flex',
  gap: 'var(--spacing-sm)',
  justifyContent: 'center',
  flexWrap: 'wrap',
};

export default function CallToActionButtonGroup({ children }) {
  return <div style={BUTTON_GROUP_LAYOUT_STYLE}>{children}</div>;
}
