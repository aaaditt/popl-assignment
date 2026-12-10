# POPL Assignment 2026 - Report - Group 138

**Members:** Aadit Chandra (2024A7PS0248U) - L2, Mohammed Fardeen (2024A7PS0286U) - L2
**Problems solved:** 1, 2, 3, 4 (two-member group)

> **Status of results.** All program outputs below were produced by actually running the code
> on Debian Linux (g++ 14.2.0, SWI-Prolog 9.2.9, PicoLisp, Python 3.13.5) in Docker on a laptop.
> The outputs (the numbers) are deterministic and will be the same on the server.
> **Execution times depend on the machine**, so every "Server" timing is marked
> **TO FILL - run on 172.16.22.64** and must be copied from the terminal during the run on the server.

---

## Problem 1 - Coefficients (C++)

### Algorithm
1. Store the two ID numbers as strings: `2024A7PS0248U`, `2024A7PS0286U`.
2. Set `sum = 0`. For every character of every ID, add its ASCII value to `sum`.
3. Compute each coefficient from the sum:
   A = sum % 4 + 1, B = sum % 7 + 1, C = sum % 8 + 1, D = sum % 9 + 1, X = sum % 10 + 1, Y = sum % 6 + 1.
4. Print the IDs, the sum, the six coefficients and the execution time
   (measured with `std::chrono::steady_clock`).

**Hand check of the sum:**

| ID | Characters | ASCII sum |
|---|---|---|
| 2024A7PS0248U | 2 0 2 4 A 7 P S 0 2 4 8 U | 774 |
| 2024A7PS0286U | 2 0 2 4 A 7 P S 0 2 8 6 U | 776 |
| **Total** | 26 characters | **1550** |

1550 % 4 = 2 -> A = 3; 1550 % 7 = 3 -> B = 4; 1550 % 8 = 6 -> C = 7;
1550 % 9 = 2 -> D = 3; 1550 % 10 = 0 -> X = 1; 1550 % 6 = 2 -> Y = 3.

### Time complexity
Let L be the total number of characters in all the IDs (here L = 26).
- Summing: every character is visited once -> **O(L)**.
- The six `%` operations: **O(1)**.
- Total time **O(L)**; with fixed-length IDs this is effectively constant.
- Space: **O(1)** extra (one running sum and six integers).

### Code (`group138.cpp`)
```cpp
// POPL Assignment - Problem 1 (C++) - Group 138
// Computes coefficients A, B, C, D, X, Y from the sum of the ASCII values
// of every character in the ID numbers of all group members.
//
// Compile: g++ -o group138 group138.cpp
// Run:     ./group138 > coefficients
//          cat coefficients

#include <iostream>
#include <string>
#include <chrono>
using namespace std;

int main() {
    auto start = chrono::steady_clock::now();

    string ids[] = {"2024A7PS0248U", "2024A7PS0286U"};
    int count = 2;

    // Add up the ASCII value of every character of every ID
    int sum = 0;
    for (int i = 0; i < count; i++) {
        for (char ch : ids[i]) {
            sum += (int) ch;
        }
    }

    int A = sum % 4 + 1;
    int B = sum % 7 + 1;
    int C = sum % 8 + 1;
    int D = sum % 9 + 1;
    int X = sum % 10 + 1;
    int Y = sum % 6 + 1;

    auto end = chrono::steady_clock::now();
    auto micros = chrono::duration_cast<chrono::microseconds>(end - start).count();

    for (int i = 0; i < count; i++) {
        cout << "ID " << i + 1 << ": " << ids[i] << endl;
    }
    cout << "Sum of ASCII values = " << sum << endl;
    cout << "A = " << A << endl;
    cout << "B = " << B << endl;
    cout << "C = " << C << endl;
    cout << "D = " << D << endl;
    cout << "X = " << X << endl;
    cout << "Y = " << Y << endl;
    cout << "Execution time: " << micros << " microseconds" << endl;
    return 0;
}
```

### Commands
```sh
g++ -o group138 group138.cpp
./group138 > coefficients
cat coefficients
```

