const shared = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const CloudIcon = (props) => (
  <svg viewBox="0 0 24 24" {...shared} {...props}>
    <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.1 8.5 4 4 0 0 0 7 18Z" />
  </svg>
);

export const GearIcon = (props) => (
  <svg viewBox="0 0 24 24" {...shared} {...props}>
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="12" cy="12" r="7.5" strokeDasharray="2 2.4" />
  </svg>
);

export const DatabaseIcon = (props) => (
  <svg viewBox="0 0 24 24" {...shared} {...props}>
    <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
    <path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    <path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
  </svg>
);

export const NetworkIcon = (props) => (
  <svg viewBox="0 0 24 24" {...shared} {...props}>
    <path d="M6.4 7.1 10.7 10.9M6.4 16.9 10.7 13.1M13.3 10.9 17.6 7.1M13.3 13.1 17.6 16.9" />
    <circle cx="5" cy="6" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="5" cy="18" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="19" cy="6" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="19" cy="18" r="2.4" fill="currentColor" stroke="none" />
  </svg>
);
