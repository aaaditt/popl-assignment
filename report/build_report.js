// Builds Group138_POPL_Report.docx (the report uploaded to LMS).
//
//   cd report && npm install && node build_report.js
//
// The code listings are read from the real program files, and the outputs come from
// outputs/ (screenshots in outputs/screenshots/1_cpp.png ... 4_python.png, text in
// outputs/1_cpp.txt ...). Anything still missing is shown as a yellow placeholder.

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, WidthType, ShadingType, BorderStyle, LevelFormat,
  Footer, PageNumber, PageBreak,
} = require("docx");

// ---------------------------------------------------------------- settings
const MEMBERS = [
  { name: "AADIT CHANDRA", id: "2024A7PS0248U", section: "[Lab section]" },
  { name: "[FARDIN - FULL NAME]", id: "2024A7PS0286U", section: "[Lab section]" },
];
const GROUP = 138;
const SUBMITTED_ON = "[Date of submission]";

const ROOT = path.join(__dirname, "..");
const OUT_FILE = path.join(ROOT, `Group${GROUP}_POPL_Report.docx`);
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
const exists = (f) => fs.existsSync(path.join(ROOT, f));

const FONT = "Times New Roman";
const MONO = "Consolas";
const CONTENT_WIDTH = 9026; // A4 width 11906 - 2 x 1440 margins (DXA)

// ---------------------------------------------------------------- helpers
const isPlaceholder = (s) => /\[[^\]]*\]/.test(s);
const run = (text, opts = {}) =>
  new TextRun({ text, font: FONT, size: 24, ...opts, ...(isPlaceholder(text) ? { highlight: "yellow" } : {}) });

const para = (text, opts = {}) =>
  new Paragraph({ spacing: { after: 120, line: 300 }, ...opts, children: Array.isArray(text) ? text : [run(text)] });

const heading1 = (text) =>
  new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(text)] });
const heading2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });

// Each numbered list gets its own numbering reference so it restarts at 1.
const numberingConfigs = [];
function numberedList(items) {
  const ref = `list${numberingConfigs.length}`;
  numberingConfigs.push({
    reference: ref,
    levels: [
      { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 540, hanging: 360 } } } },
      { level: 1, format: LevelFormat.LOWER_LETTER, text: "%2)", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 1080, hanging: 360 } } } },
    ],
  });
  const out = [];
  for (const item of items) {
    const [text, subs] = Array.isArray(item) ? item : [item, []];
    out.push(new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 60, line: 300 }, children: richText(text) }));
    for (const s of subs) {
      out.push(new Paragraph({ numbering: { reference: ref, level: 1 }, spacing: { after: 40, line: 300 }, children: richText(s) }));
    }
  }
  return out;
}

// `code` inside text is rendered in the monospace font.
function richText(text) {
  return text.split(/(`[^`]+`)/).filter(Boolean).map((part) =>
    part.startsWith("`") ? new TextRun({ text: part.slice(1, -1), font: MONO, size: 21 }) : run(part));
}

// Monospace block with light grey background (code listings, input file, text output).
// Drawn as a one-cell table: renders the same in Word, LibreOffice and Google Docs.
function monoBlock(text, size = 19) {
  const lines = text.replace(/\n+$/, "").split("\n");
  const border = { style: BorderStyle.SINGLE, size: 6, color: "BFBFBF" };
  return [new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      borders: { top: border, bottom: border, left: border, right: border },
      shading: { type: ShadingType.CLEAR, color: "auto", fill: "F2F2F2" },
      margins: { top: 100, bottom: 100, left: 140, right: 140 },
      children: lines.map((line) => new Paragraph({
        spacing: { before: 0, after: 0, line: 240 },
        children: [new TextRun({ text: line.length ? line : " ", font: MONO, size })],
      })),
    })] })],
  })];
}

