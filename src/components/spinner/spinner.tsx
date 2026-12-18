import './spinner.css';

const SpinnerPath = {
  Infinity: 'M12 12 C14 8.5 19 8.5 19 12 C19 15.5 14 15.5 12 12 C10 8.5 5 8.5 5 12 C5 15.5 10 15.5 12 12 Z',
  CircleTop: 'M12 8 C14.21 8 16 9.79 16 12 C16 14.21 14.21 16 12 16 C9.79 16 8 14.21 8 12 C8 9.79 9.79 8 12 8 Z',
  CircleBottom: 'M12 16 C14.21 16 16 14.21 16 12 C16 9.79 14.21 8 12 8 C9.79 8 8 9.79 8 12 C8 14.21 9.79 16 12 16 Z',
} as const;

const SpinnerAnimation = {
  Duration: '5s',
  Easing: '0.42 0 0.58 1',
  Separator: ';',
} as const;

const ANIMATION_FRAMES = [
  SpinnerPath.Infinity,
  SpinnerPath.CircleTop,
  SpinnerPath.Infinity,
  SpinnerPath.CircleBottom,
  SpinnerPath.Infinity,
];

const TRANSITIONS_COUNT = ANIMATION_FRAMES.length - 1;

const ANIMATION_VALUES = ANIMATION_FRAMES.join(SpinnerAnimation.Separator);

const KEY_TIMES = ANIMATION_FRAMES
  .map((_frame, frameIndex) => frameIndex / TRANSITIONS_COUNT)
  .join(SpinnerAnimation.Separator);

const KEY_SPLINES = Array.from({length: TRANSITIONS_COUNT}, () => SpinnerAnimation.Easing)
  .join(SpinnerAnimation.Separator);

function Spinner(): JSX.Element {
  return (
    <div className="spinner">
      <svg className="spinner__icon" viewBox="0 0 24 24" width="64" height="64" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d={SpinnerPath.Infinity}
        >
          <animate
            attributeName="d"
            dur={SpinnerAnimation.Duration}
            repeatCount="indefinite"
            values={ANIMATION_VALUES}
            keyTimes={KEY_TIMES}
            calcMode="spline"
            keySplines={KEY_SPLINES}
          />
        </path>
      </svg>
      <p className="spinner__text">Loading...</p>
    </div>
  );
}

export default Spinner;
