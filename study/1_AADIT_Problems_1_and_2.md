# Aadit's Study Guide: Problems 1 and 2

**You explain:** Problem 1 (C++) and Problem 2 (PicoLisp).
**Fardeen explains:** Problem 3 (Prolog) and Problem 4 (Python).

The viva is **individual**, so you can still be asked theory on
all three languages (PicoLisp, Prolog, Python). After this file,
read `../VIVA_PREP.md` for the theory, and skim Fardeen's file
so you know the outline of his two problems.

**Reading order:**
1. Part A: the whole project in 1 minute
2. Part B: Problem 1 (C++) line by line
3. Part C: Problem 2 (PicoLisp) line by line
4. Part D: what to say in the demo (scripts)
5. Part E: questions they may ask you, with answers
6. Part F: self-test

---

## Part A: the whole project in 1 minute

POPL wants us to solve small problems in **four languages with
four different styles**, so we see how each one thinks:

| # | Language | Style |
|---|---|---|
| 1 | C++ | Imperative, compiled |
| 2 | PicoLisp | Functional (Lisp) |
| 3 | SWI-Prolog | Logic / declarative |
| 4 | Python | Multi-paradigm scripting |

The problems are **chained**:

- **Problem 1** turns our two ID numbers into six numbers
  (A, B, C, D, X, Y).
- **Problems 2 and 3** use those six numbers in a formula
  (a *recurrence relation*), once in PicoLisp and once in Prolog.
  Both must print the same answers.