function table(header, rows, widths) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "808080" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (text, w, isHead, isTotal) => new TableCell({
    width: { size: w, type: WidthType.DXA },
    borders,
    shading: isHead ? { type: ShadingType.CLEAR, color: "auto", fill: "D9E2F3" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      children: (isHead || isTotal) ? [new TextRun({ text, font: FONT, size: 22, bold: true })] : richText(text),
    })],
  });
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, widths[i], true)) }),
      ...rows.map((r, ri) => new TableRow({
        children: r.map((c, i) => cell(c, widths[i], false, ri === rows.length - 1 && /^Total/.test(r[0]))),
      })),
    ],
  });
}
const spacer = () => new Paragraph({ spacing: { after: 120 }, children: [] });

// Image size from the PNG/JPEG header, so screenshots keep their aspect ratio.
function imageSize(buf) {
  if (buf.readUInt32BE(0) === 0x89504e47) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), type: "png" };
  let i = 2; // JPEG: walk the markers to the SOF segment
  while (i < buf.length) {
    const marker = buf.readUInt16BE(i);
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7), type: "jpg" };
    }
    i += 2 + len;
  }
  throw new Error("Unknown image format");
}

function findScreenshot(base) {
  for (const ext of ["png", "jpg", "jpeg", "PNG", "JPG"]) {
    const f = `outputs/screenshots/${base}.${ext}`;
    if (exists(f)) return f;
  }
  return null;
}

// OUTPUT section: screenshot if available, else the saved text output, else a placeholder.
function outputSection(base, caption, expectedText) {
  const out = [heading2("OUTPUT")];
  const shot = findScreenshot(base);
  if (shot) {
    const buf = fs.readFileSync(path.join(ROOT, shot));
    const { w, h, type } = imageSize(buf);
    const scale = Math.min(1, 600 / w, 820 / h);
    out.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new ImageRun({ type, data: buf, transformation: { width: Math.round(w * scale), height: Math.round(h * scale) },
        altText: { title: caption, description: caption, name: base } })],
    }));
    out.push(para([run(caption, { italics: true, size: 20 })], { alignment: AlignmentType.CENTER }));
  } else {
    out.push(para("[Insert screenshot of the terminal output here]"));
    const txt = exists(`outputs/${base}.txt`) ? read(`outputs/${base}.txt`) : expectedText;
    out.push(...monoBlock(txt));
    if (!exists(`outputs/${base}.txt`)) out.push(para("[Execution time from the server run]"));
  }
  return out;
}

// ---------------------------------------------------------------- content
const RECURRENCE_ROWS = [
  ["0", "3(0) + 4(0) + 7", "7"],
  ["1", "3(1) + 4(1) + 7", "14"],
  ["2", "3(4) + 4(2) + 7", "27"],
  ["3", "3(27) + 1 + 3(14)", "124"],
  ["4", "3(124) + 1 + 3(27)", "454"],
  ["5", "3(454) + 1 + 3(124)", "1735"],
  ["6", "3(1735) + 1 + 3(454)", "6568"],
  ["7", "3(6568) + 1 + 3(1735)", "24910"],
  ["8", "3(24910) + 1 + 3(6568)", "94435"],
  ["9", "3(94435) + 1 + 3(24910)", "358036"],
];
const RECURRENCE_OUTPUT =
  "f(0) = 7\nf(1) = 14\nf(2) = 27\nf(4) = 454\nf(7) = 24910\nf(9) = 358036";

const recurrenceQuestion = (lang, sig) => [
  para([run(`Write a ${lang} program ${sig} to implement the following RECURRENCE RELATION (assume that n ≥ 0):`, { bold: true })]),
  para([run("f(n) = A·n² + B·n + C,   for n = 0, 1, 2", { bold: true })], { indent: { left: 720 } }),
  para([run("f(n) = D·f(n−1) + X + Y·f(n−2),   for n > 2", { bold: true })], { indent: { left: 720 } }),
  para([run("Test Scenario Inputs: n = 0, 1, 2, 4, 7, 9.   Outputs: 7, 14, 27, 454, 24910, 358036", { bold: true })]),
  para("With the coefficients from Problem 1 (A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3) the recurrence becomes f(n) = 3n² + 4n + 7 for n ≤ 2 and f(n) = 3·f(n−1) + 1 + 3·f(n−2) for n > 2."),
];

