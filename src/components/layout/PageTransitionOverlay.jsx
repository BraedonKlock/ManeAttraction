import { PAGE_TRANSITION_PHASES } from '../../hooks/usePageTransitionNavigation';
import joinClassNames from '../../utilities/joinClassNames';

const TRANSITION_PHASE_CLASS_NAMES = {
  [PAGE_TRANSITION_PHASES.IDLE]: null,
  [PAGE_TRANSITION_PHASES.COVERING]: 'active',
  [PAGE_TRANSITION_PHASES.EXITING]: 'exit',
};

export default function PageTransitionOverlay({ transitionPhase }) {
  return (
    <div className={joinClassNames('page-transition', TRANSITION_PHASE_CLASS_NAMES[transitionPhase])}>
      <div className="transition-slide" />
    </div>
  );
}
