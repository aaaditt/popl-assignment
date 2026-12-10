# Running the programs for the report screenshots (for a helper)

**For the helper:** thanks for doing this! It takes about 15 minutes. An AI agent (Antigravity) does the
setup and the git work. You only need to: type the server password if asked, and **take 4 screenshots**
when the agent tells you to.

## Before you start
1. Accept the GitHub invite to `aaaditt/popl-assignment` (check your email or github.com/notifications).
2. Open **Antigravity** and open the agent chat.
3. Copy **everything inside the box below** and paste it into the agent.

When the agent asks you to take screenshots: press **Win + Shift + S** (on Windows; on Mac, **Cmd + Shift + 4**),
drag over the terminal so the commands and output are visible, and the image saves to
`Pictures\Screenshots` automatically. Then press **Enter** in the terminal for the next program. There
are 4 screens. After that, tell the agent "done" and it does the rest.

---

## The prompt (paste all of this into Antigravity)

````text
You are helping a student run their university assignment programs so that screenshots and real
execution times can be collected for their report. Work carefully and do NOT change any source code.

REPOSITORY: https://github.com/aaaditt/popl-assignment  (private; I have collaborator access)
SERVER (preferred): 172.16.22.64, SSH username: <SERVER_USERNAME>

STEP 1: Get the code
- Clone the repository (or `git pull` if it is already cloned) and open it.
- Read README.md, DEMO_DAY.md and screenshot_run.sh to understand the project. It has 4 programs:
  group138.cpp (C++), group138.l (PicoLisp), group138prolog.pro (SWI-Prolog), group138.py (Python 3)
  plus input.txt.
- DO NOT edit group138.cpp, group138.l, group138prolog.pro, group138.py, input.txt, REPORT.md or any
  other existing file. You only ADD files under outputs/.

STEP 2: Choose where to run (in this order of preference)
A) The Linux server 172.16.22.64 over SSH. Try `ssh <SERVER_USERNAME>@172.16.22.64` in a VISIBLE
   terminal. If it asks for a password, STOP and ask me to type it myself. Never ask me to tell you the
   password, and never store it anywhere. If the server is unreachable within ~20 seconds, or the
   account is locked, go to B.
   On the server: make a folder ~/popl138, copy into it group138.cpp, group138.l, group138prolog.pro,
   group138.py, input.txt, setup_on_server.sh and screenshot_run.sh (use scp from the local clone).
B) A local Linux environment: native Linux, or WSL if it is already installed. Install the tools if
   missing: `sudo apt-get install -y g++ swi-prolog-nox picolisp python3` (ask me if sudo needs a
   password).
C) Docker, if it is installed and running: `docker run -it --rm -v "<repo path>:/src" -w /src debian:trixie bash`,
   then inside it: `apt-get update && apt-get install -y g++ swi-prolog-nox picolisp python3`, and work
   directly in /src (the repo), so outputs/ is created straight in the local clone.
For B and C, run in the repository folder itself. The compiled files it creates are already in
.gitignore.
If none of A/B/C works, stop and tell me exactly what failed.

STEP 3: Verify first (no screenshots yet)
- In the chosen environment, in the folder with the files, run:  sh setup_on_server.sh
- It must end with "worked: C++ PicoLisp Prolog Python". Check that the outputs are:
    C++:      Sum of ASCII values = 1550, A = 3, B = 4, C = 7, D = 3, X = 1, Y = 3
    PicoLisp and Prolog:  f(0) = 7, f(1) = 14, f(2) = 27, f(4) = 454, f(7) = 24910, f(9) = 358036
    Python:   last line "Prog --> Math --> DB --> DSA --> Calc --> Web --> Arch --> OS --> Net --> Cap"
- If anything fails or differs, STOP and report the exact error. Do not try to "fix" the programs.

STEP 4: Screenshot run (I take the screenshots)
- Make the terminal large and readable (maximise it; font big enough), then in the same folder run:
      sh screenshot_run.sh
  It shows ONE program at a time and then waits silently at a shell prompt.
- Before you start it, tell me: "Take a screenshot of the terminal now, then press Enter." The script
  needs Enter 4 times (C++, PicoLisp, Prolog, Python). Wait for me to say "done".
- The script also saves text copies to outputs/ (environment.txt, 1_cpp.txt, 2_picolisp.txt,
  3_prolog.txt, 4_python.txt) in the folder where it ran.

STEP 5: Collect everything into the local repository clone
- Create outputs/screenshots/ in the local clone. Find my 4 newest screenshots (on Windows usually
  %USERPROFILE%\Pictures\Screenshots, newest files by time) and copy them there, renamed in order to:
      1_cpp.png  2_picolisp.png  3_prolog.png  4_python.png
  Open each image to check it shows the right program; if one is wrong or unreadable, tell me so I can
  retake it (rerun the script).
- Copy the text files from the run folder into the local clone's outputs/ folder
  (if it ran on the server: `scp <SERVER_USERNAME>@172.16.22.64:~/popl138/outputs/* outputs/`;
  for B or C they are already in the clone's outputs/).
- Write outputs/RUN_NOTES.md with: where it ran (server / WSL / Docker), date and time, and the 4
  "Execution time" lines exactly as printed.

STEP 6: Commit and push ONLY the outputs folder
    git add outputs
    git status          # must show ONLY files under outputs/ (no executables, no other changes)
    git commit -m "Add program outputs and screenshots for the report"
    git push
- If push is rejected, run `git pull --rebase` then `git push` again. Do not force-push.
- Finish by telling me the commit hash and listing the files you pushed.
````

---

## After it's pushed (for Aadit)
Tell Claude "the screenshots are pushed". Claude will pull, put the screenshots and times into the Word
report, and finish the remaining steps.
