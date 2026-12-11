# Viva Prep: PicoLisp, SWI-Prolog, Python (Group 138)

**Format:** 3 minutes, **individual**, theory "as in HANDOUT" on **PicoLisp, SWI-Prolog, Python**.
Expect 3–5 short questions. Some will be general theory, some about **our own code**. Answer in one or
two sentences and give an example from our programs whenever you can, which shows you wrote and
understood them.

How to use this file:
1. Read **§0** (the 2-minute version).
2. Read the section for each language (§1–§3).
3. Read **§4** (questions about our code). These are the most likely.
4. Quiz each other with **§6** (rapid fire) until you can answer without looking.

---

## §0. The 2-minute version

| | PicoLisp | SWI-Prolog | Python |
|---|---|---|---|
| **Paradigm** | Functional (Lisp family) | Logic / declarative | Multi-paradigm: imperative, OOP, functional (scripting) |
| **Program is made of** | Functions applied to lists | Facts + rules, then queries | Statements, functions, classes |
| **How it runs** | **Pure interpreter** (no compiler, by design) | Compiled to a virtual machine (WAM-style); `-c` saves a runnable state | Compiled to **bytecode**, run by the Python Virtual Machine |
| **Typing** | Dynamic | Dynamic | Dynamic **and strong** |
| **Loops?** | Has them (`for`, `while`), but recursion is natural | **No loops**: recursion only | `for`, `while` |
| **Big integers** | Yes (bignums) | Yes (unbounded) | Yes (`int` is unbounded) |
| **Memory** | Garbage collected | Garbage collected | Reference counting + cycle GC |
| **Creator** | Alexander Burger (late 1980s) | Prolog: Colmerauer and Roussel, 1972; SWI: Jan Wielemaker, 1987 | Guido van Rossum, 1991 |
| **Our program** | `group138.l`, recursive `f(n)` | `group138prolog.pro`, `f(N, Result)` | `group138.py`, Kahn's topological sort |

**Imperative vs declarative** (from the midsem notes): imperative says **how** ("do exactly what is told");
declarative says **what** ("do what is meant"). C++ and Python are imperative. Lisp (functional) and
Prolog (logic) are declarative. Lisp and Prolog are the classic **AI languages**.

---

## §1. PicoLisp

### Core ideas
- **A Lisp dialect.** LISP = *List Processor* (John McCarthy, MIT, 1958). PicoLisp is a small, fast
  Lisp by Alexander Burger.
- **Everything is built from cells.** A cell is two pointers: **CAR** (the first element) and **CDR**
  (the rest of the list). There are only **three data types: numbers, symbols, and lists** (cells).
- **Code is data (homoiconicity).** A program is itself a list. Even a function is just a list:
  after `(de f (n) ...)`, the value of `f` is `((n) ...)`, its parameter list followed by its body.
- **Prefix notation (S-expressions):** `(+ 1 2)` instead of `1 + 2`, `(* A n n)` for A·n·n. The
  operator comes first, so no precedence rules are needed. (Midsem: prefix notation needs no
  parentheses for precedence.)
- **Evaluation rule:** a **number** evaluates to itself, a **symbol** to its value, and a **list** is
  a function call: the CAR is the function and the rest are the arguments.
- **`NIL`** is both the **empty list** and **false**. **`T`** is true. Anything non-NIL counts as true.
- **Pure interpreter.** PicoLisp has **no compiler**, by design: the interpreter is fast enough, and
  keeping code as data allows things like building and running code at run time.
- **Dynamic (shallow) binding.** A variable's value is looked up in the most recent binding at **run
  time** (dynamic scope), not from where the code was written. (Midsem notes: "dynamic scope … LISP".)
- **Numbers:** integers of **unlimited size** (bignums). There is **no native floating point**;
  decimals use *fixed-point* (scaled integers, `*Scl`).
