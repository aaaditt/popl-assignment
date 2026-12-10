# Fardeen's Study Guide: Problems 3 and 4

**Fardeen explains:** Problem 3 (SWI-Prolog) and Problem 4 (Python).
**Aadit explains:** Problem 1 (C++) and Problem 2 (PicoLisp).

The viva is **individual**, so either of you can be asked theory
on all three languages. Read `1_AADIT_Problems_1_and_2.md`
**Part A** for the project overview and the 4 file names, then
this file, then `../VIVA_PREP.md` for the theory.

---

## Part A: Problem 3 (SWI-Prolog)

### A1. What it asks

The **same recurrence** as Problem 2, but in Prolog:
```
f(n) = 3n² + 4n + 7                 if 0 <= n <= 2
f(n) = 3·f(n−1) + 1 + 3·f(n−2)      if n > 2
```
(A=3, B=4, C=7, D=3, X=1, Y=3 come from Problem 1: the ASCII sum of
our IDs is 1550, then 1550 % 4 + 1 = 3, and so on.)

**Outputs for n = 0, 1, 2, 4, 7, 9:**
**7, 14, 27, 454, 24910, 358036**, the same as PicoLisp.

| n | Calculation | f(n) |
|---|---|---|
| 0 | 0 + 0 + 7 | 7 |
| 1 | 3 + 4 + 7 | 14 |
| 2 | 12 + 8 + 7 | 27 |
| 3 | 3·27 + 1 + 3·14 | 124 |
| 4 | 3·124 + 1 + 3·27 | 454 |
| 7 | 3·6568 + 1 + 3·1735 | 24910 |
| 9 | 3·94435 + 1 + 3·24910 | 358036 |

### A2. Prolog in 6 lines

- A program is **facts** and **rules**; you run it by asking
  **queries**.
- Fact: `coeff(a, 3).` means "it is true that coeff of a is 3".
- Rule: `head :- body.` means "head is true **if** body is true".
  `,` = AND.
- **Variables start with an Uppercase letter** (`N`, `Result`);
  atoms are lowercase (`a`, `coeff`).
- Prolog has **no functions that return values**, only relations.
  So f(n) = r becomes `f(N, Result)`, and Prolog *fills in*
  `Result`.
- **No loops, no reassignment:** repetition is done by recursion,
  and a variable gets a value only once.

### A3. The code, line by line

```prolog
coeff(a, 3).
coeff(b, 4).
coeff(c, 7).
coeff(d, 3).
coeff(x, 1).
coeff(y, 3).
```
- Six **facts**: the coefficients from Problem 1, stored like a
  tiny database table. `coeff(a, A)` *looks up* A = 3.

```prolog
f(N, Result) :-
    N >= 0, N =< 2,
    coeff(a, A), coeff(b, B), coeff(c, C),
    Result is A*N*N + B*N + C.
```
- **Clause 1: the base case.** "f(N, Result) is true if N is
  between 0 and 2, and Result is A·N² + B·N + C."
- `N >= 0, N =< 2` is the **guard**. (Prolog writes `=<`, **not** `<=`!)
- `coeff(a, A)` **unifies**: it binds the variable `A` to 3.
- `is` **evaluates** the arithmetic on its right and binds the
  result to `Result`.

```prolog
f(N, Result) :-
    N > 2,
    N1 is N - 1,
    N2 is N - 2,
    f(N1, R1),
    f(N2, R2),
    coeff(d, D), coeff(x, X), coeff(y, Y),
    Result is D*R1 + X + Y*R2.
```
- **Clause 2: the recursive case**, for N > 2.
- `N1 is N - 1` computes n−1 *first*. We can't write `f(N-1, R1)`:
  Prolog doesn't evaluate arithmetic inside arguments, so `N-1`
  would stay the **term** `-(9,1)`, not 8.
- `f(N1, R1)` and `f(N2, R2)` are the two **recursive calls**;
  Prolog solves them and binds R1 and R2.
