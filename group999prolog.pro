% POPL Assignment - Problem 3 (SWI-Prolog) - Group 999
% f(n) = A*n^2 + B*n + C            for n = 0, 1, 2
% f(n) = D*f(n-1) + X + Y*f(n-2)    for n > 2
%
% Compile: swipl -o group999prolog -c group999prolog.pro
% Run:     ./group999prolog

% Coefficients from Problem 1 (ASCII sum = 1550)
coeff(a, 3).
coeff(b, 4).
coeff(c, 7).
coeff(d, 3).
coeff(x, 1).
coeff(y, 3).

% Base case: n = 0, 1, 2
f(N, Result) :-
    N >= 0, N =< 2,
    coeff(a, A), coeff(b, B), coeff(c, C),
    Result is A*N*N + B*N + C.

% Recursive case: n > 2
f(N, Result) :-
    N > 2,
    N1 is N - 1,
    N2 is N - 2,
    f(N1, R1),
    f(N2, R2),
    coeff(d, D), coeff(x, X), coeff(y, Y),
    Result is D*R1 + X + Y*R2.

% Print f(N) for every N in the list
print_all([]).
print_all([N|Rest]) :-
    f(N, R),
    format("f(~w) = ~w~n", [N, R]),
    print_all(Rest).

main :-
    get_time(Start),
    print_all([0, 1, 2, 4, 7, 9]),
    get_time(End),
    Micros is round((End - Start) * 1000000),
    format("Execution time: ~w microseconds~n", [Micros]).

:- initialization(main, main).
