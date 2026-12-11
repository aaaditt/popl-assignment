# Viva Question Bank: Python, Prolog, Lisp (Group 138)

**Format:** 4 minutes, 4 basic theory questions, from the lecture slides. Answer in **1–2 sentences**.
Questions marked ⭐ were **actually asked** in classmates' vivas (11 Dec).

**How to use it:** cover the answer, say yours out loud, then check. Quiz each other.

---

## 🐍 PYTHON

### Classes and objects (OOP)
| Q | Short answer |
|---|---|
| ⭐ What is a class? | A **blueprint** for creating objects. It groups **attributes (data)** and **methods (functions)**. |
| What is an object? | An **instance** of a class, a concrete thing made from the blueprint: `s = Student("Aadit")`. |
| Class vs object? | The class is the template (defined once). Objects are the actual copies, and there can be many. |
| How do you define a class? | `class Student:` followed by indented methods. |
| What is a constructor? | `__init__(self, ...)`: it runs **automatically when an object is created**, to set its attributes. |
| What is `self`? | A reference to **the current object**. It is the first parameter of every instance method. |
| What is a method? | A function defined **inside a class** that works on objects of that class. |
| What is an attribute? | A variable that belongs to an object (`self.name`) or to the class. |
| Instance vs class variable? | An instance variable (`self.x`) belongs to one object. A class variable (defined in the class body) is **shared by all objects**. |
| What is `__str__`? | It returns the string shown when you `print(obj)`. |
| What is a destructor? | `__del__`: it is called when an object is about to be destroyed (rarely used). |
| What are the four OOP principles? | **Encapsulation, Abstraction, Inheritance, Polymorphism.** |
| What is encapsulation? | Bundling data and methods together and **hiding internal details**. `_x` means "internal" by convention; `__x` triggers name mangling. |
| Does Python have private variables? | Not truly. `__x` is name-mangled to `_Class__x`, which is only a convention and not enforced. |
| What is abstraction? | Showing only **what** an object does and hiding **how**. Done with the `abc` module and `@abstractmethod`. |
| What is polymorphism? | The **same method name behaves differently** in different classes, e.g. `speak()` for Dog vs Cat. |
| What is method overriding? | A child class **redefines** a parent's method with the same name. |
| Does Python support method overloading? | Not directly: the last definition wins. Use default arguments or `*args` instead. |
| What is duck typing? | "If it walks like a duck…": what matters is **what an object can do**, not its type. |

### Inheritance
| Q | Short answer |
|---|---|
| What is inheritance? | A **child class gets the attributes and methods of a parent** class: `class Dog(Animal):`. It enables code reuse. |
| ⭐ What is multiple inheritance? | A child inherits from **more than one parent**: `class C(A, B):`. |
| ⭐ In multiple inheritance, both parents have the same method. Which runs? | The one found first by the **MRO**, searching **left to right**. In `C(A, B)` that is **A's**. |
| What is MRO? | **Method Resolution Order**: the order Python searches classes for a method. See it with `C.__mro__` or `C.mro()`. |
| ⭐ How many child classes can a parent class have? | **Any number, with no limit.** That is **hierarchical** inheritance. |
| How many parents can a child have in Python? | **Any number** (multiple inheritance). |
| Types of inheritance? | **Single** (1→1), **Multiple** (many parents→1 child), **Multilevel** (A→B→C), **Hierarchical** (1 parent→many children), **Hybrid** (a mix). |
| What is multilevel inheritance? | A chain: `class B(A)`, then `class C(B)`. C gets everything from B and A. |
| What is hybrid inheritance? | A combination of two or more types, e.g. multiple and hierarchical together. |
| What is the diamond problem? | B and C both inherit from A, and D inherits from B and C. Which copy of A's method does D get? Python solves it with the MRO (C3 linearisation), so A is visited once. |
| What does `super()` do? | It calls the **parent class's method**, usually `super().__init__(...)` in the child's constructor. |
| Does Java have multiple inheritance? | Not for classes; it uses interfaces instead. **Python and C++ have it.** |
| What class does every class inherit from? | `object`. |
| `isinstance` vs `issubclass`? | `isinstance(obj, Cls)` checks an object; `issubclass(Child, Parent)` checks a class. |

