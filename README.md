# POPL Assignment 2026 - Group 138

Two-member group, so Problems 1-4.

| Member | ID number | Section |
|---|---|---|
| Aadit Chandra | 2024A7PS0248U | L2 |
| Mohammed Fardeen | 2024A7PS0286U | L2 |

| Problem | Language | File |
|---|---|---|
| 1. Coefficients A, B, C, D, X, Y | C++ | `group138.cpp` |
| 2. Recurrence f(n) | PicoLisp | `group138.l` |
| 3. Recurrence f(N, Result) | SWI-Prolog | `group138prolog.pro` |
| 4. Topological sort (Kahn's algorithm) | Python | `group138.py` + `input.txt` |

The algorithm, Big-O analysis, code and results for each problem are in [REPORT.md](REPORT.md).

> **Group number: 138** (assigned; all files have been renamed from the old placeholder).

---

## Running on the Linux server (172.16.22.64)

> **Quick way:** copy the files plus `setup_on_server.sh`, then run `sh setup_on_server.sh`. It compiles and
> runs everything. Demo-day details: [DEMO_DAY.md](DEMO_DAY.md). Viva prep: [VIVA_PREP.md](VIVA_PREP.md).

Copy the files to your account first (from your own machine):

```sh
scp group138.cpp group138.l group138prolog.pro group138.py input.txt setup_on_server.sh <username>@172.16.22.64:~/
ssh <username>@172.16.22.64
```

Every program prints its execution time in the terminal.

### Problem 1 - C++

```sh
g++ -o group138 group138.cpp
./group138 > coefficients
cat coefficients
```

### Problem 2 - PicoLisp

```sh
pil group138.l
```

This prints f(0), f(1), f(2), f(4), f(7), f(9) and the execution time, then leaves you at the
PicoLisp prompt. You can try other values there, for example `(f 3)`. Press **Ctrl-D** to return
to the shell. To exit straight away instead, run `pil group138.l -bye`.

### Problem 3 - SWI-Prolog

```sh
swipl -o group138prolog -c group138prolog.pro
./group138prolog
```

To query interactively instead:

```sh
swipl
?- consult('group138prolog.pro').
?- f(9, R).
```

After `R = 358036` Prolog waits: press **Enter** to accept, or `;` to ask for more answers (it
answers `false.`, meaning there are none). Type `halt.` to exit.

### Problem 4 - Python

```sh
python3 group138.py < input.txt > output.txt
cat output.txt
```

The execution time is printed to **stderr**, so it appears in the terminal while `output.txt`
contains only the result.

---

## Corrections to the commands on page 3 of the PDF

Checked on Debian Linux (g++ 14.2, SWI-Prolog 9.2.9, PicoLisp, Python 3.13) inside Docker.
**Still to be confirmed on 172.16.22.64** (see the checklist below).

| PDF command | Problem | Use instead |
|---|---|---|
| `gcc -o group138 -c group138.cpp` | `-c` means *compile only, do not link*. It produces an object file, not a program: running it gives `Permission denied`. Plain `gcc` also does not link the C++ standard library. | `g++ -o group138 group138.cpp` |
| `group138 > coefficients` | The shell does not search the current directory for programs. | `./group138 > coefficients` |
| `picolisp group138.l` | Works on Debian, but `pil` is the standard launcher. | `pil group138.l` |
| `pl -o group138prolog -c group138prolog.pro` | `pl` is the old SWI-Prolog binary name. Modern installs call it `swipl` (there was no `pl` on Debian). | `swipl -o group138prolog -c group138prolog.pro` |
| `group138prolog` | Same `./` issue as C++. | `./group138prolog` |

The compiled Prolog program runs `main` on its own because of `:- initialization(main, main).` at the
end of the file.

### Checklist for the first login on the server

```sh
which g++ pil picolisp swipl pl python3
g++ --version; swipl --version; python3 --version
```

- If `swipl` is missing but `pl` exists, use `pl` in place of `swipl` in the commands above.
- If `pil` is missing but `picolisp` exists, use `picolisp`.
- Run all four programs and copy the execution times into the **Results** tables in `REPORT.md`.