- Then Result = D·R1 + X + Y·R2.
- **Why `N > 2` here?** It makes the two clauses **mutually
  exclusive**. Without it, after clause 1 succeeds for a small N,
  **backtracking** could try clause 2 and recurse into negative
  numbers forever.

```prolog
print_all([]).
print_all([N|Rest]) :-
    f(N, R),
    format("f(~w) = ~w~n", [N, R]),
    print_all(Rest).
```
- **The "loop", done with recursion over a list.**
- `print_all([])` is the base case: an empty list means we're done.
- `[N|Rest]` splits the list into its **head** N and **tail** Rest.
- `format`: `~w` writes a term, `~n` is a newline; the values come
  from the list `[N, R]`.
- Then it recurses on Rest.

```prolog
main :-
    get_time(Start),
    print_all([0, 1, 2, 4, 7, 9]),
    get_time(End),
    Micros is round((End - Start) * 1000000),
    format("Execution time: ~w microseconds~n",
           [Micros]).

:- initialization(main, main).
```
- `get_time(T)` gives the current time in **seconds** (a float),
  so (End − Start) × 1,000,000 = µs, which `round` turns into a
  whole number.
- `:- initialization(main, main).` is a **directive** (`:-` with no
  head). It means "when this program starts, run `main` and then
  **exit**". That's what makes the compiled executable run by
  itself.

### A4. How Prolog proves `f(4, R)`

```
f(4,R): clause 1? 4 =< 2 fails → backtrack
        clause 2: 4 > 2 ok, N1=3, N2=2
  f(3,R1): clause 2: N1=2, N2=1
     f(2,..) clause 1 → 27
     f(1,..) clause 1 → 14
     R1 = 3·27 + 1 + 3·14 = 124
  f(2,R2): clause 1 → 27
  R = 3·124 + 1 + 3·27 = 454
```
This shows the 3 key ideas:
- **Unification:** f(4, R) matches the head f(N, Result) with N = 4.
- **Backtracking:** clause 1 fails, so Prolog tries clause 2.
- **Depth-first search:** clauses top to bottom, goals left to right.

### A5. Complexity

- **Time: O(φⁿ) ≈ O(1.618ⁿ), exponential** (bounded by O(2ⁿ)).
  There are two recursive calls per call, and the same values are
  recomputed. f(9) makes **67** calls; the whole test run makes **100**.
- **Space: O(n)** for the recursion depth.
- **Faster:** memoisation, or in Prolog **tabling**
  (`:- table f/2.`), which gives O(n). The question asked for
  plain recursion.
- Prolog integers are unbounded, so there is no overflow.

### A6. How it runs

```
swipl -o group138prolog -c group138prolog.pro
./group138prolog
```
- `swipl ... -c file.pro` **compiles** the program; `-o` names the
  output. The result is a standalone executable (a *saved state*).
- `./group138prolog` runs it; the directive calls `main`.
- (The two "% Disabled autoloading" lines in the screenshot are
  just SWI-Prolog compile messages.)
- Interactive alternative: `swipl group138prolog.pro`, then
  `?- f(9, R).` gives `R = 358036`; `halt.` quits.

**Output on the server:** the 6 lines `f(0) = 7` … `f(9) = 358036`,
then `Execution time: 124 microseconds`.

### A7. Likely questions (Problem 3)

- **Why does f have 2 arguments?** Predicates are relations; the
  result comes out through the second argument.
- **`is` vs `=`?** `is` evaluates arithmetic; `=` only **unifies**
  (`X = 2+3` makes X the *term* 2+3, while `X is 2+3` makes X = 5).
- **`=:=` and `==`?** Arithmetic equality / identical terms.
- **What's unification?** Making two terms equal by binding variables.
- **What's backtracking?** On failure, go back to the last choice
  point and try the next clause.
- **What's `!` (cut)?** It commits to the current clause and stops
  backtracking. Putting it after the guard would remove the
  leftover choice point.
- **What's `[H|T]`?** A list's head and tail.
- **Is this a fact or a rule?** `coeff(a,3).` is a fact; `f(...) :- ...` is a rule.
- **Why slower than PicoLisp (124 vs 8 µs)?** The Prolog engine
  does unification and choice-point bookkeeping on every call,
  and does extra fact lookups (`coeff`).