### Data types and data structures
| Q | Short answer |
|---|---|
| Built-in data types? | `int, float, complex, bool, str, list, tuple, dict, set, frozenset, None`. |
| ⭐ What is a dictionary? | A **mutable** collection of **key–value pairs**, `{"a": 1}`. Keys are **unique**, and lookup is **O(1)** on average (hash table). |
| What can be a dictionary key? | Only **immutable (hashable)** types: str, int, float, tuple. **Not** a list, dict or set. |
| Can keys repeat? | No. Assigning an existing key **overwrites** its value. |
| How do you access a missing key safely? | `d.get(key, default)` returns the default instead of raising a `KeyError`. |
| Dictionary methods? | `keys()`, `values()`, `items()`, `get()`, `pop()`, `update()`. |
| Are dictionaries ordered? | Yes, they keep **insertion order** (since Python 3.7). |
| ⭐ What is a set? | A **mutable, unordered** collection of **unique** elements, `{1, 2, 3}`. Duplicates are removed automatically. |
| How do you make an empty set? | `set()`. **Not** `{}`, because that is an empty **dict**. |
| Set operations? | `\|` union, `&` intersection, `-` difference, `^` symmetric difference. |
| Can a set hold a list? | No. Elements must be **immutable (hashable)**. |
| Can you index a set? | No, because it is unordered: `s[0]` is an error. |
| What is a frozenset? | An **immutable** set. It can be a dict key. |
| ⭐ What is a deque? | A **double-ended queue** (`from collections import deque`). It adds and removes at **both ends in O(1)**. |
| Deque methods? | `append`, `appendleft`, `pop`, `popleft`. |
| Why a deque instead of a list for a queue? | `deque.popleft()` is **O(1)**; `list.pop(0)` is **O(n)** because it shifts every element. |
| Where did we use a deque? | As the queue in **Kahn's algorithm** (Problem 4). |
| What is a list? | An **ordered, mutable** sequence that allows duplicates, `[1, 2, 2]`. Indexed from 0. |
| What is a tuple? | An **ordered, immutable** sequence, `(1, 2)`. It can't be changed after creation. |
| List vs tuple? | A list is mutable `[]`; a tuple is immutable `()`. Tuples are faster and can be dict keys. |
| Set vs list? | A set is unordered, unique and has O(1) membership. A list is ordered, allows duplicates, and membership is O(n). |
| Set vs dict? | Both are hash-based with `{}` syntax. A set stores **values only**; a dict stores **key: value pairs**. |
| Mutable types? | **list, dict, set** (and deque). |
| Immutable types? | **int, float, str, tuple, bool, frozenset.** |
| Mutable vs immutable? | Mutable can change **in place**. Immutable can't: "changing" one creates a new object. |
| Is a string mutable? | **No.** `s[0] = "x"` raises an error. |
| How do you add to a list / set / dict? | `lst.append(x)`, `s.add(x)`, `d[k] = v`. |
| What is a stack? | LIFO (last in, first out). In Python, a list with `append()` and `pop()`. |
| What is a queue? | FIFO (first in, first out). In Python, a deque with `append()` and `popleft()`. |
| What is slicing? | Taking part of a sequence: `s[1:4]`, `s[::-1]` (reverse), `s[:3]`. |
| What is a list comprehension? | A short way to build a list: `[x*x for x in range(5) if x % 2 == 0]`. |

