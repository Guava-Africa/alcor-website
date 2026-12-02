const industries = [
  ["Retail & FMCG", "M3 9h18l-2-5H5L3 9Zm1 0v11h16V9M9 20v-6h6v6"],
  ["Agriculture", "M12 21V10m0 6C6 16 4 12 4 7c5 0 8 3 8 7m0-3c0-5 3-8 8-8 0 5-3 8-8 8"],
  ["Mining", "m3 20 7-12 4 6 2-3 5 9H3Zm5-8 2 2 2-2"],
  ["Construction", "M4 21V4h15l2 4H4m5-4v17M2 21h9m7-13v6l-2 2"],
  ["Manufacturing", "M3 21V10l6 3v-3l6 3V4h4l2 17H3Zm4-4h1m3 0h1m3 0h1"],
  ["Government & NGOs", "M3 9h18L12 3 3 9Zm1 12h16M6 11v7m6-7v7m6-7v7"],
  ["Energy & fuel supplies", "M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11Zm-3 12a3 3 0 0 0 3 3"],
];

export default function IndustryList() {
  return (
    <ul className="industry-list">
      {industries.map(([industry, icon]) => (
        <li key={industry}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={icon} />
          </svg>
          <span>{industry}</span>
        </li>
      ))}
    </ul>
  );
}
