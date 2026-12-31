"use strict";
// Each | starts a new pen stroke. Indic letters share a 30–100 writing band.
// The headline is appended last so the sample and outline always agree.
function indicPaths() {
  const stem = "M84 30V100";
  const headline = (body, left = 4, right = 94) =>
    body + "|M" + left + " 30H" + right;
  const right = (body) => body + "|" + stem;
  const trunk = "M12 36C46 16 58 65 24 62C59 57 51 122 7 91";
  const a = trunk + "|M42 68H74|M74 30V100";
  const aa = a + "|M100 30V100";
  const cap = "M74 30Q63 4 45 5";
  const dot = "M48 9v0.5";
  const twoDots = "M102 48v0.5|M102 82v0.5";
  const vowelI =
    "M63 30V48H37C9 48 14 78 41 68C77 55 77 106 27 94Q46 91 70 117";
  const vowelU = "M45 30C72 42 62 68 35 64C78 57 67 121 13 92";
  const ri =
    "M7 51Q33 24 46 65L9 92|M47 30V100|M81 37Q78 61 47 61Q102 52 78 78Q60 104 98 96";
  const hindiVowels = [
    headline(a, 58, 90),
    headline(aa, 58, 112),
    headline(vowelI),
    headline(vowelI + "|M62 30C36 3 61 -6 75 2"),
    headline(vowelU),
    headline(vowelU + "|M56 73C90 38 104 81 83 98"),
    headline(ri, 0, 104),
    headline("M25 30V62L60 100|M69 30V62"),
    headline("M25 30V62L60 100|M69 30V62|" + cap),
    headline(aa + "|M100 30Q83 5 70 5", 58, 112),
    headline(aa + "|M100 30Q88 3 75 3|M78 30Q66 6 54 6", 58, 112),
    headline(a + "|" + dot, 58, 90),
    headline(a + "|" + twoDots, 58, 90),
  ];
  const ga = "M12 35C34 23 56 40 46 63Q33 89 9 75";
  const gha = "M36 30C3 27 4 63 33 59C-1 56 3 116 64 84";
  const nga = "M64 30Q6 23 17 53C22 67 64 58 63 84Q57 110 9 91|M71 60v.5";
  const nya = "M10 38Q39 20 48 55C57 85 24 98 8 80|M49 62H84";
  const ta = "M64 30V48C-9 57 16 119 70 93";
  const tha = "M49 30V49C6 49 10 100 49 100C88 100 92 49 49 49";
  const da = "M65 30V46H35C9 46 14 70 36 67C78 58 70 121 14 91";
  const dha = "M62 30V43C-10 64 25 116 63 96C95 76 58 53 42 78";
  const nna = "M13 30V65C13 91 54 91 54 65V30";
  const dentalT = "M36 100Q-16 47 79 57";
  const dentalTh = "M15 44C15 17 57 23 46 49Q39 65 9 62C11 98 53 99 78 75";
  const dentalD = "M62 30V47C5 50 3 103 61 85L76 108";
  const dentalDh = "M21 25C-4 35 12 59 32 55C3 58 8 116 77 83";
  const na = "M20 81Q10 60 37 60H84";
  const pa = "M14 30V62Q14 95 64 72";
  const ba = "M74 52C4 26 -3 117 74 84|M24 53L69 85";
  const bha = "M21 29C-1 38 7 53 24 54V86|M24 67H76";
  const ma = "M30 30V81Q30 68 15 68H76";
  const ya = "M11 30Q56 36 24 64Q7 99 77 79";
  const ra = "M60 30C69 67 42 76 22 62L66 105";
  const la = "M28 96C-10 60 25 36 46 64Q53 39 81 56|M46 64V84";
  const va = "M74 51C1 27 2 119 74 82";
  const sha = "M12 49C11 17 59 24 48 52Q42 66 16 65L54 100";
  const ssa = "M15 30V62C15 94 53 98 72 79|M15 30L72 79";
  const sa = "M50 30Q73 72 17 65L54 101|M48 61H84";
  const ha =
    "M65 30V46H37C8 46 13 72 37 67C4 69 9 100 66 105|M37 67Q86 56 62 86";
  const ksha =
    "M45 63C-8 35 65 8 58 49C56 65 8 60 14 86Q17 102 50 97|M40 80L61 111|M47 62H84";
  const gya = "M16 30C1 49 23 58 46 58Q83 71 44 101L12 75|M45 58H84";
  const hi = [
    ...hindiVowels,
    "M48 30V100|M48 65C21 25 -11 83 27 83Q43 83 48 65C67 31 106 67 75 84",
    "M13 30Q37 38 14 58Q19 92 63 80C28 80 28 46 64 49H84|" + stem,
    headline(ga, 68, 98) + "|" + stem,
    gha + "|M64 30V100",
    nga,
    "M20 30V51H53Q5 47 27 78Q46 99 78 77|" + stem,
    "M42 30V46Q2 55 20 86C49 121 105 74 72 55C43 38 30 87 57 80Q74 76 74 30",
    right("M50 30V51H34C70 110 5 100 8 62|M48 51H84"),
    "M29 30V47Q6 46 16 62Q22 72 42 65Q6 93 55 99L76 115|M42 65H67V30",
    right(nya),
    ta,
    tha,
    da,
    dha,
    right(nna),
    right(dentalT),
    dentalTh + "|M78 30V100",
    dentalD,
    headline(dentalDh, 61, 93) + "|M77 30V100",
    right(na),
    pa + "|M64 30V100",
    "M9 30V64Q9 93 47 73|M47 30V100|M47 70C73 30 111 73 77 90",
    ba + "|M74 30V100",
    headline(bha, 61, 91) + "|M76 30V100",
    ma + "|M76 30V100",
    ya + "|M77 30V100",
    ra,
    right(la),
    va + "|M74 30V100",
    headline(sha, 69, 99) + "|" + stem,
    ssa + "|M72 30V100",
    right(sa),
    ha,
    right(ksha),
    right("M20 100Q-6 46 63 55L15 90L65 112|M63 55H84"),
    right(gya),
  ].map((d) => (d.includes(" 30H") ? d : headline(d)));
  const guA = "M9 36C43 14 56 65 19 63C19 116 67 105 55 46|M57 65H84|" + stem;
  const guAA = guA + "|M110 30V100";
  const guI =
    "M44 35C3 16 7 69 35 63C-4 70 13 109 53 96Q73 90 73 68V27Q73 10 84 15";
  const guU = "M67 34C8 8 -2 101 51 101C83 101 79 69 57 68C84 60 66 41 45 51";
  const gu = [
    guA,
    guAA,
    guI,
    guI + "|M73 28C53 2 78 -8 94 3",
    guU,
    "M91 100V60C91 0 9 17 9 62C9 113 80 111 61 77L52 68C81 57 59 36 39 51",
    ri,
    guA + "|" + cap,
    guA + "|" + cap + "|M50 30Q39 4 22 4",
    guAA + "|M110 30Q96 5 78 5",
    guAA + "|M110 30Q95 5 79 5|" + cap,
    guA + "|" + dot,
    guA + "|" + twoDots,
    "M75 36C35 10 3 45 47 60L7 70Q77 40 73 81Q70 108 16 95",
    right("M8 33Q27 36 23 67Q20 94 55 78V34|M55 59H84"),
    right(ga),
    gha + "|M64 30V100",
    nga,
    "M7 34C39 18 54 61 14 58Q14 116 78 81V30",
    "M52 68C6 61 10 14 45 35C68 54 -1 83 30 98Q77 115 86 71V30|M52 68Q75 70 86 49",
    "M8 52C13 17 54 24 36 54Q21 83 85 29C-3 108 89 125 69 74L48 53",
    ga + "|M47 56H73Q72 32 88 30|M73 56Q99 102 45 99",
    right(nya),
    "M20 35C65 10 90 52 45 65C-2 78 28 115 73 94",
    "M64 36C43 15 5 39 40 58C-1 54 3 105 55 99C97 95 78 59 40 58",
    "M72 37C28 11 1 51 42 63C87 77 64 116 13 91",
    "M50 28C78 42 0 54 27 88C53 122 94 77 67 66Q54 59 42 76",
    right("M9 30V71Q9 104 59 92|M37 66Q67 58 49 30"),
    right(dentalT),
    dentalTh + "|M78 30V100",
    "M63 37C26 10 0 56 39 60C-4 59 9 118 70 92",
    dentalDh + "|M77 30V100",
    right(na),
    pa + "|M64 30V100",
    "M69 34C41 16 11 44 48 60L10 69Q83 40 60 90Q51 108 13 94",
    right("M48 37C-6 7 2 122 55 92V48H84"),
    right("M32 30C-6 19 3 96 59 94V37|M59 60H84"),
    ma + "|M76 30V100",
    ya + "|M77 30V100",
    "M19 35C57 10 88 65 22 65L64 103",
    right("M49 35C1 7 -9 112 59 95|M42 62H84"),
    va + "|M74 30V100",
    right(sha),
    ssa + "|M72 30V100",
    right(sa),
    "M67 38C25 9 4 65 45 60C5 57 2 102 65 101|M45 60Q89 49 67 83",
    "M38 98C-1 69 7 24 36 31Q64 37 42 72C51 15 94 12 89 99",
    right(ksha),
    right(gya),
  ];
  const marathiForms = {
    ळ: headline(
      "M65 30V54|M65 54C39 54 47 93 23 93C-4 93 1 40 28 56C43 64 43 93 65 93C91 93 89 54 65 54",
    ),
    ॲ: headline(a + "|M57 5Q74 32 91 5", 54, 94),
    ऑ: headline(aa + "|M69 5Q87 32 105 5", 55, 114),
    ऌ: headline(
      "M64 30V49|M38 92C-6 65 20 33 47 58|M41 65C61 26 101 57 65 82S64 122 81 107",
    ),
  };
  // Match by glyph so the extra Marathi vowels never shift consonant paths.
  const mr = SETS.mr.map(
    (symbol) => marathiForms[symbol] ?? hi[SETS.hi.indexOf(symbol)],
  );
  return { hi, gu, mr };
}
const INDIC = indicPaths();
