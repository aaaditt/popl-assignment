# Running the programs on your laptop with Docker

The lab server runs Ubuntu 22.04. Your Windows laptop doesn't have `g++`, `swipl` or `pil`.
Docker gives you a throwaway Ubuntu 22.04 with the same tools, so you can compile and run
all four programs locally.

> Use this to **check that the programs work**. Don't use these timings in the report:
> the report has the server's timings (see `outputs/RUN_NOTES.md`).

---

## 1. Start Docker Desktop

Open **Docker Desktop** from the Start menu and wait until it says *Engine running*.

## 2. Open an Ubuntu container on this folder (PowerShell)

```powershell
docker run -it --rm -v "C:\Aadit\BITS\3yrsem1\popl\popl-assignment:/work" -w /work ubuntu:22.04 bash
```

- `-v ...:/work` makes this folder appear as `/work` inside the container, so it sees your files.
- `--rm` deletes the container when you `exit`. Your files are kept; only the installed tools are lost.

## 3. Install the tools (inside the container, every time)

```bash
apt update && apt install -y g++ swi-prolog-nox picolisp python3
```

---

## 4. Run each problem

All commands run **inside the container**, in `/work`.

### Problem 1: C++ (`group138.cpp`)

```bash
g++ -o group138 group138.cpp
./group138 > coefficients
cat coefficients
```

### Problem 2: PicoLisp (`group138.l`)

```bash
pil group138.l -bye
```

### Problem 3: SWI-Prolog (`group138prolog.pro`)

```bash
swipl -o group138prolog -c group138prolog.pro
./group138prolog
```

### Problem 4: Python (`group138.py`)

```bash
python3 group138.py < input.txt > output.txt
cat output.txt
```

### Or run all four at once

```bash
sh setup_on_server.sh
```

It compiles everything, runs all four programs and prints a **worked / FAILED** summary at the end.

## 5. Leave

```bash
exit
```

---

## Notes

- **Problem 4 also runs on plain Windows**, without Docker: `python group138.py < input.txt`
- Running the programs creates `group138`, `group138prolog`, `coefficients` and `output.txt` in this
  folder. These are Linux files and are already in `.gitignore`, so git ignores them.
  Delete them whenever you like.
- **If you get "docker: command not found" or "cannot connect to the Docker daemon"**, Docker Desktop
  isn't running. Go back to step 1.
- The first `docker run` downloads the Ubuntu image (~30 MB). Later runs start instantly.