---

## Part B: Problem 4 (Python)

### B1. What it asks

> Topological sort on a directed acyclic graph with at least 10
> nodes and 17 edges, for a real-time problem (e.g. a software
> engineering curriculum: courses and prerequisites), using
> **Kahn's algorithm (BFS-based)** in Python. Read the input from
> a file with `<` and write the output to a file with `>`.

**Topological sort** = order the nodes of a **DAG** (directed,
no cycles) so that for every edge U → V, **U comes before V**.
Here: every course comes **after its prerequisites**.

### B2. Our graph (input.txt)

10 courses: Prog, Math, DSA, Calc, DB, Web, OS, Net, Arch, Cap.
17 edges ("U → V" = U is a prerequisite of V):

```
Prog → DSA, DB, Web
Math → DSA, Arch, Calc
DSA  → OS, Net, Arch
Calc → OS, Net
DB   → Web, Cap
Web  → Cap
OS   → Cap
Net  → Cap
Arch → Cap
```

The file format: line 1 is N (10), then N lines of `short name`
plus `full name`, then M (17), then M lines of `from to`.

### B3. Kahn's algorithm in plain words

1. Count each course's **in-degree** (the number of prerequisites).
2. Put every course with in-degree **0** in a **queue** (no prerequisites).
3. Repeat until the queue is empty:
   - take the front course out and add it to the answer;
   - for each course it unlocks, decrease that course's in-degree
     by 1; if it reaches 0, add it to the queue.
4. If the answer has fewer than N courses, there was a **cycle**.

It's **BFS-based** because a **FIFO queue** drives it.

### B4. Full trace on our input (great to explain)

Initial in-degrees:
```
Prog 0  Math 0  DSA 2  Calc 1  DB 1
Web 2   OS 2    Net 2  Arch 2  Cap 5
```
Queue = [Prog, Math]

| Pop | In-degree changes (→0 joins queue) | Queue after |
|---|---|---|
| Prog | DSA 1, **DB 0**, Web 1 | Math, DB |
| Math | **DSA 0**, Arch 1, **Calc 0** | DB, DSA, Calc |
| DB | **Web 0**, Cap 4 | DSA, Calc, Web |
| DSA | OS 1, Net 1, **Arch 0** | Calc, Web, Arch |
| Calc | **OS 0**, **Net 0** | Web, Arch, OS, Net |
| Web | Cap 3 | Arch, OS, Net |
| Arch | Cap 2 | OS, Net |
| OS | Cap 1 | Net |
| Net | **Cap 0** | Cap |
| Cap | (none) | empty |

**Result: Prog → Math → DB → DSA → Calc → Web → Arch → OS → Net → Cap**
All 10 courses are placed, so there is no cycle.

### B5. The code, part by part

**Reading the input (`read_graph`)**
```python
lines = [line.strip() for line in sys.stdin
         if line.strip() != ""]
```
- A **list comprehension**: it reads every line of **standard
  input** (which `< input.txt` connects to the file), strips the
  spaces and newline, and skips blank lines.
- `n = int(lines[pos])` reads the number of courses.
- `short, name = lines[pos].split(maxsplit=1)` splits only at the
  **first** space, so "DSA Data Structures & Algorithms" becomes
  `"DSA"` plus the full name (which contains spaces).
- `nodes` is a **list** of short names; `full_name` is a **dict**
  from short name to full name.
- `u, v = lines[pos].split()` reads each edge; `edges` is a list
  of **tuples** `(u, v)`.

**The algorithm (`kahn_topological_sort`)**
```python
adj = {node: [] for node in nodes}
in_degree = {node: 0 for node in nodes}
for u, v in edges:
    adj[u].append(v)
    in_degree[v] += 1
```
- **Dict comprehensions** build the **adjacency list** (u → the
  courses it unlocks) and the in-degree table.