- **Strings** are "transient symbols" written in double quotes: `"f("`.
- Comments: `#` to the end of the line; `#{ ... }#` for a block.

### Functions you should recognise

| Function | Meaning | In our code? |
|---|---|---|
| `(de f (n) body)` | **de**fine function `f` with parameter `n` | ✅ |
| `(setq A 3 B 4 ...)` | assign values to symbols | ✅ |
| `(if cond then else)` | conditional | ✅ |
| `(let Start (usec) ...)` | local variable | ✅ |
| `(for n (0 1 2 4 7 9) ...)` | loop over a list | ✅ |
| `(prinl ...)` | print the arguments, then a newline | ✅ |
| `(usec)` | microseconds since the interpreter started (we use it for timing) | ✅ |
| `(+ ...) (- ...) (* ...) (<= ...)` | arithmetic and comparison, in prefix | ✅ |
| `(car L)` / `(cdr L)` | first element / rest of the list | |
| `(cons X L)` | build a new cell: X in front of L | |
| `(list 1 2 3)`, `'(1 2 3)` | make a list; `'` = `quote` = "don't evaluate this" | |
| `(cond (c1 e1) (c2 e2) ...)` | multi-way if | |
| `(mapcar f L)` | apply f to every element and return the list of results | |
| `(length L)`, `(reverse L)`, `(append A B)` | list utilities | |
| `(bye)` | exit (Ctrl-D does the same at the prompt) | |

### Likely questions
- **Why is it `(+ (* D (f (- n 1))) X ...)` and not `D*f(n-1)+X`?** Lisp uses prefix notation: every
  operation is a list with the operator first.
- **What does `pil group138.l` do?** It starts the interpreter, loads and evaluates the file (which
  prints the results), then leaves you at the `:` prompt (the REPL). Ctrl-D exits.
- **What is a REPL?** Read–Eval–Print Loop: it reads an expression, evaluates it, prints the result,
  and repeats.
- **How is recursion done?** The function calls itself, as in `(f (- n 1))`. Each call gets its own
  binding of `n`.
- **What does `quote` do?** It stops evaluation: `'(1 2 3)` is the data list itself, not a call to the
  function `1`.

---

## §2. SWI-Prolog

### Core ideas
- **PROgramming in LOGic.** It is based on **first-order predicate logic**, using **Horn clauses**.
  You describe **what is true**, and Prolog finds the answers itself.
- A program is a set of **clauses**:
  - **Fact:** `coeff(a, 3).` (unconditionally true)
  - **Rule:** `head :- body.` read as "head is true **if** body is true". `,` means AND, `;` means OR.
  - **Query:** `?- f(9, R).` asks Prolog to prove it and find `R`.
- **Terms:** *atoms* (lowercase: `a`, `coeff`), *numbers*, *variables* (start with an **Uppercase**
  letter or `_`: `N`, `Result`), and *compound terms* (`coeff(a, 3)`). `_` is the anonymous variable.
- **Predicates are named as name/arity:** ours is `f/2`, `coeff/2`, `print_all/1`, `main/0`.
- **Unification:** matching two terms by binding variables so that they become equal. `f(N, R)` unifies
  with `f(9, X)` by binding `N = 9` and `R = X`.
- **Backtracking:** if a goal fails, Prolog goes back to the last choice point and tries the next
  clause. The search is **depth-first**: clauses top to bottom, goals left to right.
- **Resolution:** the inference rule Prolog uses to prove goals (SLD resolution).
- **No loops and no assignment.** A variable gets a value **once** (single assignment). Repetition is done
  by **recursion** (our `print_all([N|Rest])`).
- **Closed-world assumption:** whatever can't be proven is taken as false. `\+ Goal` is *negation as
  failure*.
- **Cut `!`** stops backtracking: it commits to the current clause.
- **Lists:** `[]` is empty, and `[H|T]` splits a list into its head and tail. `[0,1,2,4,7,9]` in our code.