const recurrenceComplexityText = (callWord) => numberedList([
  "Base case (n ≤ 2): a comparison and a fixed number of multiplications and additions, so O(1).",
  `Recursive case (n > 2): ${callWord} makes two recursive calls, f(n−1) and f(n−2), plus constant work. So T(n) = T(n−1) + T(n−2) + O(1).`,
  "This is the Fibonacci recurrence, so T(n) = Θ(φⁿ), where φ = (1 + √5)/2 ≈ 1.618. Because T(n) ≤ 2·T(n−1) + O(1), it is also bounded above by O(2ⁿ). The same sub-problems are recomputed many times (no memoisation).",
  "Exact number of calls: C(n) = C(n−1) + C(n−2) + 1 with C(0) = C(1) = C(2) = 1, giving C(4) = 5, C(7) = 25 and C(9) = 67. The whole test scenario makes 1 + 1 + 1 + 5 + 25 + 67 = 100 calls, dominated by the largest input n = 9.",
  "Space: the recursion is at most n levels deep, so O(n) stack frames (activation records).",
  "Both languages have arbitrary-precision integers, so the values (which grow about 3.79 times per step) never overflow.",
  "Possible improvement (not used, since the assignment asks for the recursive definition): memoisation or a bottom-up loop gives O(n) time.",
]);

