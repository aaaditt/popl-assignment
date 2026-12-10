#!/bin/sh
# POPL Assignment - Group 138 - run each program for a report screenshot.
#
# Usage (Linux, in a terminal you can see):   sh screenshot_run.sh
#
# It clears the screen, shows the commands and output of ONE problem, then
# waits silently. Take a screenshot of the terminal (Win+Shift+S on Windows),
# then press Enter for the next problem. Four screens in total.
# The same output is also saved as text in outputs/ (for the report).

cd "$(dirname "$0")" || exit 1
PROLOG=swipl; command -v swipl >/dev/null 2>&1 || PROLOG=pl
LISP=pil;     command -v pil   >/dev/null 2>&1 || LISP=picolisp
mkdir -p outputs

where() { pwd | sed "s|^$HOME|~|"; }
prompt() { printf '%s@%s:%s$ %s\n' "$(whoami)" "$(hostname)" "$(where)" "$1"; }
# run CMD [LOGFILE]: show a shell prompt with CMD, run it, and log its terminal output
run() {
    prompt "$1"
    if [ -n "$2" ]; then sh -c "$1" 2>&1 | tee -a "outputs/$2"; else sh -c "$1"; fi
}
wait_for_screenshot() { prompt ""; read _ignored; }

# Record where and with what the programs ran
{
    echo "Date:     $(date)"
    echo "Machine:  $(whoami)@$(hostname)"
    echo "System:   $(uname -a)"
    echo "g++:      $(g++ --version 2>/dev/null | head -1)"
    echo "Prolog:   $($PROLOG --version 2>/dev/null | head -1)"
    echo "PicoLisp: $(command -v $LISP)"
    echo "Python:   $(python3 --version 2>&1)"
} > outputs/environment.txt
rm -f outputs/1_cpp.txt outputs/2_picolisp.txt outputs/3_prolog.txt outputs/4_python.txt

clear
run "g++ -o group138 group138.cpp"
run "./group138 > coefficients"
run "cat coefficients" 1_cpp.txt
wait_for_screenshot

clear
run "$LISP group138.l -bye" 2_picolisp.txt
wait_for_screenshot

clear
run "$PROLOG -o group138prolog -c group138prolog.pro"
run "./group138prolog" 3_prolog.txt
wait_for_screenshot

clear
run "python3 group138.py < input.txt > output.txt" 4_python.txt
run "cat output.txt" 4_python.txt
wait_for_screenshot

clear
echo "Done. Text copies of all four outputs are in outputs/:"
ls -1 outputs