### The four "equals" (a favourite viva question)

| Operator | Meaning | Example |
|---|---|---|
| `=` | **unify** (pattern match, no arithmetic) | `X = 2+3` makes X the *term* `2+3` |
| `is` | **evaluate** the right side and bind it to the left | `X is 2+3` makes X = 5 (used in our code) |
| `=:=` | arithmetic equality (evaluates both sides) | `2+3 =:= 5` is true |
| `==` | identical terms (no binding) | `X == Y` is false if they are different unbound variables |

(Also: `\=` does not unify, `=\=` is arithmetic not-equal, and `=<` is less-or-equal. **Not** `<=`!)

### Built-ins in our code
`format("f(~w) = ~w~n", [N, R])` prints (`~w` = write a term, `~n` = newline). `get_time(T)` gives the
current time in seconds (a float). `round/1` rounds.
`:- initialization(main, main).` is a **directive** (`:-` with no head). It tells the compiled
program to run `main` at startup and then exit.

### Commands
- `swipl -o group138prolog -c group138prolog.pro` **compiles** the file into a standalone
  executable (a "saved state"). `pl` is the old name of `swipl`.
- Interactively: `swipl`, then `?- consult('group138prolog.pro').` (or `[group138prolog].`), then
  `?- f(9, R).` Press `;` for more answers, Enter to stop, and `halt.` to quit.
- `trace.` steps through the execution. It's useful to show how backtracking works.

### Likely questions
- **Why does `f` have two arguments?** Prolog predicates don't *return* values; they are relations.
  The result comes out through an extra argument that Prolog binds: `f(N, Result)`.
- **Why `N >= 0, N =< 2` in clause 1 and `N > 2` in clause 2?** These guards make the clauses
  **mutually exclusive**. Without `N > 2`, backtracking into clause 2 for a small N would recurse into
  negative numbers forever.
- **Why `N1 is N - 1` and not `f(N-1, R1)`?** Prolog doesn't evaluate arithmetic inside arguments.
  `N-1` would stay the term `-(9,1)`, so `is` must compute it first.
- **Why does Prolog sometimes wait after giving an answer?** Choice points are still open, so it offers to
  look for more solutions. Press `;` and it answers `false`, meaning there are no more. A cut `!` after the
  guard would remove the choice point.
- **How does `print_all` loop?** Through recursion on the list: the base case is `print_all([])`, and the
  recursive case handles the head `N`, then recurses on `Rest`.

---

## §3. Python

### Core ideas
- Created by **Guido van Rossum** (1991). It is a **high-level, multi-paradigm scripting** language:
  procedural, object-oriented (classes) and functional (`lambda`, `map`, comprehensions).
- **Implementation:** a *hybrid*, or virtual machine (from the midsem notes). `python3 file.py`
  **implicitly compiles** the source to **bytecode**, which the **Python Virtual Machine** interprets.
  Imported modules are cached as `.pyc` files in `__pycache__`.
- **Dynamically typed:** types belong to **values**, not variables. `x = 5` then `x = "hi"` is fine.
- **Strongly typed:** no silent mixing. `1 + "2"` raises a `TypeError` (in C, by comparison, such
  mixes are allowed, so C is *weakly* typed).
- **Duck typing:** "if it walks like a duck…". What matters is what an object can do, not its declared type.
- **Indentation defines blocks**, so there are no braces.
- **Everything is an object**, including functions, classes and modules.
- **Memory:** automatic. **Reference counting** plus a **cycle-detecting garbage collector**.
- **`int` has unlimited precision**, so it never overflows.

### Built-in data types