- **Problem 4** is separate: it orders university courses so that
  every course comes after its prerequisites (a *topological sort*,
  using *Kahn's algorithm*).

We are a 2-person group, so we do Problems 1–4.
(Problem 5 is only for groups of 3.)

**Group 138.** The files are named after the group:

| File | What it is |
|---|---|
| `group138.cpp` | Problem 1 source |
| `group138` | Problem 1 executable |
| `group138.l` | Problem 2 (PicoLisp) |
| `group138prolog.pro` | Problem 3 source |
| `group138prolog` | Problem 3 executable |
| `group138.py` | Problem 4 |
| `input.txt` | Problem 4's input |

**The four names you tell the faculty at the demo:**
1. C++ executable: **group138**
2. PicoLisp file: **group138.l**
3. Prolog executable: **group138prolog**
4. Python file: **group138.py**

---

## Part B: Problem 1 (C++)

### B1. What the question asks

> Write a C++ program to compute the coefficients a, b, c, d, x, y:
> A = (sum of ASCII values of all characters in the ID numbers
> of all group members) % 4 + 1, and likewise
> B = % 7 + 1, C = % 8 + 1, D = % 9 + 1, X = % 10 + 1,
> Y = % 6 + 1.

In plain words: write both IDs out, turn **every character** into
its ASCII number, add them all up, then take that total
modulo 4, 7, 8, 9, 10 and 6, adding 1 each time.

### B2. ASCII in one paragraph

Computers store characters as numbers. **ASCII** is the
standard table that maps them:
- `'0'`–`'9'` are **48–57**, so `'0'` = 48, `'2'` = 50, `'8'` = 56.
  The digit *character* '2' is 50, **not** 2!
- `'A'` = 65, `'P'` = 80, `'S'` = 83, `'U'` = 85.

### B3. The hand calculation (memorise the shape of it)

Aadit's ID **2024A7PS0248U**:

| char | 2 | 0 | 2 | 4 | A | 7 | P |
|---|---|---|---|---|---|---|---|
| ASCII | 50 | 48 | 50 | 52 | 65 | 55 | 80 |

| char | S | 0 | 2 | 4 | 8 | U |
|---|---|---|---|---|---|---|
| ASCII | 83 | 48 | 50 | 52 | 56 | 85 |

Total = **774**

Fardeen's ID **2024A7PS0286U** shares its first 10 characters
(`2024A7PS02`) with Aadit's, so it differs only in `86` vs `48`:
- Aadit's `4` (52) and `8` (56) = 108
- Fardeen's `8` (56) and `6` (54) = 110
- So Fardeen's total = 774 − 108 + 110 = **776**

**Sum = 774 + 776 = 1550**

| Coefficient | Calculation | Value |
|---|---|---|
| A | 1550 % 4 = 2, + 1 | **3** |
| B | 1550 % 7 = 3, + 1 | **4** |
| C | 1550 % 8 = 6, + 1 | **7** |
| D | 1550 % 9 = 2, + 1 | **3** |
| X | 1550 % 10 = 0, + 1 | **1** |
| Y | 1550 % 6 = 2, + 1 | **3** |

How to check a remainder: 7 × 221 = 1547, so 1550 % 7 = 3.
8 × 193 = 1544, so remainder 6. 9 × 172 = 1548, so remainder 2.
6 × 258 = 1548, so remainder 2.

**Memory trick: "3-4-7-3-1-3"** (A B C D X Y).

### B4. The code, line by line

```cpp
#include <iostream>
#include <string>
#include <chrono>
using namespace std;
```
- `#include` pulls in library headers *before* compiling (the
  **preprocessor** does this).
- `<iostream>` gives `cout` (printing). `<string>` gives `string`.
  `<chrono>` gives the clock used for timing.
- `using namespace std;` lets us write `cout` instead of
  `std::cout`.

```cpp
int main() {
    auto start = chrono::steady_clock::now();
```
- `main` is where every C++ program starts. It returns an `int`
  (0 = success).
- We start a stopwatch. `steady_clock` is a **monotonic** clock:
  it never jumps backwards (unlike wall-clock time, which can be
  adjusted), so it is the right choice for measuring durations.
- `auto` = "compiler, work out the type for me" (type inference;
  the real type is a long `time_point<...>`).

```cpp
    string ids[] = {"2024A7PS0248U",
                    "2024A7PS0286U"};
    int count = 2;
```
- An **array of 2 strings**: our IDs. `count` is how many there are.

```cpp
    int sum = 0;
    for (int i = 0; i < count; i++) {
        for (char ch : ids[i]) {
            sum += (int) ch;
        }
    }
```
- **Nested loop.** The outer loop goes over each ID (i = 0, 1).
- The inner loop is a **range-based for** (C++11): "for each
  character `ch` in this string".
- `(int) ch` is a **type cast**: it reads the char as its integer
  ASCII code. (A char already *is* a small integer in C++; the cast
  just makes that explicit.)
- `sum += x` means `sum = sum + x`.
- After the loops, `sum` = 1550.

```cpp
    int A = sum % 4 + 1;
    int B = sum % 7 + 1;
    int C = sum % 8 + 1;
    int D = sum % 9 + 1;
    int X = sum % 10 + 1;
    int Y = sum % 6 + 1;
```
- `%` is the **modulo** (remainder) operator.
- `%` binds tighter than `+`, so this is `(sum % 4) + 1`.
- The `+ 1` makes the range 1..k instead of 0..k−1, so **no
  coefficient can be 0**.

```cpp
    auto end = chrono::steady_clock::now();
    auto micros = chrono::duration_cast
        <chrono::microseconds>(end - start).count();
```
- Stop the stopwatch. `end - start` is a *duration*;
  `duration_cast<microseconds>` converts it to µs, and `.count()`
  gives the plain number.
- We time **only the computation**, not the printing, because
  printing is slow and would swamp it.

```cpp
    for (int i = 0; i < count; i++) {
        cout << "ID " << i + 1 << ": "
             << ids[i] << endl;
    }
    cout << "Sum of ASCII values = " << sum << endl;
    cout << "A = " << A << endl;
    ... (B, C, D, X, Y the same way)
    cout << "Execution time: " << micros
         << " microseconds" << endl;
    return 0;
}
```
- `cout <<` sends values to **standard output** (the screen, or a
  file if redirected). `<<` is the *stream insertion operator*.
- `endl` prints a newline **and flushes** the buffer.
- `return 0;` tells the OS the program succeeded.

### B5. How it runs

```
g++ -o group138 group138.cpp
./group138 > coefficients
cat coefficients
```
1. **`g++ -o group138 group138.cpp`** compiles. `-o group138` names
   the output executable `group138` (otherwise it would be `a.out`).
   The stages are: **preprocess** (#include) → **compile** to
   assembly → **assemble** to machine code → **link** with the
   C++ library → executable.
2. **`./group138 > coefficients`** runs it. `./` means "in this
   folder" (the current directory is not on the PATH). `>`
   **redirects stdout** into a file named `coefficients`, so
   nothing shows on the screen.
3. **`cat coefficients`** prints the file.

**Output (on the server, 10 Dec):**
```
ID 1: 2024A7PS0248U
ID 2: 2024A7PS0286U
Sum of ASCII values = 1550
A = 3
B = 4
C = 7
D = 3
X = 1
Y = 3
Execution time: 2 microseconds
```
(The time varies slightly per run, e.g. 1–5 µs. The numbers above it never change.)

### B6. Complexity

- **Time: O(L)**, where L = the total number of characters in all
  the IDs (2 × 13 = 26). Each character is visited once, and the
  six `%` operations are O(1).
- Since the IDs have a fixed length, it is **effectively O(1)**.
- **Space: O(1)** extra: a few `int`s (the IDs themselves are input).

### B7. C++ facts that could come up while you explain

- **Compiled** language: source → machine code *before* running.
  That's why it's the fastest (2 µs).
- **Statically typed**: every variable's type is fixed and checked
  at **compile time** (`int sum`, `string ids[]`).
- **Static (lexical) scope**: `sum` is visible inside the loops
  because they are written inside `main`.
- `int` is a fixed size (usually 32 bits), so it *can* overflow,
  unlike Lisp, Prolog and Python integers. 1550 is far from the
  limit (~2.1 billion).
- `string` is a C++ **class** (an object with methods such as
  `.length()`). Arrays like `ids[]` have a fixed size.
- **Improvement idea:** compute `count` automatically as
  `sizeof(ids) / sizeof(ids[0])`, or use a `vector<string>`, so
  adding a third member only means adding one more ID.

---

## Part C: Problem 2 (PicoLisp)

### C1. What the question asks

> Write a PICOLISP program (recursive function: (de f (n) ...))
> to implement the recurrence relation:
> f(n) = A·n² + B·n + C, for n = 0, 1, 2
> f(n) = D·f(n−1) + X + Y·f(n−2), for n > 2
> Test inputs: n = 0, 1, 2, 4, 7, 9.

With our coefficients (A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3):

```
f(n) = 3n² + 4n + 7                 if n <= 2
f(n) = 3·f(n−1) + 1 + 3·f(n−2)      if n > 2
```

**Base case** (n ≤ 2): a plain quadratic, with no recursion.
**Recursive case** (n > 2): f calls *itself* twice on smaller
numbers, like Fibonacci.

### C2. The hand calculation (the full table)

| n | Calculation | f(n) |
|---|---|---|
| 0 | 3·0 + 4·0 + 7 | **7** |
| 1 | 3·1 + 4·1 + 7 | **14** |
| 2 | 3·4 + 4·2 + 7 = 12 + 8 + 7 | **27** |
| 3 | 3·27 + 1 + 3·14 = 81 + 1 + 42 | 124 |
| 4 | 3·124 + 1 + 3·27 = 372 + 1 + 81 | **454** |
| 5 | 3·454 + 1 + 3·124 | 1735 |
| 6 | 3·1735 + 1 + 3·454 | 6568 |
| 7 | 3·6568 + 1 + 3·1735 | **24910** |
| 8 | 3·24910 + 1 + 3·6568 | 94435 |
| 9 | 3·94435 + 1 + 3·24910 | **358036** |

**Outputs for 0, 1, 2, 4, 7, 9: 7, 14, 27, 454, 24910, 358036.**
If asked to "work one out", do **f(3) = 124** or **f(4) = 454**:
they are short.

### C3. PicoLisp basics you need to read the code

- **Everything is a list in parentheses**, written in **prefix
  notation**: the operator comes first.
  - `(+ 1 2)` → 3
  - `(* A n n)` → A × n × n (`*` takes any number of arguments)
  - `(- n 1)` → n − 1
  - `(<= n 2)` → `T` (true) or `NIL` (false)
- **Evaluation rule:** a number evaluates to itself; a symbol to
  its value; a list is a **function call** (the first element is the
  function, the rest are the arguments, which are evaluated first).
- `NIL` = false **and** the empty list. `T` = true.
- Only **3 data types**: numbers, symbols, lists (built from
  cells, each a CAR and a CDR).
- `#` starts a comment.
- Strings like `"f("` are *transient symbols*.

### C4. The code, line by line

```lisp
(setq A 3  B 4  C 7  D 3  X 1  Y 3)
```
- `setq` = **set quoted**: assigns values to symbols. One `setq`
  can take many pairs: A becomes 3, B becomes 4, and so on.
- These are **global** symbols: the coefficients from Problem 1.

```lisp
(de f (n)
   (if (<= n 2)
      (+ (* A n n) (* B n) C)
      (+ (* D (f (- n 1)))
         X
         (* Y (f (- n 2))) ) ) )
```
- `(de f (n) ...)` **defines** a function named `f` with one
  parameter `n`. (`de` = *define*.) After this, the *value* of the
  symbol `f` is the list `((n) (if ...))`: **code is data**.
- `(if COND THEN ELSE)`:
  - COND = `(<= n 2)`, "is n at most 2?"
  - THEN (base case) = `(+ (* A n n) (* B n) C)`
    = A·n·n + B·n + C
  - ELSE (recursive case) =
    `(+ (* D (f (- n 1))) X (* Y (f (- n 2))))`
    = D·f(n−1) + X + Y·f(n−2)
- **Read the nesting from the inside out:** `(- n 1)` makes n−1,
  `(f ...)` calls f on it, and `(* D ...)` multiplies by D.
- There is no `return`: a Lisp function returns the value of
  its **last expression** (here, whatever `if` produced).
- How does `f` see `A`, `B`, `D`... without being passed them?
  They are **global symbols**, and PicoLisp looks a symbol's value
  up **at run time** (dynamic binding).

```lisp
(let Start (usec)
   (for n (0 1 2 4 7 9)
      (prinl "f(" n ") = " (f n)) )
   (prinl "Execution time: "
          (- (usec) Start) " microseconds") )
```
- `(let Start (usec) BODY)` makes a **local variable** `Start` that
  exists only inside BODY. `(usec)` returns microseconds since the
  interpreter started, so it is our stopwatch's start time.
- `(for n (0 1 2 4 7 9) ...)` loops: `n` takes each value of the
  list in turn. Why isn't `(0 1 2 4 7 9)` treated as a function
  call? It's a PicoLisp rule: **a list whose first element is a
  number evaluates to itself**, so no quote `'` is needed.
- `(prinl a b c ...)` **prints** all its arguments with no spaces
  between them, then a newline. So `"f("`, n, `") = "` and `(f n)`
  produce the line `f(4) = 454`.
- At the end: `(- (usec) Start)` = now − start = elapsed µs.

### C5. Walking through `(f 4)`: how evaluation goes

```
(f 4)        4 <= 2? NIL → recursive case
 = 3*(f 3) + 1 + 3*(f 2)
   (f 3)     3 <= 2? NIL → recursive
    = 3*(f 2) + 1 + 3*(f 1)
       (f 2) → base: 12+8+7 = 27
       (f 1) → base:  3+4+7 = 14
    = 81 + 1 + 42 = 124
   (f 2) → base: 27        ← computed AGAIN
 = 3*124 + 1 + 3*27 = 454
```

**Call tree for f(4):** 5 calls in total.
```
            f4
          /    \
        f3      f2
       /  \
     f2    f1
```
Notice `f2` appears **twice**: plain recursion recomputes the same
values over and over. That is why it is exponential (C6).

**Dynamic (shallow) binding in action:** when `f(4)` calls `f(3)`,
PicoLisp **saves** the old value of `n` (4), sets `n` to 3, runs the
body, then **restores** `n` = 4 on return. That is why
`(f (- n 2))` still sees n = 4 afterwards. Every call has its own
`n` value, even though there is only one symbol `n`.

### C6. Complexity

**Number of calls:** C(n) = 1 + C(n−1) + C(n−2), with C(0) = C(1) = C(2) = 1.

| n | 0 | 1 | 2 | 4 | 7 | 9 |
|---|---|---|---|---|---|---|
| calls | 1 | 1 | 1 | 5 | 25 | 67 |

The whole test run makes 1+1+1+5+25+67 = **100 calls**.

- **Time: O(φⁿ) ≈ O(1.618ⁿ), exponential.** It is the same shape as
  naive Fibonacci (φ = golden ratio = (1+√5)/2). It is also correct
  to say **"bounded by O(2ⁿ)"**, because each call branches into
  at most 2.
- **Space: O(n).** The recursion depth is at most about n, because
  only one chain of calls is "open" on the stack at a time. Each
  open call is one **activation record** (stack frame).
- **Not tail recursive:** after both recursive calls return, we
  still multiply and add. So every frame must be kept.
- **How to make it O(n):** **memoisation** (cache each f(k) the
  first time it is computed) or a **bottom-up loop** that keeps only
  the last two values. The question asked for the recursive
  definition, so we kept it.
- **No overflow:** f grows about 3.8× per step, but PicoLisp has
  **arbitrary-precision integers (bignums)**, so large n gives
  correct (just slow) answers.

### C7. How it runs

```
pil group138.l
```
- `pil` starts the PicoLisp **interpreter**, which **loads and
  evaluates** the file top to bottom: `setq` sets the
  coefficients, `de` defines f, then the `let` block runs and
  prints the results.
- Afterwards you are left at PicoLisp's `:` prompt (the **REPL**,
  Read–Eval–Print Loop). Press **Ctrl-D** (or type `(bye)`) to exit.
- `pil group138.l -bye` exits automatically (this is what the
  screenshot shows).
- **There is no compile step:** PicoLisp is a **pure interpreter**
  by design. That's why the faculty is given a `.l` file, while C++
  and Prolog get an *executable*.

At the `:` prompt you can also show it live:
```
: (f 3)
-> 124
: (f 9)
-> 358036
```

**Output (on the server):**
```
f(0) = 7
f(1) = 14
f(2) = 27
f(4) = 454
f(7) = 24910
f(9) = 358036
Execution time: 8 microseconds
```

### C8. PicoLisp vs Prolog (Problems 2 and 3 solve the same thing)

| | PicoLisp (ours) | Prolog (Fardeen's) |
|---|---|---|
| Unit | function `f` returns a value | relation `f(N, Result)` |
| Branching | `if` | two clauses with guards |
| Arithmetic | `(+ ...)` evaluated directly | needs `is` |
| Coefficients | global symbols (`setq`) | facts `coeff(a, 3).` |
| Run | interpreted `.l` file | compiled executable |
| Time | 8 µs | 124 µs |

Both make exactly the same 100 calls and print the same numbers.

---

## Part D: what to say in the demo (scripts)

The faculty runs the code; you talk while the output appears.
Aim for 30–45 seconds per problem.

**Problem 1 script:**
> "Problem 1 is in C++. We store both our IDs in an array of
> strings and use a nested loop: the outer loop goes over the IDs,
> the inner one over every character, and we add each character's
> ASCII value. The sum is 1550. Then each coefficient is the sum
> mod some number, plus one: A is mod 4 plus 1, which is 3, and so
> on, giving A 3, B 4, C 7, D 3, X 1, Y 3. We time it with
> `steady_clock`. It's O(L) in the number of characters, so
> effectively constant. We compile with g++, redirect the output
> into a file called `coefficients`, and cat it."

**Problem 2 script:**
> "Problem 2 is in PicoLisp. We set the six coefficients from
> Problem 1 with `setq`, then define the recursive function f with
> `de`. If n is at most 2, it returns the quadratic 3n² + 4n + 7;
> otherwise it returns 3·f(n−1) + 1 + 3·f(n−2), calling itself
> twice. Everything is in prefix notation. A `for` loop runs it on
> 0, 1, 2, 4, 7 and 9, giving 7, 14, 27, 454, 24910 and 358036.
> It's exponential time, O(φⁿ), because like Fibonacci it
> recomputes the same values. f(9) alone makes 67 calls. The space
> is O(n) for the recursion depth. Memoisation would make it linear."

---

## Part E: questions they may ask you (with answers)

**On Problem 1**
- **Why `+ 1`?** So no coefficient is 0; each lies in 1..k.
- **What's `(int) ch`?** A cast: it gives the character's ASCII code.
- **Why `steady_clock` and not `system_clock`?** steady is
  monotonic (never adjusted), so it is right for measuring durations.
- **Why only 2 µs?** It's 26 additions and 6 mods in compiled
  machine code. We time only the computation, not the printing.
- **What does `>` do?** It redirects standard output into a file.
- **What does `-o` do?** It names the output executable.
- **What's `endl` vs `"\n"`?** Both end the line; `endl` also flushes.
- **Is C++ compiled or interpreted?** Compiled to native machine code.
- **For 3 members?** Add the third ID to the array and set count = 3.

**On Problem 2**
- **What does `de` do?** It defines a function: `(de name (params) body)`.
- **What does `setq` do?** It assigns values to symbols.
- **Why `(+ (* A n n) (* B n) C)` and not `A*n*n + ...`?**
  Lisp uses prefix notation: every operation is a list with the
  operator first, so there are no precedence rules.
- **What's the base case? Why is it needed?** n ≤ 2. Without it,
  the recursion would never stop.
- **Why exponential?** There are two recursive calls per call, and
  the same subproblems are recomputed (f(2) twice inside f(4)).
- **Space?** O(n): the maximum recursion depth (stack frames).
- **Is it tail recursive?** No. Work (multiply, add) remains after
  the calls return.
- **How would you speed it up?** Memoise, or loop bottom-up: O(n).
- **What does `prinl` do?** It prints the arguments, then a newline.
- **What's `let`?** A local variable binding, here `Start` for timing.
- **What's `(usec)`?** Microseconds since the interpreter started.
- **Is PicoLisp compiled?** No, it is a pure interpreter (no compiler).
- **What happens if n is huge, like 100?** The answer is still
  correct (bignums), but it takes a very long time (about 1.6¹⁰⁰ calls).
- **What scope does PicoLisp use?** Dynamic (shallow) binding.
- **What is CAR/CDR?** The first element / the rest of a list.
  `(car (1 2 3))` → 1, `(cdr (1 2 3))` → (2 3).
- **Draw `(1 2 3)` in box notation:**
  `[1|•]→[2|•]→[3|/]` (the last CDR is NIL).
- **What's `'` (quote)?** It stops evaluation: `'(1 2 3)` is data,
  not a call.
- **Same thing with `cond`?**
  ```lisp
  (de f (n)
     (cond
        ((<= n 2) (+ (* A n n) (* B n) C))
        (T (+ (* D (f (- n 1))) X
              (* Y (f (- n 2))))) ) )
  ```
- **Memoised version (if they push):** PicoLisp has a built-in
  `cache`, but a simple manual way is to store results in a list.
  Saying "memoisation: store each f(k) after computing it" is enough.

---

## Part F: self-test (cover the answers)

1. ASCII of '0'? → 48
2. ASCII of 'A'? → 65
3. Your ID's sum? Fardeen's? Total? → 774, 776, 1550
4. A B C D X Y? → 3 4 7 3 1 3
5. 1550 % 7? → 3
6. Problem 1 complexity? → O(L), effectively O(1)
7. f(0), f(1), f(2)? → 7, 14, 27
8. f(3)? f(4)? → 124, 454
9. f(7), f(9)? → 24910, 358036
10. Calls for f(9)? Total for the test run? → 67, 100
11. Problem 2 time and space? → O(φⁿ) ≈ O(1.618ⁿ), O(n)
12. Define a function in PicoLisp? → `(de f (n) ...)`
13. Exit pil? → Ctrl-D or `(bye)`
14. PicoLisp's 3 data types? → numbers, symbols, lists
15. Compile C++? → `g++ -o group138 group138.cpp`

**Next:** read `../VIVA_PREP.md` §0–§3 and §5b (the language theory),
then quiz each other with its §6.