### Results
Output (verified on Linux):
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
Execution time: <see table> microseconds
```

| Run | Execution time |
|---|---|
| Local check (Docker, Debian) | 5 microseconds |
| Server 172.16.22.64 | **TO FILL - run on 172.16.22.64** |

---

## Recurrence used in Problems 2 and 3

With A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3:

- f(n) = 3n^2 + 4n + 7 for n = 0, 1, 2
- f(n) = 3 f(n-1) + 1 + 3 f(n-2) for n > 2

Hand calculation:

| n | Calculation | f(n) |
|---|---|---|
| 0 | 0 + 0 + 7 | 7 |
| 1 | 3 + 4 + 7 | 14 |
| 2 | 12 + 8 + 7 | 27 |
| 3 | 3(27) + 1 + 3(14) | 124 |
| 4 | 3(124) + 1 + 3(27) | 454 |
| 5 | 3(454) + 1 + 3(124) | 1735 |
| 6 | 3(1735) + 1 + 3(454) | 6568 |
| 7 | 3(6568) + 1 + 3(1735) | 24910 |
| 8 | 3(24910) + 1 + 3(6568) | 94435 |
| 9 | 3(94435) + 1 + 3(24910) | 358036 |

**Test scenario outputs (n = 0, 1, 2, 4, 7, 9): 7, 14, 27, 454, 24910, 358036**

### Time complexity (same for PicoLisp and Prolog)
Both programs follow the definition directly: each call for n > 2 makes two recursive calls,
f(n-1) and f(n-2), with no memoisation.

- Number of calls T(n) = T(n-1) + T(n-2) + 1, with T(0) = T(1) = T(2) = 1.
  This grows like the Fibonacci numbers, so time is **O(phi^n)** where phi = (1 + sqrt 5) / 2 = 1.618
  (exponential, often written loosely as O(2^n)).
  Actual call counts: T(4) = 5, T(7) = 25, T(9) = 67, so the whole test scenario makes
  1 + 1 + 1 + 5 + 25 + 67 = 100 calls.
- Space: the recursion goes at most n levels deep -> **O(n)** stack.
- The values grow about 3.79 times per step (the root of r^2 = 3r + 3), so they need O(n) digits.
  Both languages have arbitrary-precision integers, so large n never overflows.
- Possible improvement (not used, since the assignment asks for the recursive definition):
  remembering earlier results, or iterating from 0 up to n, gives **O(n)** time.

---

## Problem 2 - Recurrence (PicoLisp)

### Algorithm
1. Store the coefficients as global symbols `A B C D X Y` with `setq`.
2. Define `(de f (n) ...)`:
   - if n <= 2, return A*n*n + B*n + C;
   - otherwise return D*f(n-1) + X + Y*f(n-2) (two recursive calls).
3. Record the start time with `(usec)`, loop over the test inputs (0 1 2 4 7 9) printing
   `f(n) = value`, then print the elapsed microseconds.

### Time complexity
See "Time complexity (same for PicoLisp and Prolog)" above: **O(phi^n)** time, **O(n)** space.

### Code (`group138.l`)
```lisp
# POPL Assignment - Problem 2 (PicoLisp) - Group 138
# f(n) = A*n^2 + B*n + C            for n = 0, 1, 2
# f(n) = D*f(n-1) + X + Y*f(n-2)    for n > 2
#
# Run: pil group138.l     (then press Ctrl-D to return to the shell)

# Coefficients from Problem 1 (ASCII sum = 1550)
(setq A 3  B 4  C 7  D 3  X 1  Y 3)

(de f (n)
   (if (<= n 2)
      (+ (* A n n) (* B n) C)
      (+ (* D (f (- n 1))) X (* Y (f (- n 2)))) ) )

# Test scenario: n = 0, 1, 2, 4, 7, 9
(let Start (usec)
   (for n (0 1 2 4 7 9)
      (prinl "f(" n ") = " (f n)) )
   (prinl "Execution time: " (- (usec) Start) " microseconds") )
```

### Commands
```sh
pil group138.l        # then Ctrl-D to return to the shell
```

### Results
Output (verified on Linux):
```
f(0) = 7
f(1) = 14
f(2) = 27
f(4) = 454
f(7) = 24910
f(9) = 358036
Execution time: <see table> microseconds
```

| Run | Execution time |
|---|---|
| Local check (Docker, Debian) | 10 microseconds |
| Server 172.16.22.64 | **TO FILL - run on 172.16.22.64** |

---

## Problem 3 - Recurrence (SWI-Prolog)

### Algorithm
1. Store the coefficients as facts `coeff(a, 3)`, ..., `coeff(y, 3)`.
2. Define `f(N, Result)` with two clauses:
   - **Base clause:** if 0 <= N <= 2, `Result is A*N*N + B*N + C`.
   - **Recursive clause:** if N > 2, compute N1 = N-1 and N2 = N-2, solve `f(N1, R1)` and
     `f(N2, R2)`, then `Result is D*R1 + X + Y*R2`.
3. `print_all/1` walks the list [0, 1, 2, 4, 7, 9] recursively and prints each `f(N) = Result`.
4. `main` records `get_time/1` before and after, and prints the elapsed microseconds.
5. `:- initialization(main, main).` makes the compiled program run `main` and exit.

### Time complexity
See "Time complexity (same for PicoLisp and Prolog)" above: **O(phi^n)** time, **O(n)** space.

### Code (`group138prolog.pro`)
```prolog
% POPL Assignment - Problem 3 (SWI-Prolog) - Group 138
% f(n) = A*n^2 + B*n + C            for n = 0, 1, 2
% f(n) = D*f(n-1) + X + Y*f(n-2)    for n > 2
%
% Compile: swipl -o group138prolog -c group138prolog.pro
% Run:     ./group138prolog

