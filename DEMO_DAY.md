# Demo Day: Group 138 (POPL Assignment)

Read this before the demo. The theory for the viva is in **[VIVA_PREP.md](VIVA_PREP.md)**.

---

## ⚠️ LATEST (faculty email, Fri 11 Dec 2026). This replaces the older instructions below

**Worth 30 marks. FINAL DEADLINE: Tuesday 15 Dec 2026.** No demo or viva after that.

### Where and when: Lab 108
| Day | Hours |
|---|---|
| **Fri 11 Dec (today)** | 3rd hour onwards, until **2:30 PM** |
| Mon 14 Dec | Hours 2, 3, 4, 5, 6, 7 |
| Tue 15 Dec (last day) | Hours 3, 4, 5, 8, 9 |

If she isn't in the lab, **email her** and she will come. She wants students to go **starting today**.

### What actually happens (simpler than we thought)
1. **You only give your student ID.** You don't demo, explain or present code, and you don't say file names.
2. She opens **your account** through the server's **admin account**, runs your programs and
   checks the outputs. So **the files must already be compiled in YOUR account**
   (`group138`, `group138prolog`, `group138.l`, `group138.py`, `input.txt`).
   Each of us is evaluated on our own ID, so **both accounts need the files.**
3. **4-minute individual viva** with **4 basic theory questions** on **Prolog, Python and Lisp**,
   **from the lecture PPTs**. These are not about our code, so study the theory in VIVA_PREP.md
   (§1–§3, §5b, §6).
4. **After** the evaluation, upload the report to LMS.

### Before going to Lab 108
- [ ] Aadit's account (2024A7PS0248U): files present and compiled (already done in the 10 Dec run)
- [ ] Fardeen's account (2024A7PS0286U): copy the files, then run `sh setup_on_server.sh`
- [ ] Go through VIVA_PREP.md §6 rapid-fire once
- [ ] After the viva: upload `Group138_POPL_Report.docx` (or its PDF) to LMS

---

## What the instructor's message means

> *"YOUR FACULTY WILL do LOGIN for you and see DEMO during DEC 7 to DEC 11. TELL your faculty the
> following details during demo, in person … Faculty will RUN your code and view output (3 minutes).
> Immediately finish individual VIVA (3 minutes) … Report Evaluation will be done separately from
> assignment submission folder."*

| What | In plain words |
|---|---|
| **"Faculty will do LOGIN for you"** | The faculty logs in to **your account** on the Linux server `172.16.22.64`, so **the files must already be there and compiled**. You don't type anything; they do. |
| **"Tell your faculty the following details, in person"** | You **say** four file names out loud (the card below). Don't email or message them. |
| **"Faculty will RUN your code and view output (3 minutes)"** | They run the four programs and check the output and execution times. You have 3 minutes for all four. |
| **"Individual VIVA (3 minutes)"** | Straight after the run, **each of you separately** gets 3 minutes of theory questions on **PicoLisp, SWI-Prolog and Python**. Both of you must know everything. |
| **"Report evaluation done separately from assignment submission folder"** | The report (algorithm, code, complexity) is **not** marked at the demo. It is marked from what you upload to the **submission folder on LMS**, so it must be uploaded. |

### Timeline on the day
```
You arrive → say the 4 names → faculty logs in and runs the 4 programs (3 min)
           → viva: Aadit (3 min) → viva: Fardeen (3 min) → done
```

---

## 🗣️ The 4 names to say (memorise this card)

| # | What the faculty asked for | Say this | How it runs |
|---|---|---|---|
| 1 | Name of the **C++ executable** program | **`group138`** | `./group138 > coefficients` then `cat coefficients` |
| 2 | Name of the **PicoLisp file** | **`group138.l`** | `pil group138.l` (then Ctrl-D) |
| 3 | Name of the **executable Prolog** program | **`group138prolog`** | `./group138prolog` |
| 4 | Name of the **Python source** program | **`group138.py`** | `python3 group138.py < input.txt > output.txt` then `cat output.txt` |

> The message writes "GNO.l" and "GNO.py", where GNO = group number. We follow the PDF's naming
> (`group999.l` → `group138.l`). If the faculty asks why it isn't `138.l`, say the PDF itself uses
> `group999.l`. If they insist, copy the files on the spot: `cp group138.l 138.l` and so on.

Items 1 and 3 are **executables**, meaning already compiled. That is why you must compile them
**before** the demo (next section).

---

## ✅ Before the demo: set up the server (do this today)

The faculty may log in to **either** of your accounts, so **set up both accounts**.

### 1. Copy the files to the server
From your laptop (Git Bash or PowerShell, on the campus network):
```sh
scp group138.cpp group138.l group138prolog.pro group138.py input.txt setup_on_server.sh <username>@172.16.22.64:~/
```
If `scp` doesn't work, log in to the server, open each file with `nano group138.cpp` and paste the
contents in (Ctrl-O to save, Ctrl-X to exit). Do the same for all 6 files.

