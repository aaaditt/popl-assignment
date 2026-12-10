# START HERE: Our POPL Assignment, Explained

*Written 9 Dec 2026. The demo week is 7–11 Dec 2026, so it is happening **now**.*

---

## 1. What is this?

**POPL = Principles of Programming Languages.** This is the course assignment, worth **30 marks (15% of
the course)**. The official brief is `popl_assignment2026.pdf` in this folder.

The idea: solve small problems in **four very different languages** so you see four programming styles:

| Language | Style ("paradigm") |
|---|---|
| C++ | Imperative / object-oriented: step-by-step instructions, compiled |
| PicoLisp | Functional (Lisp family): everything is a list, functions call functions |
| SWI-Prolog | Logic programming: you state facts and rules, and Prolog searches for answers |
| Python | Multi-paradigm scripting |

**Team (group of 2, so we solve Problems 1–4; Problem 5 is only for groups of 3):**

| Member | ID |
|---|---|
| Aadit | 2024A7PS0248U |
| Fardeen | 2024A7PS0286U |

---

## 2. The four problems in plain English

### Problem 1: C++ (`group138.cpp`)
Take both our ID numbers, add up the ASCII code of every character, and use that sum to compute
six numbers:

```
sum = 1550   (774 from Aadit's ID + 776 from Fardeen's)
A = 1550 % 4 + 1 = 3      B = 1550 % 7 + 1 = 4     C = 1550 % 8 + 1 = 7
D = 1550 % 9 + 1 = 3      X = 1550 % 10 + 1 = 1    Y = 1550 % 6 + 1 = 3
```
These six numbers are **personal to our group**. They feed into Problems 2 and 3.

### Problems 2 and 3: the same recurrence, in PicoLisp and in Prolog
```
f(n) = 3n² + 4n + 7               for n = 0, 1, 2
f(n) = 3·f(n-1) + 1 + 3·f(n-2)    for n > 2
```
Test inputs n = 0, 1, 2, 4, 7, 9 → **outputs 7, 14, 27, 454, 24910, 358036**
(these fill the blank "Outputs: ____" in the PDF).

- **Problem 2** writes it as a PicoLisp function `(de f (n) ...)` (`group138.l`).
- **Problem 3** writes it as Prolog rules `f(N, Result)` (`group138prolog.pro`).

### Problem 4: Python (`group138.py` + `input.txt`)
**Topological sort.** We have 10 university courses and 17 "X must come before Y" prerequisite rules.
The program finds an order to take all the courses so that no rule is broken. It uses
**Kahn's algorithm**:
1. Count each course's prerequisites (its "in-degree").
2. Put every course with 0 prerequisites in a queue.
3. Take a course from the queue and add it to the answer. Every course that depended on it now has
   one fewer prerequisite; any that reach 0 join the queue.
4. Repeat. If some courses never reach 0, there is a cycle and no valid order exists.

Our answer: `Prog → Math → DB → DSA → Calc → Web → Arch → OS → Net → Cap`

It differs from the order in the PDF, **and that is fine.** The PDF says its order is "*one possible*
valid ordering"; a graph can have many valid orders. (Good viva point.)

The input is read with `<` and the output is written with `>`, as the PDF requires:
`python3 group138.py < input.txt > output.txt`

---

## 3. What has already been done ✅

All of it is in this repo (`aaaditt/popl-assignment` on GitHub):

| File | What it is | Status |
|---|---|---|
| `group138.cpp` | Problem 1 | ✅ Written and tested |
| `group138.l` | Problem 2 | ✅ Written and tested |
| `group138prolog.pro` | Problem 3 | ✅ Written and tested |
| `group138.py` + `input.txt` | Problem 4 | ✅ Written and tested |
| `REPORT.md` | **The report**: algorithm, Big-O, code and results for each problem | ✅ Almost done (server timings missing) |
| `README.md` | How to run everything on the Linux server, plus fixes to errors in the PDF's commands | ✅ |

I double-checked today: the sum (1550), the coefficients, the recurrence outputs and the Python
output are all correct.

---

## 4. How we get marked (three parts)

Updated with the instructor's message of 10 Dec. **Full details are in [DEMO_DAY.md](DEMO_DAY.md).**

1. **DEMO (3 min).** The **faculty logs in to our account** on `172.16.22.64` and runs the programs
   themselves. We tell them four names **in person**: `group138` (C++ executable), `group138.l`
   (PicoLisp file), `group138prolog` (Prolog executable) and `group138.py` (Python source). So the files must
   already be **on the server and compiled** before the demo.