### Language basics
| Q | Short answer |
|---|---|
| Who created Python, and when? | **Guido van Rossum, 1991.** |
| Compiled or interpreted? | **Both (hybrid).** Source is compiled to **bytecode** (`.pyc`) and run by the **Python Virtual Machine**. |
| What paradigm? | **Multi-paradigm**: procedural, object-oriented and functional. |
| Dynamic typing? | Types are checked **at run time** and belong to values: `x = 5; x = "hi"` is fine. |
| Strong typing? | **No silent type mixing**: `1 + "2"` raises a `TypeError`. |
| How are blocks defined? | By **indentation**, not braces. |
| How is memory managed? | Automatically, by **reference counting** plus a **garbage collector** for cycles. |
| Can an int overflow? | No. Python `int` has **unlimited precision**. |
| What is LEGB? | Scope lookup order: **Local → Enclosing → Global → Built-in.** |
| `global` vs `nonlocal`? | `global` assigns to a module-level variable; `nonlocal` assigns to the enclosing function's variable. |
| What is a lambda? | An **anonymous one-line function**: `lambda x: x + 1`. |
| What is a function? | A named, reusable block defined with `def`. It can take arguments and `return` a value. |
| `*args` vs `**kwargs`? | `*args` collects extra **positional** arguments into a tuple; `**kwargs` collects **keyword** arguments into a dict. |
| How are arguments passed? | By **object reference** ("call by sharing"). Changing a passed list affects the caller; reassigning the parameter doesn't. |
| What is a module? | A `.py` file you can `import`. A **package** is a folder of modules. |
| What is `if __name__ == "__main__":`? | Code under it runs only when the file is **run directly**, not when it is imported. |
| What is an exception? | A run-time error. Handle it with `try / except / else / finally`, and raise one with `raise`. |
| What is a generator? | A function that uses `yield` to produce values **one at a time, lazily**. |
| `==` vs `is`? | `==` compares **values**; `is` checks whether two names are **the same object**. |
| `break` vs `continue` vs `pass`? | `break` exits the loop, `continue` skips to the next iteration, and `pass` does nothing (a placeholder). |
| Control statements? | `if/elif/else`, `for`, `while`, `break`, `continue`, `pass`. |
| What does `range(1, 10, 2)` give? | 1, 3, 5, 7, 9. |
| What is `None`? | Python's "no value" object; it means null. |
| How do you read input? | `input()` for one line, or `sys.stdin` for a whole stream (we used `sys.stdin`). |

---

## 🦉 PROLOG

### Structure
| Q | Short answer |
|---|---|
| ⭐ What does a Prolog program consist of? | **Facts, rules and queries**, all built from **terms**. Facts and rules (the **clauses**) form the **knowledge base**. |
| ⭐ What is a fact? | A clause with **no body** that is **always true**: `parent(tom, bob).` |
| What is a rule? | A clause that is true **if its body is true**: `grandparent(X,Z) :- parent(X,Y), parent(Y,Z).` |
| What is a query? | A question for Prolog to prove: `?- parent(tom, X).` |
| What is a clause? | A fact or a rule. |
| What is a predicate? | A group of clauses with the **same name and arity**, e.g. `parent/2`. |
| What does `:-` mean? | **"if"**: the head is true if the body is true. |
| What do `,` and `;` mean? | `,` is **AND** and `;` is **OR**. |
| How does NOT work? | `\+ Goal` means **negation as failure**: it is true if Goal **can't be proven**. |
| What is arity? | The **number of arguments**: `parent(tom, bob)` has arity **2**, written `parent/2`. |
| What is a knowledge base or database? | The set of all **facts and rules** loaded into Prolog. |
| What is the head and body of a rule? | Head is the left of `:-` (the conclusion); body is the right (the conditions). |
| How does every clause end? | With a **full stop `.`** |
| What is a directive? | `:- Goal.` with no head. It runs when the file loads, e.g. `:- initialization(main).` |

### Terms and variables
| Q | Short answer |
|---|---|
| What are the types of terms? | **Atoms, numbers, variables and compound terms (structures).** |
| What is an atom? | A constant name starting with a **lowercase** letter: `tom`, `a`, or anything in quotes, `'Hello'`. |
| What is a variable? | A name starting with an **Uppercase letter or `_`**: `X`, `Result`, `_`. |
| What is `_`? | The **anonymous variable**, meaning "don't care". It is never reported. |
| What is a compound term? | A **functor** with arguments: `point(1, 2)` (functor `point`, arity 2). |
| What is a functor? | The **name** of a compound term, e.g. `point` in `point(1, 2)`. |
| Can a variable be reassigned? | **No.** Variables are **single-assignment**: once bound, a value stays for that proof. |
| How do you write a list? | `[1, 2, 3]`. `[]` is the empty list. |
| What is `[H\|T]`? | It splits a list into its **Head** (first element) and **Tail** (the rest). `[1,2,3]` gives H=1, T=[2,3]. |
| Type-checking predicates? | `atom/1`, `number/1`, `integer/1`, `float/1`, `var/1`, `nonvar/1`, `atomic/1`, `compound/1`, `is_list/1`. |

