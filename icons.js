// All symbols use a common 32-unit grid and rounded outlines.
const symbols = {
  home: '<path d="M3 14 16 3l13 11M6 12v16h7v-9h6v9h7V12"/>',
  prev: '<path d="M20 6 10 16l10 10"/>',
  next: '<path d="m12 6 10 10-10 10"/>',
  play: '<path fill="currentColor" d="M9 5v22l17-11Z"/>',
  sound: '<path d="M3 12h6l7-7v22l-7-7H3zM21 11q5 5 0 10M25 6q9 10 0 20"/>',
  clear: '<path d="M5 13a11 11 0 1 1 2 10M5 5v8h8"/>',
  star: '<path fill="#ffda43" stroke="#ec970d" d="m16 2 4.6 9 10 1.4-7.3 7 1.8 10L16 25l-9 4.4 1.7-10-7.3-7 10-1.4Z"/>',
};

const face = '<path d="M11 17v1m10-1v1m-7 4q2 2 4 0"/>';
const animal =
  '<path fill="white" d="M4 17Q4 7 16 7T28 17Q29 28 16 28T4 17Z"/>';
const leaf = '<path fill="#65d979" d="M16 9Q16 1 25 2q-1 6-9 7Z"/>';
const illustrations = [
  '<path fill="#ff5a65" d="M16 10C-2 0 3 32 13 28Q16 27 19 28C29 32 34 0 16 10ZM16 10l-4-7"/>' +
    leaf,
  '<circle fill="#ff9736" cx="16" cy="16" r="13"/><path d="M3 16h26M16 3v26M7 7q10 9 0 18M25 7q-10 9 0 18"/>',
  '<path fill="#ffbb65" d="M5 15V4l7 5h8l7-5v11Q31 28 16 28T5 15Z"/>' + face,
  animal +
    '<path fill="#bb754b" d="M11 8Q4 2 2 16t9-8M21 8q7-6 9 8t-9-8"/>' +
    face,
  '<circle fill="#9ebcf3" cx="8" cy="15" r="7"/><circle fill="#9ebcf3" cx="24" cy="15" r="7"/><path fill="#b8d6ff" d="M7 15a9 9 0 1 1 18 0q0 6-6 7v5h-6v-5q-6-1-6-7Z"/><path d="M12 15v1m8-1v1"/>',
  '<path fill="#4ed5f5" d="M9 16Q20 0 30 16 20 32 9 16L2 23V9ZM23 14v1"/>',
  leaf +
    '<g fill="#bb85ed">' +
    [
      [16, 25],
      [12, 18],
      [20, 18],
      [8, 11],
      [16, 11],
      [24, 11],
    ]
      .map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4"/>')
      .join("") +
    "</g>",
  '<path fill="#ffdc87" d="M6 13v15h20V13"/><path fill="#ff7673" d="M2 14 16 3l14 11ZM13 28v-8h6v8"/>',
  '<path fill="#ffc567" d="m8 14 8 16 8-16Z"/><path fill="#ff91c8" d="M7 12a9 9 0 0 1 18 0q6 7-9 5-15 2-9-5Z"/>',
  '<path fill="#b996f9" d="M4 17a12 12 0 0 1 24 0Z"/><path d="M8 17q-4 4 0 11m6-11q4 5 0 12m7-12q-4 4 2 11M12 11v1m8-1v1"/>',
  '<path fill="#f97892" d="M13 2 27 10 16 24 3 12Z"/><path d="M13 2l3 22q0 8 11 4M3 12l24-2"/>',
  '<circle fill="#e7883a" cx="16" cy="16" r="14"/><circle fill="#ffdb84" cx="16" cy="17" r="10"/>' +
    face,
  '<path fill="#ffc72e" d="M17 8C33 6 30 28 12 29 1 29 3 24 7 18Q8 7 17 8Z"/>' +
    leaf,
  '<ellipse fill="#a6edff" cx="12" cy="14" rx="6" ry="9"/><ellipse fill="#fff5cd" cx="21" cy="14" rx="5" ry="8"/><path fill="#dc9761" d="M2 15q14 7 28 0-1 14-14 14T2 15Z"/>',
  '<circle fill="#ff9c28" cx="16" cy="18" r="11"/>' + leaf,
  '<g fill="#294366"><circle cx="7" cy="8" r="5"/><circle cx="25" cy="8" r="5"/></g>' +
    animal +
    '<path stroke-width="5" d="m10 18 2-3m10 3-2-3"/>' +
    face,
  '<path fill="#ffd447" d="M5 25 2 8l8 6 6-11 6 11 8-6-3 17ZM5 21h22"/>',
  '<g fill="#ffcfe0"><ellipse cx="10" cy="11" rx="4" ry="10"/><ellipse cx="22" cy="11" rx="4" ry="10"/></g><ellipse fill="white" cx="16" cy="20" rx="11" ry="9"/>' +
    face,
  '<circle fill="#ffdf4e" cx="16" cy="16" r="8"/><path d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2"/>',
  '<path fill="#ffad47" d="M6 13Q0 1 12 7h8q12-6 6 6 8 16-10 16T6 13ZM16 7v6m-6-5 2 4m10-4-2 4M4 19h3m18 0h3"/>' +
    face,
  '<path fill="#ff768a" d="M2 17a14 14 0 0 1 28 0Z"/><path d="M16 17v9q0 7-6 1"/>',
  '<path fill="#8bdeec" d="M2 7h18l9 10v7H2ZM20 7v10h9M7 12h7"/><circle fill="white" cx="8" cy="24" r="4"/><circle fill="white" cx="23" cy="24" r="4"/>',
  '<path fill="#70d686" d="M2 10h28a14 14 0 0 1-28 0Z"/><path fill="#ff677b" d="M5 10h22a11 11 0 0 1-22 0ZM12 14v1m8-1v1m-4 2v1"/>',
  '<rect fill="#5896d8" x="5" y="2" width="22" height="28" rx="3"/><path stroke="white" d="M16 6v19M10 10q6-3 12 0m-12 5q6-3 12 0m-12 5q6-3 12 0"/>',
  '<circle fill="#f57392" cx="13" cy="18" r="11"/><circle fill="white" cx="13" cy="18" r="4"/><path d="M24 18V3q7-2 5 4l-5 4"/>',
  animal +
    '<path fill="white" d="M7 12Q1 0 11 7M25 12Q31 0 21 7"/><path d="M16 7v7m-6-6 2 4m10-4-2 4M5 16l3 2m19-2-3 2"/>' +
    face,
];
function icon(name) {
  const picture = typeof name === "number";
  return (
    '<svg aria-hidden="true" class="icon" viewBox="0 0 32 32" stroke="currentColor" stroke-width="' +
    (picture ? 1.8 : 3) +
    '" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
    (picture ? illustrations[name] : symbols[name]) +
    "</svg>"
  );
}
