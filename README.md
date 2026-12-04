# POPL Assignment 2026 - Group 999

Two-member group, so Problems 1-4.

| Member | ID number |
|---|---|
| Member 1 | 2024A7PS0248U |
| Member 2 | 2024A7PS0286U |

| Problem | Language | File |
|---|---|---|
| 1. Coefficients A, B, C, D, X, Y | C++ | `group999.cpp` |
| 2. Recurrence f(n) | PicoLisp | `group999.l` |
| 3. Recurrence f(N, Result) | SWI-Prolog | `group999prolog.pro` |
| 4. Topological sort (Kahn's algorithm) | Python | `group999.py` + `input.txt` |

The algorithm, Big-O analysis, code and results for each problem are in [REPORT.md](REPORT.md).

> **Group number is a placeholder (999).** See [Renaming once we get our group number](#renaming-once-we-get-our-group-number).

---

## Running on the Linux server (172.16.22.64)

Copy the files to your account first (from your own machine):

```sh
scp group999.cpp group999.l group999prolog.pro group999.py input.txt <username>@172.16.22.64:~/
ssh <username>@172.16.22.64
```

Every program prints its execution time in the terminal.

### Problem 1 - C++

```sh
g++ -o group999 group999.cpp
./group999 > coefficients
cat coefficients
```

### Problem 2 - PicoLisp

```sh
pil group999.l
```

This prints f(0), f(1), f(2), f(4), f(7), f(9) and the execution time, then leaves you at the
PicoLisp prompt. You can try other values there, for example `(f 3)`. Press **Ctrl-D** to return
to the shell. To exit straight away instead, run `pil group999.l -bye`.

### Problem 3 - SWI-Prolog

```sh
swipl -o group999prolog -c group999prolog.pro
./group999prolog
```

To query interactively instead:

```sh
swipl
?- consult('group999prolog.pro').
?- f(9, R).
```

After `R = 358036` Prolog waits: press **Enter** to accept, or `;` to ask for more answers (it
answers `false.`, meaning there are none). Type `halt.` to exit.

### Problem 4 - Python

```sh
python3 group999.py < input.txt > output.txt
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
| `gcc -o group999 -c group999.cpp` | `-c` means *compile only, do not link*. It produces an object file, not a program: running it gives `Permission denied`. Plain `gcc` also does not link the C++ standard library. | `g++ -o group999 group999.cpp` |
| `group999 > coefficients` | The shell does not search the current directory for programs. | `./group999 > coefficients` |
| `picolisp group999.l` | Works on Debian, but `pil` is the standard launcher. | `pil group999.l` |
| `pl -o group999prolog -c group999prolog.pro` | `pl` is the old SWI-Prolog binary name. Modern installs call it `swipl` (there was no `pl` on Debian). | `swipl -o group999prolog -c group999prolog.pro` |
| `group999prolog` | Same `./` issue as C++. | `./group999prolog` |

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

---

## Renaming once we get our group number

All file names and headings use the placeholder number 999. Once the real number is assigned
(for example 42), run this from the project folder (on Linux, macOS, or Git Bash on Windows):

```sh
sh rename_group.sh 42
```

The script:
1. renames the four program files (`.cpp`, `.l`, `prolog.pro`, `.py`) to use the new number, and
2. updates the names inside the program files, this README, `REPORT.md` and `.gitignore`,
3. searches the folder for any old name it missed and prints a warning if it finds one.

Afterwards, recompile (the old binaries keep the old names) and commit the renamed files.

If you prefer to do it by hand: rename each file, then search every file for the placeholder
and replace it. That covers the header comments, the compile/run commands in the comments,
this README, `REPORT.md` and `.gitignore`.