function buildChildren() {
  const c = [];

  // ---- title page
  const centre = (text, size, bold = true, after = 120) =>
    para([run(text, { size, bold })], { alignment: AlignmentType.CENTER, spacing: { after } });
  c.push(new Paragraph({ spacing: { before: 1200 }, children: [] }));
  c.push(centre("BITS PILANI, DUBAI CAMPUS", 36));
  c.push(centre("Academic City, Dubai, UAE", 26, false, 1000));
  c.push(centre("PRINCIPLES OF PROGRAMMING LANGUAGES", 34));
  c.push(centre("CS F301", 30));
  c.push(centre("Semester 1 2026-27", 28, false, 800));
  c.push(centre("ASSIGNMENT", 34, true, 300));
  c.push(centre(`GROUP ${GROUP}`, 32, true, 1000));
  c.push(para([run("PREPARED BY:", { bold: true, size: 26 })]));
  for (const m of MEMBERS) {
    c.push(para([run(`${m.name} (${m.id}) - `, { size: 26 }), run(m.section, { size: 26 })]));
  }
  c.push(para([run("SUBMITTED ON: ", { bold: true, size: 26 }), run(SUBMITTED_ON, { size: 26 })], { spacing: { before: 300 } }));
  c.push(para([run("Problems solved: 1, 2, 3, 4 (two-member group)", { size: 24, italics: true })], { spacing: { before: 300 } }));

  // ---- Problem 1
  c.push(heading1("1. Coefficients A, B, C, D, X, Y (C++)"));
  c.push(para([run("Write a C++ program to compute the values of the coefficients a, b, c, d, x, y. Compute the value of the coefficients as follows:", { bold: true })]));
  for (const [k, m] of [["A", 4], ["B", 7], ["C", 8], ["D", 9], ["X", 10], ["Y", 6]]) {
    c.push(para([run(`${k} = (Sum of ASCII values of all characters, present in the ID numbers, of all group members) % ${m} + 1`, { bold: true })], { indent: { left: 360 }, spacing: { after: 40 } }));
  }
  c.push(heading2("ALGORITHM"));
  c.push(...numberedList([
    "Start the program and record the start time using `std::chrono::steady_clock::now()`.",
    "Include the header files `iostream`, `string` and `chrono`.",
    "Store the ID numbers of both group members in an array of strings: 2024A7PS0248U and 2024A7PS0286U.",
    "Initialise an integer variable `sum = 0`.",
    "Use an outer loop to traverse each ID number.",
    "Use an inner loop to traverse every character of the current ID, convert it to its ASCII value with a type cast `(int) ch`, and add it to `sum`.",
    ["Compute the coefficients:", ["A = (sum % 4) + 1", "B = (sum % 7) + 1", "C = (sum % 8) + 1", "D = (sum % 9) + 1", "X = (sum % 10) + 1", "Y = (sum % 6) + 1"]],
    "Record the end time and compute the execution time in microseconds.",
    "Display the ID numbers, the ASCII sum, the six coefficients and the execution time.",
    "Stop the program.",
  ]));
  c.push(para([run("Hand check: ", { bold: true }), run("ASCII sum of 2024A7PS0248U = 774 and of 2024A7PS0286U = 776, so sum = 1550. Then 1550 % 4 = 2 → A = 3; 1550 % 7 = 3 → B = 4; 1550 % 8 = 6 → C = 7; 1550 % 9 = 2 → D = 3; 1550 % 10 = 0 → X = 1; 1550 % 6 = 2 → Y = 3.")]));
  c.push(heading2("TIME COMPLEXITY"));
  c.push(para([run("T(L) = O(L)", { bold: true })]));
  c.push(para("where L is the total number of characters in all the ID numbers (2 IDs × 13 characters = 26)."));
  c.push(...numberedList([
    "Starting the timer, declaring the array and setting sum = 0 are single steps, so O(1).",
    "The outer loop runs once per ID and the inner loop once per character, so the loop body runs L times in total.",
    "Converting a character to ASCII and adding it to sum is O(1), done L times, so the loops cost O(L).",
    "Computing A, B, C, D, X and Y is six fixed modulo operations, so O(1).",
    "Stopping the timer and printing the results is a fixed number of steps, O(1).",
    "Only the nested loop grows with the input, so the overall time complexity is O(L). Since the IDs have a fixed length this is effectively constant. Extra space is O(1).",
  ]));
  c.push(spacer());
  c.push(table(["OPERATION", "COMPLEXITY"], [
    ["Timer start / end (`steady_clock::now()`)", "O(1)"],
    ["Declaring `ids[]` and `sum = 0`", "O(1)"],
    ["Outer loop (for each ID)", "O(m), m = number of IDs = 2"],
    ["Inner loop (for each character)", "O(L) in total"],
    ["`sum += (int) ch`", "O(1) per character"],
    ["A, B, C, D, X, Y calculations", "O(1)"],
    ["`duration_cast` and `cout` statements", "O(1)"],
    ["Total", "O(L)"],
  ], [6026, 3000]));
  c.push(heading2("CODE"));
  c.push(...monoBlock(read("group138.cpp")));
  c.push(para([run("Commands: ", { bold: true }), ...richText("`g++ -o group138 group138.cpp`  then  `./group138 > coefficients`  and  `cat coefficients`")], { spacing: { before: 120 } }));
  c.push(...outputSection("1_cpp", "Figure 1: Output of the C++ program (group138)",
    "ID 1: 2024A7PS0248U\nID 2: 2024A7PS0286U\nSum of ASCII values = 1550\nA = 3\nB = 4\nC = 7\nD = 3\nX = 1\nY = 3"));

  // ---- Problem 2
  c.push(heading1("2. Recurrence Relation (PicoLisp)"));
  c.push(...recurrenceQuestion("PICOLISP", "(recursive function: (de f (n) ...))"));
  c.push(heading2("ALGORITHM"));
  c.push(...numberedList([
    "Start.",
    "Store the coefficients from Problem 1 as global symbols: `(setq A 3  B 4  C 7  D 3  X 1  Y 3)`.",
    "Define the recursive function `(de f (n) ...)` to implement the recurrence relation.",
    "Check whether n ≤ 2 using `(<= n 2)`.",
    "If true, compute and return the base expression A·n² + B·n + C, i.e. `(+ (* A n n) (* B n) C)`.",
    "Otherwise, recursively compute f(n−1) and f(n−2) and return D·f(n−1) + X + Y·f(n−2), i.e. `(+ (* D (f (- n 1))) X (* Y (f (- n 2))))`.",
    "Record the start time in microseconds with `(usec)` and store it in the local variable `Start` using `let`.",
    "Loop through the test inputs n = 0, 1, 2, 4, 7, 9 using `(for n (0 1 2 4 7 9) ...)`.",
    "For each input, compute f(n) and print `f(n) = value` using `prinl`.",
    "Compute the elapsed time `(- (usec) Start)` and print it in microseconds.",
    "Stop.",
  ]));
  c.push(para([run("Hand calculation of the recurrence:", { bold: true })], { spacing: { before: 120 } }));
  c.push(table(["n", "CALCULATION", "f(n)"], RECURRENCE_ROWS, [1200, 5326, 2500]));
  c.push(heading2("TIME COMPLEXITY"));
  c.push(para([run("T(n) = O(φⁿ) ≈ O(1.618ⁿ), bounded above by O(2ⁿ)", { bold: true })]));
  c.push(...recurrenceComplexityText("the function"));
  c.push(spacer());
  c.push(table(["OPERATION", "COMPLEXITY"], [
    ["`(setq A 3 B 4 C 7 D 3 X 1 Y 3)`", "O(1)"],
    ["`(usec)` / `(- (usec) Start)`", "O(1)"],
    ["`(<= n 2)`", "O(1)"],
    ["`(+ (* A n n) (* B n) C)`", "O(1)"],
    ["`(f (- n 1))`", "T(n − 1)"],
    ["`(f (- n 2))`", "T(n − 2)"],
    ["`(+ (* D ...) X (* Y ...))`", "O(1)"],
    ["`(prinl \"f(\" n \") = \" (f n))`", "O(φⁿ)"],
    ["`(for n (0 1 2 4 7 9) ...)`", "O(φⁿ) for the largest n"],
    ["Total", "O(φⁿ) ⊆ O(2ⁿ) time, O(n) space"],
  ], [6026, 3000]));
  c.push(heading2("CODE"));
  c.push(...monoBlock(read("group138.l")));
  c.push(para([run("Command: ", { bold: true }), ...richText("`pil group138.l`  (press Ctrl-D to return to the shell)")], { spacing: { before: 120 } }));
  c.push(...outputSection("2_picolisp", "Figure 2: Output of the PicoLisp program (group138.l)", RECURRENCE_OUTPUT));

  // ---- Problem 3
  c.push(heading1("3. Recurrence Relation (SWI-Prolog)"));
  c.push(...recurrenceQuestion("SWI-PROLOG", "f(N, Result)"));
  c.push(heading2("ALGORITHM"));
  c.push(...numberedList([
    "Start.",
    "Store the coefficients from Problem 1 as facts: `coeff(a, 3)`, `coeff(b, 4)`, `coeff(c, 7)`, `coeff(d, 3)`, `coeff(x, 1)`, `coeff(y, 3)`.",
    "Base clause: `f(N, Result)` succeeds when 0 ≤ N ≤ 2; look up A, B and C and compute `Result is A*N*N + B*N + C`.",
    "Recursive clause: when N > 2, compute `N1 is N - 1` and `N2 is N - 2`.",
    "Recursively solve the sub-goals `f(N1, R1)` and `f(N2, R2)`.",
    "Look up D, X and Y and compute `Result is D*R1 + X + Y*R2`.",
    "Define `print_all/1`, which walks the list of inputs recursively: for the head N it solves `f(N, R)` and prints `f(N) = R` with `format/2`, then recurses on the tail; the empty list `[]` ends the recursion.",
    "In `main`, record the start time with `get_time/1`, call `print_all([0, 1, 2, 4, 7, 9])`, record the end time and print the elapsed time in microseconds.",
    "The directive `:- initialization(main, main).` makes the compiled executable run `main` and then exit.",
    "Stop.",
  ]));
  c.push(heading2("TIME COMPLEXITY"));
  c.push(para([run("T(n) = O(φⁿ) ≈ O(1.618ⁿ), bounded above by O(2ⁿ)", { bold: true })]));
  c.push(...recurrenceComplexityText("the second clause"));
  c.push(spacer());
  c.push(table(["OPERATION", "COMPLEXITY"], [
    ["`coeff/2` look-ups", "O(1)"],
    ["`N >= 0, N =< 2`", "O(1)"],
    ["`Result is A*N*N + B*N + C`", "O(1)"],
    ["`N1 is N - 1, N2 is N - 2`", "O(1)"],
    ["`f(N1, R1)`", "T(n − 1)"],
    ["`f(N2, R2)`", "T(n − 2)"],
    ["`Result is D*R1 + X + Y*R2`", "O(1)"],
    ["`get_time/1`, `format/2`", "O(1)"],
    ["`print_all([0, 1, 2, 4, 7, 9])`", "O(φⁿ) for the largest n"],
    ["Total", "O(φⁿ) ⊆ O(2ⁿ) time, O(n) space"],
  ], [6026, 3000]));
  c.push(heading2("CODE"));
  c.push(...monoBlock(read("group138prolog.pro")));
  c.push(para([run("Commands: ", { bold: true }), ...richText("`swipl -o group138prolog -c group138prolog.pro`  then  `./group138prolog`")], { spacing: { before: 120 } }));
  c.push(...outputSection("3_prolog", "Figure 3: Output of the Prolog executable (group138prolog)", RECURRENCE_OUTPUT));

  // ---- Problem 4
  c.push(heading1("4. Topological Sort with Kahn's Algorithm (Python)"));
  c.push(para([run("Topological Sort on a directed acyclic graph, with minimum 10 nodes and minimum 17 edges for any real-time problem (example Software Engineering Curriculum having courses and their prerequisites). Deploy Kahn's Algorithm (BFS-based). Implementation using PYTHON (input data should be read from a file (input redirection < at command prompt) and the output should be stored in a file (output redirection > at command prompt)).", { bold: true })]));
  c.push(para("The graph is the Software Engineering Curriculum: 10 courses (nodes) and 17 prerequisite edges, where an edge U → V means U must be taken before V."));
  c.push(heading2("ALGORITHM"));
  c.push(...numberedList([
    "Start.",
    "Read all non-empty lines from standard input (redirected from `input.txt`).",
    "Read the number of nodes N, then N lines, each with a course's short name and its full name.",
    "Read the number of edges M, then M lines `U V`, meaning U is a prerequisite of V.",
    "Build an adjacency list `adj[u]` (the courses that need u) and an in-degree table `in_degree[v]` (the number of prerequisites of v).",
    "Insert every node with in-degree 0 into a FIFO queue (`collections.deque`).",
    ["While the queue is not empty:", [
      "remove the front node u (`popleft`) and append it to `order`;",
      "for each neighbour v of u, decrease `in_degree[v]` by 1;",
      "if `in_degree[v]` becomes 0, insert v into the queue.",
    ]],
    "If `order` contains all N nodes, it is a valid topological order. Otherwise the graph has a cycle and no order exists, which the program reports.",
    "Print the courses, the edges and the final topological order to standard output (redirected to `output.txt`), and the execution time of the sort to standard error (shown in the terminal).",
    "Stop.",
  ]));
  c.push(heading2("TIME COMPLEXITY"));
  c.push(para([run("T(V, E) = O(V + E)", { bold: true })]));
  c.push(para("where V is the number of vertices (courses) and E the number of directed edges (prerequisites). Here V = 10 and E = 17."));
  c.push(...numberedList([
    "Reading the input: V node lines and E edge lines, so O(V + E).",
    "Creating the adjacency and in-degree dictionaries takes O(V); adding each edge and incrementing the in-degree is O(1) per edge, so O(E).",
    "Finding the in-degree-0 nodes for the initial queue is one pass over the V nodes, O(V).",
    "In the main loop every vertex is pushed and popped exactly once (`deque.append` and `popleft` are O(1)), giving O(V). When a vertex is popped its adjacency list is scanned, so every edge is examined exactly once, giving O(E). The loop is therefore O(V + E), not O(V × E).",
    "The cycle check `len(order) != len(nodes)` is O(1), and printing the courses, edges and order is O(V + E).",
    "Adding everything up gives O(V + E) time. The adjacency list, in-degree table, queue and result also use O(V + E) space.",
  ]));
  c.push(spacer());
  c.push(table(["OPERATION", "COMPLEXITY"], [
    ["Reading the input (V + E lines)", "O(V + E)"],
    ["Creating `adj` and `in_degree` dictionaries", "O(V)"],
    ["`adj[u].append(v)` and `in_degree[v] += 1`", "O(1) per edge, O(E) total"],
    ["Queueing all in-degree-0 nodes", "O(V)"],
    ["`popleft` / `append` (each vertex once)", "O(V)"],
    ["Scanning adjacency lists, decrementing in-degree", "O(E)"],
    ["Cycle check `len(order) != len(nodes)`", "O(1)"],
    ["Printing courses, edges and order", "O(V + E)"],
    ["Total", "O(V + E)"],
  ], [6026, 3000]));
  c.push(heading2("INPUT FILE (input.txt)"));
  c.push(...monoBlock(read("input.txt")));
  c.push(heading2("CODE"));
  c.push(...monoBlock(read("group138.py")));
  c.push(para([run("Commands: ", { bold: true }), ...richText("`python3 group138.py < input.txt > output.txt`  then  `cat output.txt`")], { spacing: { before: 120 } }));
  c.push(...outputSection("4_python", "Figure 4: Output of the Python program (group138.py)",
    "Final Linear Topological Order String:\nProg --> Math --> DB --> DSA --> Calc --> Web --> Arch --> OS --> Net --> Cap"));
  c.push(para([run("Note on the order: ", { bold: true }), run("A DAG usually has many valid topological orders; the assignment shows \"one possible valid\" order. Ours comes from a FIFO queue processing the nodes in input order, so it differs from the one in the assignment, but all 17 edges U → V have U before V. With a cyclic input (A → B → C → A) the program prints that no topological order exists.")], { spacing: { before: 120 } }));

  // ---- Summary
  c.push(heading1("Summary"));
  c.push(table(["PROBLEM", "LANGUAGE", "ALGORITHM", "TIME", "SPACE"], [
    ["1. Coefficients", "C++", "Sum of ASCII values, then modulo", "O(L)", "O(1)"],
    ["2. Recurrence", "PicoLisp", "Direct recursion", "O(φⁿ)", "O(n)"],
    ["3. Recurrence", "SWI-Prolog", "Direct recursion (two clauses)", "O(φⁿ)", "O(n)"],
    ["4. Topological sort", "Python", "Kahn's algorithm (BFS)", "O(V + E)", "O(V + E)"],
  ], [2000, 1750, 2876, 1200, 1200]));
  c.push(spacer());
  c.push(para("Results: sum of ASCII values = 1550, giving A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3; f(0), f(1), f(2), f(4), f(7), f(9) = 7, 14, 27, 454, 24910, 358036; topological order Prog → Math → DB → DSA → Calc → Web → Arch → OS → Net → Cap."));
  return c;
}

// ---------------------------------------------------------------- document
const children = buildChildren(); // fills numberingConfigs
const doc = new Document({
  creator: `Group ${GROUP}`,
  title: `POPL Assignment - Group ${GROUP}`,
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 30, bold: true, color: "1F3864" },
        paragraph: { spacing: { before: 0, after: 200 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 26, bold: true, color: "1F3864" },
        paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: numberingConfigs },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        new TextRun({ text: `POPL Assignment - Group ${GROUP}    |    Page `, font: FONT, size: 18, color: "808080" }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "808080" }),
      ] })] }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT_FILE, buf);
  const missing = ["1_cpp", "2_picolisp", "3_prolog", "4_python"].filter((b) => !findScreenshot(b));
  console.log(`Wrote ${path.relative(ROOT, OUT_FILE)}`);
  console.log(missing.length ? `Screenshots still missing: ${missing.join(", ")}` : "All 4 screenshots included.");
});
