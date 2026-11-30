const DottedSeparator = () => (
  <svg
    aria-hidden="true"
    preserveAspectRatio="none"
    viewBox="0 0 400 2"
    className="h-2 w-full text-stone-300 dark:text-stone-700"
  >
    <path
      d="M1 1h398"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="0.5 8"
    />
  </svg>
);

export default DottedSeparator;