### How it runs
| Q | Short answer |
|---|---|
| ⭐ What is unification? | **Matching two terms by binding variables so they become identical.** The terms need the **same functor and arity**, and their arguments must unify. |
| Unification example? | `f(X, b) = f(a, Y)` gives **X = a, Y = b**. |
| Does `point(1,2) = point(X,X)` unify? | **No.** X can't be both 1 and 2. |
| Does `f(a) = g(a)` unify? | **No**, because the functors differ. |
| Does `f(a, b) = f(a)` unify? | **No**, because the arities differ (2 vs 1). |
| What is backtracking? | When a goal **fails**, Prolog **returns to the last choice point**, undoes the bindings made since then, and **tries the next clause**. |
| What is a choice point? | A place where other clauses could still be tried, so Prolog can come back to it. |
| What does the cut `!` do? | It **stops backtracking**: Prolog **commits** to the current clause and the choices made so far. |
| Green cut vs red cut? | A green cut only improves efficiency (same answers). A red cut **changes** the answers. |
| What search strategy does Prolog use? | **Depth-first, left to right**: clauses top to bottom, goals left to right. |
| What is resolution? | The inference rule Prolog uses to prove goals (**SLD resolution**). |
| What is the closed-world assumption? | Anything **not provable** from the knowledge base is taken as **false**. |
| Prolog is based on which logic? | **First-order predicate logic** using **Horn clauses**. |
| What is a Horn clause? | A clause with **at most one positive literal**, which is Prolog's `head :- body` form. |
| How does Prolog loop? | **Recursion only.** There are no `for` or `while` loops. |
| Declarative vs imperative? | Declarative (Prolog) says **what** is true; imperative (C, Python) says **how** to compute it step by step. |
| Who created Prolog? | **Alain Colmerauer** (with Roussel), **1972**. SWI-Prolog was written by Jan Wielemaker. |
| What is Prolog used for? | **AI**, expert systems, natural-language processing, theorem proving. |

### Operators and arithmetic
| Q | Short answer |
|---|---|
| `=` vs `is`? | `=` **unifies** without evaluating (`X = 2+3` gives X = the term `2+3`). `is` **evaluates** (`X is 2+3` gives X = 5). |
| What is `=:=`? | **Arithmetic equality**: it evaluates both sides. `2+3 =:= 5` is true. |
| What is `==`? | **Identical terms**, with no binding: `X == Y` is false for two unbound variables. |
| `\=` vs `=\=`? | `\=` means **doesn't unify**; `=\=` means **arithmetically not equal**. |
| Less-than-or-equal operator? | `=<` (**not** `<=`). |
| Why `N1 is N - 1` and not `f(N-1, R)`? | Prolog doesn't evaluate arguments. `N-1` stays the term `-(N,1)`, so `is` must compute it. |
| How does a "function" return a value? | Through an **extra argument**: `f(N, Result)`. Predicates are relations, not functions. |

### Database and commands
| Q | Short answer |
|---|---|
| How do you add a fact at run time? | `assert(F)` / `assertz(F)` adds at the end; `asserta(F)` adds at the front. |
| How do you remove a fact? | `retract(F)`. |
| What does `:- dynamic p/1.` do? | It declares that `p/1` **can be changed** at run time with assert and retract. |
| How do you load a file? | `?- consult('file.pl').` or `?- [file].` |
| How do you see more answers? | Press `;` after an answer. |
| How do you exit? | `?- halt.` |
| How do you compile to an executable? | `swipl -o name -c file.pro` |
| How do you debug? | `?- trace.` steps through each call, exit and fail. |
| How do you print? | `write(X)`, `nl` (newline), `format("~w~n", [X])`. |
| Common list predicates? | `member/2`, `append/3`, `length/2`, `reverse/2`, `nth0/3`. |