### 2. Run the setup script once
```sh
ssh <username>@172.16.22.64
sh setup_on_server.sh
```
The script:
- checks which tools the server has (`swipl` or `pl`, `pil` or `picolisp`),
- **compiles** `group138` (C++) and `group138prolog` (Prolog),
- runs all four programs and shows their output,
- prints a summary saying which programs worked, plus the four names card.

It ends with `worked: C++ PicoLisp Prolog Python`. If anything says **FAILED**, see *Troubleshooting* below.

### 3. Record the execution times
Copy the four "Execution time" lines into the **"Server 172.16.22.64"** rows of `REPORT.md`.

### 4. Leave the files there
Don't delete anything. In particular, the compiled `group138` and `group138prolog` must still be there
on demo day.

---

## What the faculty will see (expected output)

**1. C++**: `cat coefficients`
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
Execution time: ... microseconds
```

**2. PicoLisp** and **3. Prolog** (identical output)
```
f(0) = 7
f(1) = 14
f(2) = 27
f(4) = 454
f(7) = 24910
f(9) = 358036
Execution time: ... microseconds
```
PicoLisp then stays at its `:` prompt. Tell the faculty: **"press Ctrl-D to return to the shell"**
(the PDF says this too).

**4. Python**: the execution time appears **in the terminal**, and `cat output.txt` ends with
```
Final Linear Topological Order String:
Prog --> Math --> DB --> DSA --> Calc --> Web --> Arch --> OS --> Net --> Cap
```

### Things the faculty might ask during the run

| Question | Answer |
|---|---|
| *"Your order differs from the PDF's."* | "The PDF calls its order *one possible* valid ordering. A DAG can have many valid orders. Ours comes from a FIFO queue in input order, and we checked that every one of the 17 edges goes forward." |
| *"Where is the execution time for Python?"* | "We print it to **stderr**, so it shows in the terminal and `output.txt` holds only the result." |
| *"Your C++ compile command differs from the PDF."* | "The PDF's `gcc -o group999 -c` uses `-c`, which compiles without linking, so it produces no runnable program. Plain `gcc` also doesn't link the C++ library. So we used `g++ -o group138 group138.cpp`." |
| *"Why `./` in front?"* | "The shell doesn't search the current directory, so `./` gives the path." |
| *"Why are the times different on each run?"* | "They depend on system load, caching and the first-time loading of the runtime (Prolog especially)." |
| *"Where did A, B, C, D, X, Y come from?"* | "The sum of the ASCII codes of both ID numbers is 1550. Then A = 1550 % 4 + 1 = 3, and so on." |

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---|---|
| `swipl: command not found` | The script uses `pl` automatically. By hand: `pl -o group138prolog -c group138prolog.pro` |
| `pil: command not found` | The script uses `picolisp` automatically. By hand: `picolisp group138.l` |
| `Permission denied` running `./group138` | `chmod +x group138 group138prolog` |
| `./group138prolog` complains about a missing `swipl` | Recompile on the server itself. Never copy an executable built on another machine. |
| Python: `FileNotFoundError` or empty output | Make sure `input.txt` is in the same folder, and run with `< input.txt` |
| `$'\r': command not found` when running the script | The file got Windows line endings. Run `sed -i 's/\r$//' setup_on_server.sh` and run it again |
| Can't log in or the server is unreachable | Be on the campus network or Wi-Fi. Tell the faculty in advance if your account doesn't work. |

---

## 📤 The report: LMS submission folder

The report is marked **separately**, from the LMS submission folder. It must be a **document**, in
the same format as the sample from another group (title page, then for each problem: question, ALGORITHM, TIME
COMPLEXITY with a table, CODE, OUTPUT screenshot).

**`Group138_POPL_Report.docx`** is that report. It is generated by `report/build_report.js`, which reads
the code straight from the program files and the screenshots from `outputs/screenshots/`. Still to do:
1. **Screenshots:** a helper runs the programs using [FRIEND_PROMPT.md](FRIEND_PROMPT.md) and pushes `outputs/`.
2. **Names, sections and date:** fill in the `MEMBERS` and `SUBMITTED_ON` settings at the top of
   `report/build_report.js` (they show in yellow in the document until then).
3. Rebuild: `cd report && npm install && node build_report.js`. Check it, and optionally export it to PDF.
4. Upload it to the POPL assignment submission on LMS. **Only one of you** needs to upload it, unless LMS
   says otherwise.

For each problem the report needs: **Algorithm ✅, Time Complexity (Big-O) ✅, Code ✅, Execution time ⏳**
(only the server timings are still missing).

---

## Final checklist

- [ ] Files copied to **Aadit's** server account, and `sh setup_on_server.sh` → all 4 worked
- [ ] Files copied to **Fardeen's** server account, and `sh setup_on_server.sh` → all 4 worked
- [ ] Server times copied into `REPORT.md`
- [ ] Names added to `REPORT.md`, exported to PDF, **uploaded to LMS**
- [ ] Both of us can say the 4 names without looking
- [ ] Both of us have gone through [VIVA_PREP.md](VIVA_PREP.md), especially the "rapid-fire" section
- [ ] Demo slot known, and we are at the lab on time