| Type | Mutable? | Example | Note |
|---|---|---|---|
| `int`, `float`, `bool`, `str` | immutable | `5`, `2.5`, `True`, `"Prog"` | |
| `list` | **mutable** | `order = []` | ordered, `append` is O(1) |
| `tuple` | immutable | `(u, v)` | we store edges as tuples |
| `dict` | **mutable** | `in_degree = {...}` | key→value, O(1) average lookup |
| `set` | **mutable** | `{1, 2}` | unique items |
| `collections.deque` | mutable | `queue = deque()` | double-ended queue: **O(1) `popleft()`**, whereas `list.pop(0)` is O(n) |

### Scope (be careful: the slides and the precise answer differ)
- Python looks names up in **LEGB** order: **L**ocal → **E**nclosing function → **G**lobal →
  **B**uilt-in. That order follows the program text, so it is technically **lexical (static) scope**,
  but lookup happens **at run time**.
- The midsem notes list "LISP and Python" under dynamic scope. If asked, say: *"Python resolves names at
  run time using the LEGB rule, based on where the code is written. PicoLisp is the truly dynamically
  scoped one."*
- `global x` or `nonlocal x` lets you assign to an outer variable.

### Other topics that may come up
- **Functions:** `def f(a, b=2, *args, **kwargs):`. Functions are *first-class* (they can be passed around).
  `lambda x: x + 1` is an anonymous function.
- **List comprehension:** `[line.strip() for line in sys.stdin if line.strip() != ""]` is in **our code**.
- **Exceptions:** `try / except / finally`, `raise`.
- **Modules:** `import sys, time` and `from collections import deque`, as in our code.
- **Generators:** `yield` produces values lazily.
- **Standard streams:** `sys.stdin` (fd 0), `sys.stdout` (fd 1), `sys.stderr` (fd 2).
  `< input.txt` feeds the file into stdin, `> output.txt` sends stdout to a file, and `2>` would
  redirect stderr.
- `time.perf_counter()` is a high-resolution clock for measuring short durations (used in our code).
- `if __name__ == "__main__":` runs code only when the file is executed directly, not imported.

---

## §4. Questions about OUR code (the most likely)

**Problem 1 (C++)**
- *How did you get the coefficients?* "We added the ASCII values of all 26 characters in both IDs,
  which gives 1550. Then each coefficient is `1550 % k + 1`: A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3."
- *Why `+ 1`?* "So that no coefficient is 0. The values range from 1 to k."
- *Complexity?* "O(L), where L is the number of characters, so effectively constant."

**Problems 2 and 3 (the recurrence)**
- *What do the test inputs give?* **7, 14, 27, 454, 24910, 358036** (n = 0, 1, 2, 4, 7, 9).
- *Work one out by hand:* f(3) = 3·f(2) + 1 + 3·f(1) = 3·27 + 1 + 3·14 = 81 + 1 + 42 = **124**.
- *Time complexity?* "**Exponential, O(φⁿ) ≈ O(1.618ⁿ)**, often written O(2ⁿ). Each call makes two
  more calls, like naive Fibonacci, and the same values are recomputed many times. f(9) makes 67 calls."
- *Space?* "O(n): the recursion depth, meaning n stack frames (activation records) at most."
- *How would you make it faster?* "**Memoisation** (store results already computed) or a bottom-up loop.
  Either gives O(n). The assignment asked for the recursive definition."
- *Is it tail recursive?* "No. After the recursive calls return, we still multiply and add, so every frame
  must be kept. A tail-recursive version would pass accumulators, so the last action is the recursive call
  itself." (This is in the midsem notes, §6.8.)
- *What is an activation record?* "The stack frame for one call: parameters, return address, control
  link, local variables. Each recursive call to `f` gets its own frame with its own `n`."
- *Will big n overflow?* "No. PicoLisp, Prolog and Python all have arbitrary-precision integers. It
  would only be slow."

**Problem 4 (Python, topological sort)**
- *What is a topological sort?* "An ordering of a **DAG's** nodes so that every edge U → V has U
  before V. In our case, every course comes after its prerequisites."