---

## 🧮 LISP (PicoLisp)

### Basics
| Q | Short answer |
|---|---|
| What does LISP stand for? | **LIS**t **P**rocessor (or Processing). |
| Who created it, and when? | **John McCarthy, MIT, 1958.** It is the second-oldest high-level language, after Fortran. PicoLisp is by Alexander Burger. |
| What paradigm? | **Functional** (and declarative). It is a classic **AI** language. |
| Data types in PicoLisp? | Only three: **numbers, symbols and lists (cells).** |
| What is an atom? | Something that **can't be split**: a number or a symbol. `NIL` is both an atom and a list. |
| What is a list? | A chain of **cells**: `(1 2 3)`. |
| What is an S-expression? | A **symbolic expression**: an atom, or a list in parentheses. Lisp code **and** data are both written as S-expressions. |
| What is a cell / cons cell? | A pair of two pointers: **CAR** and **CDR**. |
| What is CAR? | The **first element** of a list: `(car '(A B C))` gives `A`. |
| What is CDR? | The **rest of the list** after the first element: `(cdr '(A B C))` gives `(B C)`. |
| What is `(cdr '(A))`? | `NIL`, the empty list. |
| What does `cons` do? | It builds a new cell, putting an element **in front** of a list: `(cons 'Z '(A B))` gives `(Z A B)`. |
| What is a dotted pair? | A cell whose CDR is **not a list**: `(A . B)`. |
| What is box-and-arrow notation? | A drawing of cells. Each box has a left half (CAR) pointing to the element and a right half (CDR) pointing to the next box. The last CDR is NIL. |
| What is NIL? | It is **both the empty list and false.** |
| What is T? | **True.** Anything that isn't NIL also counts as true. |

### Evaluation
| Q | Short answer |
|---|---|
| What is prefix notation? | The **operator comes first**: `(+ 1 2)`, not `1 + 2`. No precedence rules are needed. |
| What is `(+ (* 2 3) 4)`? | **10**. |
| How is a list evaluated? | The **first element is the function** and the rest are its arguments. |
| How do a number and a symbol evaluate? | A number evaluates to **itself**; a symbol evaluates to its **value**. |
| What does quote `'` do? | It **stops evaluation**: `'(1 2 3)` is the list itself, not a call to the function `1`. |
| What does "code is data" (homoiconicity) mean? | Programs are written as **lists**, so a program can build and run other code. |
| Compiled or interpreted? | PicoLisp is a **pure interpreter**, with no compiler by design. |
| What is a REPL? | **Read–Eval–Print Loop**, the interactive prompt (`:` in PicoLisp). |
| What scoping does PicoLisp use? | **Dynamic (shallow) binding.** A variable's value comes from the most recent binding at run time. |
| Static vs dynamic scope? | Static (lexical) depends on **where the code is written** (C, Python). Dynamic depends on the **calling sequence at run time** (Lisp). |
| How is memory managed? | **Garbage collection**, which Lisp invented. |
| Big numbers? | Integers have **unlimited size** (bignums). There are no native floats; PicoLisp uses fixed-point (`*Scl`). |
| How do you write a comment? | `#` to the end of the line, or `#{ ... }#` for a block. |

