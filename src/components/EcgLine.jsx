const EcgLine = ({ className = '', animated = false }) => (
  <svg
    viewBox="0 0 120 24"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M0 12h22l4-8 6 16 6-24 6 20 5-4h71"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={animated ? 'ecg-line' : ''}
    />
  </svg>
)

export default EcgLine
