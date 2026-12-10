#!/bin/sh
# POPL Assignment - Group 138 - one-time setup on the 172.16.22.64 server.
#
# Run this ONCE in your own Linux account BEFORE the demo, from the folder
# that holds the program files:
#     sh setup_on_server.sh
#
# It checks which tools exist, compiles the C++ and Prolog executables,
# runs all four programs once, and prints the four names to tell the faculty.

cd "$(dirname "$0")" || exit 1

missing=0
for f in group138.cpp group138.l group138prolog.pro group138.py input.txt; do
    if [ ! -f "$f" ]; then echo "MISSING FILE: $f"; missing=1; fi
done
[ "$missing" = 1 ] && { echo "Copy the missing files here first."; exit 1; }

# Pick whichever launcher this server has
PROLOG=swipl; command -v swipl >/dev/null 2>&1 || PROLOG=pl
LISP=pil;     command -v pil   >/dev/null 2>&1 || LISP=picolisp

echo "=== Tools on this server ==="
for t in g++ swipl pl pil picolisp python3; do
    if command -v "$t" >/dev/null 2>&1; then echo "  found:   $t"; else echo "  missing: $t"; fi
done
echo "  using:   $PROLOG (Prolog), $LISP (PicoLisp)"

ok=""
fail=""

echo; echo "=== 1. C++  (g++ -o group138 group138.cpp; ./group138 > coefficients) ==="
if g++ -o group138 group138.cpp && ./group138 > coefficients; then
    cat coefficients; ok="$ok C++"
else
    fail="$fail C++"
fi

echo; echo "=== 2. PicoLisp  ($LISP group138.l) ==="
if $LISP group138.l -bye; then ok="$ok PicoLisp"; else fail="$fail PicoLisp"; fi

echo; echo "=== 3. Prolog  ($PROLOG -o group138prolog -c group138prolog.pro; ./group138prolog) ==="
if $PROLOG -o group138prolog -c group138prolog.pro >/dev/null 2>&1 && ./group138prolog; then
    ok="$ok Prolog"
else
    fail="$fail Prolog"
fi

echo; echo "=== 4. Python  (python3 group138.py < input.txt > output.txt) ==="
if python3 group138.py < input.txt > output.txt; then
    cat output.txt; ok="$ok Python"
else
    fail="$fail Python"
fi

echo
echo "=== Summary ==="
echo "  worked:$ok"
[ -n "$fail" ] && echo "  FAILED:$fail   <-- fix these before the demo"
echo
echo "Copy the 4 execution times above into REPORT.md."
echo
echo "Tell the faculty, in person:"
echo "  1) C++ executable:     group138      (run: ./group138 > coefficients; cat coefficients)"
echo "  2) PicoLisp file:      group138.l    (run: $LISP group138.l, then Ctrl-D)"
echo "  3) Prolog executable:  group138prolog (run: ./group138prolog)"
echo "  4) Python source:      group138.py   (run: python3 group138.py < input.txt > output.txt)"