```python
queue = deque()
for node in nodes:
    if in_degree[node] == 0:
        queue.append(node)
```
- `deque` (from `collections`) is a double-ended queue with
  **O(1) `popleft()`**. A plain list's `pop(0)` is O(n), because
  it shifts every element.

```python
order = []
while queue:
    u = queue.popleft()
    order.append(u)
    for v in adj[u]:
        in_degree[v] -= 1
        if in_degree[v] == 0:
            queue.append(v)
```
- `while queue:` keeps going while the queue is non-empty
  (an empty deque is "falsy").
- This is exactly steps 3a and 3b of B3.

```python
if len(order) != len(nodes):
    return None
return order
```
- **Cycle detection:** nodes on a cycle never reach in-degree 0.
  `None` means "no order exists".

**`main`**
- It times **only the sort** with `time.perf_counter()` (a
  high-resolution clock), not the reading or printing.
- It prints the header, the courses (numbered with
  `enumerate(..., start=1)`), the edges, and the final order joined
  with `" --> ".join(order)`.
- **f-strings:** `f"{i}. {full_name[node]} ({node})"`.
- The execution time is printed with `file=sys.stderr`, so it goes
  to **standard error**: it appears on the terminal but **not** in
  output.txt, which stays clean. That's why the screenshot shows
  the time first, before `cat output.txt`.

### B6. How it runs

```
python3 group138.py < input.txt > output.txt
cat output.txt
```
- `< input.txt` makes the file the program's **stdin**.
- `> output.txt` sends **stdout** into the file.
- stderr (the time) still goes to the screen.

### B7. Complexity

- **Time: O(V + E).** Each vertex is enqueued and dequeued once,
  O(V), and each edge is looked at once when its source is
  dequeued, O(E). Building the in-degrees is also O(V + E).
- **Space: O(V + E)** for the adjacency list, in-degree table,
  queue and result.
- Here V = 10 and E = 17.

### B8. Likely questions (Problem 4)

- **What is a DAG? Why must it be acyclic?** A directed graph with
  no cycles. With a cycle (A needs B, B needs A), no order is
  possible.
- **Why is your order different from someone else's?** Topological
  orders are **not unique**. Ours depends on the input order and the
  FIFO queue. Any order where every edge points forward is valid.
- **What's the other algorithm?** DFS-based: add each node to a
  list after all its descendants finish (post-order), then reverse.
  It is also O(V + E).
- **Why `deque`?** O(1) `popleft` (a list's `pop(0)` is O(n)).
- **Why stderr for the time?** To keep output.txt containing only
  the result.
- **Is Python compiled or interpreted?** Both: it is compiled to
  **bytecode**, then run by the **Python Virtual Machine**.
- **Typing?** Dynamic (types belong to values) and strong
  (`1 + "2"` is a TypeError).
- **list vs tuple vs dict?** A list is mutable and ordered; a tuple
  is immutable (our edges); a dict maps keys to values (our in_degree).
- **What does `split(maxsplit=1)` do?** It splits at the first space only.
- **Real-world uses?** Course planning, build systems (make),
  package installers, task scheduling, spreadsheet recalculation.

---

## Part C: self-test

1. Outputs of f for 0, 1, 2, 4, 7, 9? → 7 14 27 454 24910 358036
2. Prolog: `is` vs `=`? → evaluate / unify
3. Why `N > 2` in clause 2? → mutually exclusive clauses, so backtracking can't recurse forever
4. Why `N1 is N - 1` first? → Prolog doesn't evaluate inside arguments
5. `[N|Rest]`? → head and tail
6. What does the initialization directive do? → runs main at startup, then exits
7. Prolog f complexity? → O(φⁿ) time, O(n) space
8. Compile Prolog? → `swipl -o group138prolog -c group138prolog.pro`
9. Kahn's first step? → compute in-degrees; queue the 0s
10. Our order? → Prog Math DB DSA Calc Web Arch OS Net Cap
11. Kahn complexity? → O(V+E)
12. How is a cycle detected? → fewer than V nodes in the result
13. Why deque? → O(1) popleft
14. `<` and `>`? → stdin from a file / stdout to a file
15. Where does the time go? → stderr