- *Explain Kahn's algorithm.* "Count each node's in-degree. Queue every node with in-degree 0. Repeatedly
  dequeue a node, add it to the result, and decrement the in-degree of its neighbours, enqueuing any that
  reach 0."
- *Complexity?* "**O(V + E)** time and space: each node is enqueued once and each edge examined once.
  Here V = 10 and E = 17."
- *What if there is a cycle?* "Some nodes never reach in-degree 0, so the result has fewer than V
  nodes. We detect that and print that no order exists."
- *Why does your order differ from the PDF's?* "Topological orders are not unique. Ours depends on the
  queue order, and both are valid."
- *What's the other algorithm?* "**DFS-based**: run a DFS, add each node to a list once all of its
  descendants are finished (post-order), then reverse the list. Also O(V + E)."
- *Why a deque and not a list?* "`deque.popleft()` is O(1). `list.pop(0)` shifts every element, so it is O(n)."
- *How does input/output work?* "We read stdin and write stdout, and the shell redirects them: `< input.txt`
  and `> output.txt`. The time goes to stderr, so it stays out of the output file."

---

## §5. General POPL theory that connects (from the midsem notes)

- **Compiler vs interpreter vs VM.** C++ = **compiled** (g++ produces machine code). PicoLisp =
  **interpreted**. Python = **hybrid** (bytecode plus a VM, compiled implicitly). SWI-Prolog = compiled to
  VM code, and `-c` builds a saved state.
- **Static vs dynamic typing.** C++ is static: types are checked at compile time. Python, Prolog and
  Lisp are dynamic: types are checked at run time.
- **Static vs dynamic scope.** C/C++ are static (lexical). PicoLisp is dynamic.
- **Recursion and the runtime stack.** Each activation gets a frame on the stack. Deep recursion means
  many frames.
- **Garbage collection** (heap): Lisp introduced it. Python uses reference counting plus a cycle GC.
- **Programming domains:** AI → LISP, Prolog. Scripting → Perl, Python. Systems → C.

---

## §5b. Topics from the official topic list (compre notice, 9 Dec)

The comprehensive exam notice lists these topics for the three languages. They are probably the
"HANDOUT" topics for the viva too. Here is everything not already covered above.

### PicoLisp: box-and-arrow notation, `cond`, `while`, `read`, records
- **Box-and-arrow notation** draws each cell as a box split in two halves. The left half (CAR) points to the
  element, and the right half (CDR) points to the next box. The last CDR is `NIL` (drawn as `/`).
  ```
  (A B C)  =  [A|•]→[B|•]→[C|/]        (A . B) = [A|B]   ← a "dotted pair": the CDR is not a list
  ((A B) C) = [•|•]→[C|/]
               ↓
              [A|•]→[B|/]
  ```
  So `(car '(A B C))` → `A` and `(cdr '(A B C))` → `(B C)`. `(cons 'Z '(A B))` → `(Z A B)` adds one new box in front.