% Coefficients from Problem 1 (ASCII sum = 1550)
coeff(a, 3).
coeff(b, 4).
coeff(c, 7).
coeff(d, 3).
coeff(x, 1).
coeff(y, 3).

% Base case: n = 0, 1, 2
f(N, Result) :-
    N >= 0, N =< 2,
    coeff(a, A), coeff(b, B), coeff(c, C),
    Result is A*N*N + B*N + C.

% Recursive case: n > 2
f(N, Result) :-
    N > 2,
    N1 is N - 1,
    N2 is N - 2,
    f(N1, R1),
    f(N2, R2),
    coeff(d, D), coeff(x, X), coeff(y, Y),
    Result is D*R1 + X + Y*R2.

% Print f(N) for every N in the list
print_all([]).
print_all([N|Rest]) :-
    f(N, R),
    format("f(~w) = ~w~n", [N, R]),
    print_all(Rest).

main :-
    get_time(Start),
    print_all([0, 1, 2, 4, 7, 9]),
    get_time(End),
    Micros is round((End - Start) * 1000000),
    format("Execution time: ~w microseconds~n", [Micros]).

:- initialization(main, main).
```

### Commands
```sh
swipl -o group138prolog -c group138prolog.pro
./group138prolog
```

### Results
Output (verified on Linux):
```
f(0) = 7
f(1) = 14
f(2) = 27
f(4) = 454
f(7) = 24910
f(9) = 358036
Execution time: <see table> microseconds
```

| Run | Execution time |
|---|---|
| Local check (Docker, Debian), compiled | 318 microseconds |
| Server 172.16.22.64 | **TO FILL - run on 172.16.22.64** |

---

## Problem 4 - Topological Sort with Kahn's Algorithm (Python)

### Problem
The Software Engineering curriculum from the assignment: 10 courses (nodes) and 17 prerequisite
edges, where an edge `U --> V` means U must be taken before V. A topological order is a list of
all courses in which every course comes after all of its prerequisites.

### Input format (`input.txt`)
```
10                               <- number of nodes
Prog Intro to Programming        <- short name, then full name
...
17                               <- number of edges
Prog DSA                         <- prerequisite, then course
...
```

### Algorithm (Kahn's algorithm, BFS-based)
1. Read the nodes and edges from standard input.
2. Build an adjacency list `adj[u]` (courses that need u) and count `in_degree[v]`
   (number of prerequisites of v).
3. Put every node with in-degree 0 (no prerequisites) into a FIFO queue.
4. While the queue is not empty:
   - remove node u from the front and append it to `order`;
   - for each neighbour v of u, decrease `in_degree[v]` by 1; if it becomes 0, add v to the queue.
5. If `order` contains all N nodes, it is a valid topological order. Otherwise some nodes were
   never freed, which means the graph has a **cycle** and no order exists (the program reports this).
6. Print the result to standard output (redirected to `output.txt`) and the execution time to
   standard error (shown in the terminal).

### Time complexity
Let V = number of nodes (10) and E = number of edges (17).
- Building the adjacency list and in-degrees: O(V + E).
- Every node enters and leaves the queue exactly once: O(V).
- Every edge is looked at exactly once, when its source node is removed: O(E).
- **Total time O(V + E). Space O(V + E)** for the adjacency list, in-degree table, queue and result.

### Code (`group138.py`)
```python
# POPL Assignment - Problem 4 (Python) - Group 138
# Topological sort of a course-prerequisite DAG using Kahn's algorithm (BFS).
#
# Run: python3 group138.py < input.txt > output.txt
#
# Input format (read from standard input):
#   line 1          : number of nodes N
#   next N lines    : <short name> <full course name>
#   next line       : number of edges M
#   next M lines    : <from> <to>     (from is a prerequisite of to)
#
# The result goes to standard output (output.txt).
# The execution time goes to standard error, so it shows in the terminal
# and output.txt stays clean.

import sys
import time
from collections import deque


def read_graph():
    lines = [line.strip() for line in sys.stdin if line.strip() != ""]
    pos = 0

    n = int(lines[pos])
    pos += 1
    nodes = []          # short names, in input order
    full_name = {}      # short name -> full course name
    for _ in range(n):
        short, name = lines[pos].split(maxsplit=1)
        nodes.append(short)
        full_name[short] = name
        pos += 1

    m = int(lines[pos])
    pos += 1
    edges = []
    for _ in range(m):
        u, v = lines[pos].split()
        edges.append((u, v))
        pos += 1

    return nodes, full_name, edges


