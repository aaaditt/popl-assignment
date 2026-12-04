# POPL Assignment - Problem 2 (PicoLisp) - Group 999
# f(n) = A*n^2 + B*n + C            for n = 0, 1, 2
# f(n) = D*f(n-1) + X + Y*f(n-2)    for n > 2
#
# Run: pil group999.l     (then press Ctrl-D to return to the shell)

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
