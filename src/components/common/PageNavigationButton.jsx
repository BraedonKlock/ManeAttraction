import { useSiteNavigation } from '../../context/SiteNavigationContext';
import { ArrowRightIcon } from '../icons/SiteIcons';
import { NAVIGATION_BUTTON_VARIANTS } from './navigationButtonVariants';

const NAVIGATION_BUTTON_CLASS_NAMES = {
  [NAVIGATION_BUTTON_VARIANTS.PRIMARY]: 'btn-primary',
  [NAVIGATION_BUTTON_VARIANTS.SECONDARY]: 'btn-secondary',
};

export default function PageNavigationButton({
  destinationPage,
  buttonLabel,
  buttonVariant = NAVIGATION_BUTTON_VARIANTS.SECONDARY,
  buttonStyle,
}) {
  const { navigateToPage } = useSiteNavigation();
  const isPrimaryVariant = buttonVariant === NAVIGATION_BUTTON_VARIANTS.PRIMARY;

  return (
    <button
      type="button"
      className={NAVIGATION_BUTTON_CLASS_NAMES[buttonVariant]}
      style={buttonStyle}
      onClick={() => navigateToPage(destinationPage)}
    >
      <span>{buttonLabel}</span>
      {isPrimaryVariant && <ArrowRightIcon />}
    </button>
  );
}