2. **VIVA (3 min, individual).** Straight after the demo, each of us separately gets theory questions on
   **PicoLisp, SWI-Prolog and Python**. See **[VIVA_PREP.md](VIVA_PREP.md)**.
3. **REPORT.** Marked separately, from the **LMS submission folder** (algorithm, code, complexity). It
   must be uploaded.

---

## 5. NEXT STEPS (do these in order) 🔴

### Step 1: Group number ✅ DONE
Our group number is **138**. All files are renamed (`group138.cpp`, `group138.l`, `group138prolog.pro`,
`group138.py`) and every 999 is replaced.

### Step 2: Find out when our demo slot is
Demo week ends Fri 11 Dec. Check LMS or ask the faculty.

### Step 3: Set up BOTH server accounts (follow [DEMO_DAY.md](DEMO_DAY.md))
Copy the 6 files to the server, then run **`sh setup_on_server.sh`** once. It compiles the executables,
runs all 4 programs and prints the four names card. Do this in **Aadit's and Fardeen's** accounts, because
the faculty may log in to either.

### Step 4: Finish the report and upload it to LMS
- Copy the server execution times into the "TO FILL" cells of `REPORT.md`.
- **Add our full names** next to the IDs.
- Export to **PDF** and upload it to the LMS submission folder (plus the program files if there's a slot).
  **Check the deadline on LMS.**

### Step 5: Prepare for the viva (both of us)
Go through **[VIVA_PREP.md](VIVA_PREP.md)** and quiz each other on its rapid-fire section. Each of us must
be able to explain **every** file.

---

## 6. Viva cheat sheet (short version; the full one is [VIVA_PREP.md](VIVA_PREP.md))

**C++**
- Compiled language: source → compiler (`g++`) → machine code → run. Statically typed.
- `g++ -c` compiles only (makes a `.o` object file, no linking). That is why the PDF's command doesn't work.
- `./prog` is needed because the shell doesn't search the current folder.
- `>` redirects stdout to a file. We timed the program with `std::chrono::steady_clock`.
- Problem 1 complexity: O(L), where L = total characters in the IDs.

**PicoLisp**
- A Lisp dialect, so a **functional** language. Code is written as lists in **prefix notation**:
  `(+ 1 2)`, not `1 + 2`.
- `(de f (n) ...)` defines a function, `(setq A 3)` sets a variable, `(if cond then else)`.
- It is interpreted (no compile step) and has arbitrary-precision (bignum) integers.
- `(usec)` gives the time in microseconds; `prinl` prints a line.

**SWI-Prolog**
- **Logic / declarative** programming: you write **facts** (`coeff(a, 3).`) and **rules**
  (`f(N,R) :- ...`), and Prolog answers *queries* by searching and backtracking.
- Prolog has no "return value", so the result is an extra argument: `f(N, Result)`.
- `is` evaluates arithmetic (`R is 3*N`); `=` only *unifies* (matches patterns) and does no arithmetic.
- **Unification**, **backtracking**, and the **two clauses** (the base case and the recursive case, each
  guarded by a condition on N).
- `:- initialization(main, main).` makes the compiled program run `main` automatically.

**Python**
- Interpreted, dynamically typed. We used `collections.deque` as an efficient FIFO queue.
- `sys.stdin` reads the `< input.txt` redirect. We print the time to **stderr**, so `output.txt` holds
  only the result.

**Complexity (likely questions)**
- **Recurrence (Problems 2 and 3): O(φⁿ) ≈ exponential**, because every call makes two more calls
  (like naive Fibonacci). Space O(n) for the recursion depth. It could be made O(n) with memoisation or
  a loop, but the assignment asks for the recursive definition.
- **Kahn's algorithm: O(V + E)**, because each course and each prerequisite edge is processed once.
- **Topological sort only works on a DAG** (directed *acyclic* graph). With a cycle, no order exists
  and our program detects that.
- The alternative algorithm is **DFS-based** topological sort: run a DFS and add each node *after*
  finishing all its descendants, then reverse that list.

---

## 7. Quick map of the folder

```
popl-assignment/
├── START_HERE.md            ← this file: what the project is
├── DEMO_DAY.md              ← what happens at the demo and how to prepare
├── VIVA_PREP.md             ← viva theory: PicoLisp, Prolog, Python, and our code
├── setup_on_server.sh       ← run once on 172.16.22.64: compiles and tests everything
├── popl_assignment2026.pdf  ← the official assignment brief
├── group138.cpp             Problem 1
├── group138.l               Problem 2
├── group138prolog.pro       Problem 3
├── group138.py              Problem 4
├── input.txt                Problem 4 input (the course graph)
├── REPORT.md                → becomes the PDF we upload to LMS
└── README.md                how to run on the server
```
