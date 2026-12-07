import PropTypes from 'prop-types';

// ----------------------------------------------------------------------

export function Logo({ width = 26, height = 30, main = '#173b6c', side = '#1b2430' }) {
  return (
    <svg viewBox="8.43 2 83.14 96" width={width} height={height} aria-hidden="true">
      <path fill={main} d="M50 2 L91.57 26 L91.57 40.43 L64 24.52 L64 89.92 L51.5 97.13 L51.5 17.3 L50 16.43 L48.5 17.3 L48.5 97.13 L36 89.92 L36 24.52 L8.43 40.43 L8.43 26Z" />
      <path fill={side} d="M8.43 43.9 L20.93 36.68 L20.93 66 L33 66 L33 88.19 L8.43 74Z M91.57 43.9 L79.07 36.68 L79.07 66 L67 66 L67 88.19 L91.57 74Z" />
    </svg>
  );
}

Logo.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  main: PropTypes.string,
  side: PropTypes.string,
};