### Functions you must know
| Q | Short answer |
|---|---|
| ⭐ What does `setq` do? | It **assigns values to variables (symbols)**: `(setq A 3 B 4)`. The name means "set quoted": the variable name isn't evaluated. |
| `setq` vs `set`? | `(setq A 3)` is the same as `(set 'A 3)`. With `set` you quote the name yourself. |
| How do you define a function? | `(de name (args) body)`, e.g. `(de sq (X) (* X X))`. |
| `de` in other Lisps? | `defun` (Common Lisp). |
| How do you write an if? | `(if cond then else)`. |
| What is `cond`? | A **multi-way if**: `(cond ((> N 0) 'pos) ((< N 0) 'neg) (T 'zero))`. The last clause, `T`, is the "else". |
| How do you loop? | `(for X (1 2 3) ...)`, `(while cond ...)`, `(do N ...)`. Recursion is also natural in Lisp. |
| What is `let`? | It makes a **local variable**: `(let X 5 (* X 2))`. |
| What does `prinl` do? | It prints its arguments, then a **newline**. |
| What does `read` do? | It reads **one expression from input**: `(setq N (read))`. |
| What does `list` do? | It makes a list from its arguments: `(list 1 2 3)` gives `(1 2 3)`. |
| What does `append` do? | It joins lists: `(append '(1 2) '(3))` gives `(1 2 3)`. |
| `cons` vs `list` vs `append`? | `cons` adds **one element** in front. `list` builds a **new list** from its arguments. `append` **joins** whole lists. |
| What does `mapcar` do? | It applies a function to **each element** and returns the list of results: `(mapcar '((X) (* X X)) (1 2 3))` gives `(1 4 9)`. |
| Other list functions? | `length`, `reverse`, `member`, `last`, `nth`, `car`, `cdr`. |
| How do you test for an atom? | `(atom X)` returns T if X is an atom. |
| What is a lambda in PicoLisp? | A function written as a quoted list: `'((X) (* X X))`. |
| What is a record structure? | Related fields stored together as an **association list**: `'((name . "Aadit") (id . 248))`, read with `(cdr (assoc 'name S))`. |
| What are property lists? | Values stored on a symbol: `(put 'Aadit 'id 248)`, then `(get 'Aadit 'id)`. |
| Factorial in Lisp? | `(de fact (N) (if (=0 N) 1 (* N (fact (dec N)))))` |
| How do you exit? | `(bye)` or Ctrl-D. |
| How do you run a file? | `pil file.l` |
| What is procedure abstraction? | Naming a computation with `de` so it can be used **by name** without knowing how it works inside. |

---

## 🔗 GENERAL / COMPARISON (could come up in any language)

| Q | Short answer |
|---|---|
| Compiler vs interpreter? | A compiler translates the **whole program** to machine code before it runs (C++). An interpreter executes **line by line** (PicoLisp). |
| Which is compiled, interpreted, or hybrid? | C++ is **compiled**, PicoLisp is **interpreted**, Python is **hybrid** (bytecode + VM), and SWI-Prolog compiles to VM code. |
| Static vs dynamic typing? | Static means types are checked at **compile time** (C++). Dynamic means at **run time** (Python, Prolog, Lisp). |
| Imperative vs declarative? | Imperative says **how** (C, Python). Declarative says **what** (Prolog is logic, Lisp is functional). |
| Which are AI languages? | **Lisp and Prolog.** |
| Recursion vs iteration? | Recursion: a function calls itself and uses stack frames. Iteration: loops, with constant stack. |
| What is tail recursion? | The recursive call is the **last action**, so the frame can be reused. Our `f(n)` is **not** tail recursive. |
| What is an activation record? | The **stack frame** for one call: parameters, locals and the return address. |
| What is garbage collection? | Automatic freeing of memory that is no longer used. Lisp introduced it. |
| Which languages have unlimited integers? | **Python, Prolog and PicoLisp.** |

---

## ⚡ Last-minute 10 (read these right before you walk in)

1. **Class:** a blueprint for objects (attributes + methods). An object is an instance of it.
2. **Multiple inheritance:** `class C(A, B)`, with the MRO searched left to right.
3. **How many children can a parent have:** unlimited (hierarchical inheritance).
4. **Dict:** key–value pairs, keys unique and immutable, O(1) lookup.
5. **Set:** unordered and unique; the empty set is `set()`, not `{}`.
6. **Deque:** a double-ended queue with O(1) at both ends (`popleft`).
7. **A Prolog program has** facts, rules and queries (facts and rules are clauses, forming the knowledge base).
8. **Fact:** always true, no body: `parent(tom, bob).`
9. **Unification:** make two terms identical by binding variables (same functor and arity).
10. **setq:** assigns a value to a variable: `(setq A 3 B 4)`.