def kahn_topological_sort(nodes, edges):
    # Build adjacency list and in-degree count for every node
    adj = {node: [] for node in nodes}
    in_degree = {node: 0 for node in nodes}
    for u, v in edges:
        adj[u].append(v)
        in_degree[v] += 1

    # Start with every node that has no prerequisites
    queue = deque()
    for node in nodes:
        if in_degree[node] == 0:
            queue.append(node)

    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        # "Remove" u from the graph: each neighbour loses one prerequisite
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)

    # If some node was never added, the graph has a cycle
    if len(order) != len(nodes):
        return None
    return order


def main():
    nodes, full_name, edges = read_graph()

    start = time.perf_counter()
    order = kahn_topological_sort(nodes, edges)
    end = time.perf_counter()

    print("Topological Sort using Kahn's Algorithm (BFS-based)")
    print("Number of nodes (courses):", len(nodes))
    print("Number of edges (prerequisites):", len(edges))
    print()
    print("Courses:")
    for i, node in enumerate(nodes, start=1):
        print(f"{i}. {full_name[node]} ({node})")
    print()
    print("Prerequisites (from --> to):")
    for i, (u, v) in enumerate(edges, start=1):
        print(f"{i}. {u} --> {v}")
    print()

    if order is None:
        print("The graph has a cycle, so no topological order exists.")
    else:
        print("Final Linear Topological Order String:")
        print(" --> ".join(order))

    micros = (end - start) * 1000000
    print(f"Execution time: {micros:.2f} microseconds", file=sys.stderr)


main()
```

### Input file (`input.txt`)
```text
10
Prog Intro to Programming
Math Discrete Mathematics
DSA Data Structures & Algorithms
Calc Calculus & Linear Algebra
DB Database Systems
Web Web Development
OS Operating Systems
Net Computer Networks
Arch Software Architecture
Cap Capstone Project
17
Prog DSA
Prog DB
Prog Web
Math DSA
Math Arch
DSA OS
DSA Net
DSA Arch
Calc OS
Calc Net
DB Web
DB Cap
Web Cap
OS Cap
Net Cap
Arch Cap
Math Calc
```

### Commands
```sh
python3 group138.py < input.txt > output.txt
cat output.txt
```

### Results
`output.txt` (verified on Linux):
```
Topological Sort using Kahn's Algorithm (BFS-based)
Number of nodes (courses): 10
Number of edges (prerequisites): 17

Courses:
1. Intro to Programming (Prog)
2. Discrete Mathematics (Math)
3. Data Structures & Algorithms (DSA)
4. Calculus & Linear Algebra (Calc)
5. Database Systems (DB)
6. Web Development (Web)
7. Operating Systems (OS)
8. Computer Networks (Net)
9. Software Architecture (Arch)
10. Capstone Project (Cap)

Prerequisites (from --> to):
1. Prog --> DSA
2. Prog --> DB
3. Prog --> Web
4. Math --> DSA
5. Math --> Arch
6. DSA --> OS
7. DSA --> Net
8. DSA --> Arch
9. Calc --> OS
10. Calc --> Net
11. DB --> Web
12. DB --> Cap
13. Web --> Cap
14. OS --> Cap
15. Net --> Cap
16. Arch --> Cap
17. Math --> Calc

Final Linear Topological Order String:
Prog --> Math --> DB --> DSA --> Calc --> Web --> Arch --> OS --> Net --> Cap
```

**Why this differs from the order shown in the assignment PDF.** A DAG usually has many valid
topological orders; the PDF says its order is "one possible valid" ordering. Ours comes from a
FIFO queue processing nodes in input order: Prog's edges are listed first, so DB (freed by Prog)
joins the queue before DSA and Calc (freed by Math). We checked that all 17 edges `U --> V` have U
before V in our order.

**Cycle check:** with a 3-node cyclic input (A -> B -> C -> A) the program prints
"The graph has a cycle, so no topological order exists."

| Run | Execution time (Kahn's algorithm only) |
|---|---|
| Local check (Docker, Debian) | 19.10 microseconds |
| Server 172.16.22.64 | **TO FILL - run on 172.16.22.64** |

---

## Summary

| Problem | Language | Algorithm | Time | Space | Output |
|---|---|---|---|---|---|
| 1 | C++ | Sum ASCII values, then modulo | O(L) | O(1) | sum 1550; A=3 B=4 C=7 D=3 X=1 Y=3 |
| 2 | PicoLisp | Direct recursion | O(phi^n) | O(n) | 7, 14, 27, 454, 24910, 358036 |
| 3 | SWI-Prolog | Direct recursion (two clauses) | O(phi^n) | O(n) | 7, 14, 27, 454, 24910, 358036 |
| 4 | Python | Kahn's algorithm (BFS) | O(V+E) | O(V+E) | Prog --> Math --> DB --> DSA --> Calc --> Web --> Arch --> OS --> Net --> Cap |