- **Atoms vs lists:** an atom is a number or a symbol (it can't be split); a list is built from cells. `(atom 'A)` → `T`.
  `NIL` is both an atom and the empty list.
- **`cond`** is a multi-way if:
  ```lisp
  (de sign (N)
     (cond
        ((> N 0) 'positive)
        ((< N 0) 'negative)
        (T 'zero) ) )          # T = "else"
  ```
- **`while`** loops:
  ```lisp
  (let I 1
     (while (<= I 5)
        (prinl I)
        (inc 'I) ) )           # prints 1..5
  ```
- **`read`** reads one expression from the input: `(setq N (read))`, then type `7` and N is 7. Combined
  with our function: `(prinl (f (read)))`.
- **Procedure abstraction** means naming a computation with `de` and then using it by name, ignoring how it
  works inside (our `f`).
- **Record structure** stores related fields together, as a list or an association list:
  `(setq S '((name . "Aadit") (id . "2024A7PS0248U")))`, then `(cdr (assoc 'name S))` gives `"Aadit"`.
  Symbols can also hold properties: `(put 'Aadit 'id "2024A7PS0248U")` and `(get 'Aadit 'id)`.
- **Primitive list operations:** `car cdr cons list append reverse length member last nth`, and `mapcar`
  (applies a function to each element). Example: `(mapcar '((X) (* X X)) (1 2 3))` → `(1 4 9)`.
- **Recurrence in Lisp:** factorial is `(de fact (N) (if (=0 N) 1 (* N (fact (dec N)))))`.

### Prolog: terms, type predicates, logical operators, computing with relations, databases
- **Structure of a program:** facts and rules, called *clauses*, grouped into predicates. You run it by
  asking queries.
- **Terms (Prolog's "types"):** atoms (`a`, `'Hello'`), numbers (`3`, `2.5`), variables (`X`, `_`), and compound
  terms (`coeff(a, 3)`: the *functor* `coeff` with arity 2).
- **Type predicates** test what kind of term something is:

  | Predicate | True when | Example |
  |---|---|---|
  | `atom(X)` | X is an atom | `atom(abc)` ✓, `atom(3)` ✗ |
  | `number(X)`, `integer(X)`, `float(X)` | X is a number / integer / float | `integer(3)` ✓ |
  | `atomic(X)` | X is an atom or a number | `atomic(3)` ✓ |
  | `var(X)` / `nonvar(X)` | X is unbound / bound | `var(_)` ✓ |
  | `compound(X)` | X is a structure | `compound(f(1))` ✓ |
  | `is_list(X)` | X is a proper list | `is_list([1,2])` ✓ |
- **Boolean predicates** are just predicates that succeed (true) or fail (false). `true` always succeeds,
  `fail` always fails.
- **Logical operators:** `,` is AND, `;` is OR, `\+` is NOT (negation as failure), and `->` is if-then
  (`( Cond -> Then ; Else )`).
- **Expressions:** `+ - * / // mod ** abs max min sqrt`. They are evaluated **only** by `is` or by the
  comparison operators (`<`, `>`, `=<`, `>=`, `=:=`, `=\=`).
- **Functions via relations:** Prolog has no functions, so a function f(x) = y becomes a relation
  `f(X, Y)`, which is exactly our `f(N, Result)`. Relations can often run "in several directions":
  `append(X, Y, [1,2])` finds **every** way to split the list.
  ```prolog
  len([], 0).
  len([_|T], N) :- len(T, N1), N is N1 + 1.     % ?- len([a,b,c], N).  gives N = 3
  ```
- **Database implementation:** facts act as a database table, and queries act like SELECT. To change it at
  run time:
  ```prolog
  :- dynamic student/2.
  student(aadit, '2024A7PS0248U').
  ?- assertz(student(fardin, '2024A7PS0286U')).    % insert (asserta adds at the front)
  ?- retract(student(aadit, _)).                   % delete
  ?- student(Name, Id).                            % query and list all rows (press ;)
  ```
  Joins are just rules: `same_course(X, Y) :- enrolled(X, C), enrolled(Y, C), X \= Y.`

### Python: control statements, strings, classes, inheritance
- **Control statements:** `if / elif / else`, `for x in iterable`, `while cond`, `break`, `continue`, `pass`.
  `range(0, 10, 2)` gives 0, 2, 4, 6, 8.
- **Strings** are immutable sequences: `s[0]`, slicing `s[1:4]`, `s[::-1]` (reversed), `len(s)`, `s.split()` (used in
  our code), `" --> ".join(order)` (used in our code), `s.strip()`, `s.upper()`, f-strings `f"{i}. {name}"` (used in our code).
- **Lists vs tuples vs dict vs set:** see the table in §3. Typical operations: `lst.append(x)`, `lst.pop()`,
  `t = (1, 2)` (can't be changed), `d[key] = value` and `d.get(key)`, `s.add(x)`, `a | b` (union), `a & b` (intersection).
- **Functions:** `def`, default arguments, `return`, `lambda`. Python passes arguments as **object references**
  ("call by sharing"): rebinding a parameter doesn't affect the caller, but mutating a list does.
- **Classes and objects:**
  ```python
  class Course:
      def __init__(self, code, name):     # constructor
          self.code = code                # instance attribute
          self.name = name
      def __str__(self):
          return f"{self.name} ({self.code})"

  c = Course("DSA", "Data Structures")    # object = instance of the class
  print(c)                                # Data Structures (DSA)
  ```
- **Single inheritance:** `class LabCourse(Course):` inherits Course's methods. `super().__init__(...)` calls
  the parent's constructor. Overriding means redefining a parent method in the child.
- **Multiple inheritance:** `class C(A, B):`. If A and B both define a method, Python uses the **MRO**
  (Method Resolution Order: C → A → B → object, left to right). You can view it with `C.__mro__`. C++ also has
  multiple inheritance, but Java doesn't (it uses interfaces instead).
- **Encapsulation / information hiding:** a `_name` prefix means "internal" by convention, and `__name`
  triggers name mangling. Python has no truly private members.
- **Polymorphism:** the same method name behaves differently in different classes (duck typing).

---

## §5c. ⭐ ACTUALLY ASKED in vivas (reported by classmates, 11 Dec)

These are the questions she really asks. Know these answers word for word.

**What is a class? (Python)**
> "A class is a **blueprint** for creating objects. It groups **data (attributes)** and **functions
> (methods)** together. An **object** is an **instance** of a class. In Python we define one with `class`,
> and `__init__` is the constructor."
```python
class Student:
    def __init__(self, name):   # constructor, runs when an object is created
        self.name = name        # attribute
    def greet(self):            # method
        return "Hi " + self.name
s = Student("Aadit")            # s is an object (instance) of Student
```

**What is multiple inheritance? (Python)**
> "A child class inherits from **more than one** parent class, for example `class C(A, B):`. C gets the
> methods of both A and B. If both have a method with the same name, Python uses the **MRO
> (Method Resolution Order)**, searching **left to right**: C, then A, then B, then `object`."
```python
class A:  def hi(self): return "A"
class B:  def hi(self): return "B"
class C(A, B): pass
C().hi()   # "A", because A is listed first
```

**How many child classes can a parent class have?**
> "**Any number, with no limit.** Many classes can inherit from the same parent; that's **hierarchical
> inheritance**. For example, `Dog(Animal)` and `Cat(Animal)`. The other direction is the special case:
> having **one child with many parents** is *multiple* inheritance."

Types of inheritance: single (1 parent → 1 child), multiple (many parents → 1 child),
multilevel (A → B → C), hierarchical (1 parent → many children), hybrid (a mix).

**What is a dictionary? (Python)**
> "A dictionary is a **mutable** collection of **key–value pairs**, written `{key: value}`. Keys must be
> **unique** and **immutable** (str, int, tuple). Lookup by key is **O(1)** on average, because it's a
> hash table."
```python
d = {"name": "Aadit", "id": 248}
d["name"]        # "Aadit"
d["age"] = 20    # add a pair
d.get("x", 0)    # 0 if the key is missing (no error)
d.keys(), d.values(), d.items()
```

**What is a set? (Python)**
> "A set is a **mutable, unordered** collection of **unique** elements, written `{1, 2, 3}`. Duplicates
> are removed automatically. It supports math set operations: `|` union, `&` intersection, `-` difference.
> An empty set is `set()`, **not** `{}`, because `{}` is an empty dict."
```python
s = {1, 2, 2, 3}   # {1, 2, 3}
s.add(4); 2 in s   # True, O(1) membership test
```

**What is a deque? (Python)**
> "A deque (**double-ended queue**, from `collections`) lets you add and remove from **both ends** in
> **O(1)**: `append`, `appendleft`, `pop`, `popleft`. A list's `pop(0)` is O(n) because it shifts every
> element. We used a deque as the queue in Kahn's algorithm."
```python
from collections import deque
q = deque([1, 2]); q.append(3); q.popleft()   # returns 1
```

**What does a Prolog program consist of?**
> "**Facts, rules and queries**, all made of **terms**.
> A **fact** is unconditionally true: `parent(tom, bob).`
> A **rule** is true *if* its body is true: `grandparent(X, Z) :- parent(X, Y), parent(Y, Z).`
> A **query** asks Prolog to prove something: `?- grandparent(tom, Z).`
> Facts and rules together are called **clauses**, and they form the **knowledge base** (database)."

**What is a fact? (Prolog)**
> "A clause with **no body** that is always true, e.g. `coeff(a, 3).` or `likes(mary, food).`
> It ends with a full stop, and its name and constants start with a lowercase letter."

**What is unification? (Prolog)**
> "Unification is **matching two terms by binding variables so that they become identical**. Two terms unify
> if they have the **same functor and arity**, and their arguments unify. A variable unifies with
> anything."
```prolog
?- f(X, b) = f(a, Y).     % X = a, Y = b
?- point(1, 2) = point(X, X).   % false: X can't be both 1 and 2
?- X = 2+3.               % X = 2+3 (a term, not evaluated)
```

**What is `setq`? (Lisp)**
> "`setq` **assigns values to symbols (variables)**. The name means **set quoted**: the variable name is
> **not evaluated**, but the value is. It can set several at once: `(setq A 3 B 4)` makes A = 3 and B = 4.
> We used it for our coefficients. It returns the last value assigned."

The difference from `set`: `(set 'A 3)` needs the quote yourself, so `(setq A 3)` is the same as `(set 'A 3)`.

---

## §6. Rapid fire (quiz each other)

1. Three PicoLisp data types? → *numbers, symbols, lists*
2. CAR and CDR? → *first element / rest of the list*
3. `NIL` means? → *the empty list, and false*
4. Define a function in PicoLisp? → `(de name (args) body)`
5. Is PicoLisp compiled? → *No, it is a pure interpreter*
6. Scoping in PicoLisp? → *dynamic (shallow) binding*
7. `(+ (* 2 3) 4)` = ? → *10*
8. What does `'` do? → *quote: prevents evaluation*
9. Prolog is based on? → *first-order predicate logic (Horn clauses)*
10. Fact vs rule vs query? → `coeff(a,3).` / `h :- b.` / `?- f(9,R).`
11. Variables in Prolog start with? → *an uppercase letter or `_`*
12. `is` vs `=`? → *evaluate arithmetic / unify*
13. What is unification? → *making two terms equal by binding variables*
14. What is backtracking? → *on failure, return to the last choice point and try the next clause*
15. What does `!` do? → *cut: commits and stops backtracking*
16. How does Prolog loop? → *recursion*
17. `[H|T]`? → *a list's head and tail*
18. Closed-world assumption? → *what can't be proven is false*
19. Arity of our `f`? → *2 (`f/2`)*
20. Python typing? → *dynamic and strong*
21. Is Python compiled or interpreted? → *compiled to bytecode, run on the Python VM*
22. Mutable vs immutable examples? → *list, dict, set / int, str, tuple*
23. LEGB? → *Local, Enclosing, Global, Built-in*
24. Why `deque`? → *O(1) popleft*
25. What does `< input.txt` do? → *feeds the file into stdin*
26. Our coefficients? → *A3 B4 C7 D3 X1 Y3, from sum 1550*
27. f(9)? → *358036*
28. Recurrence complexity? → *O(φⁿ) exponential time, O(n) space*
29. Kahn's complexity? → *O(V+E)*
30. Topological sort needs what kind of graph? → *a DAG (no cycles)*
