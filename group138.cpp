// POPL Assignment - Problem 1 (C++) - Group 138
// Computes coefficients A, B, C, D, X, Y from the sum of the ASCII values
// of every character in the ID numbers of all group members.
//
// Compile: g++ -o group138 group138.cpp
// Run:     ./group138 > coefficients
//          cat coefficients

#include <iostream>
#include <string>
#include <chrono>
using namespace std;

int main() {
    auto start = chrono::steady_clock::now();

    string ids[] = {"2024A7PS0248U", "2024A7PS0286U"};
    int count = 2;

    // Add up the ASCII value of every character of every ID
    int sum = 0;
    for (int i = 0; i < count; i++) {
        for (char ch : ids[i]) {
            sum += (int) ch;
        }
    }

    int A = sum % 4 + 1;
    int B = sum % 7 + 1;
    int C = sum % 8 + 1;
    int D = sum % 9 + 1;
    int X = sum % 10 + 1;
    int Y = sum % 6 + 1;

    auto end = chrono::steady_clock::now();
    auto micros = chrono::duration_cast<chrono::microseconds>(end - start).count();

    for (int i = 0; i < count; i++) {
        cout << "ID " << i + 1 << ": " << ids[i] << endl;
    }
    cout << "Sum of ASCII values = " << sum << endl;
    cout << "A = " << A << endl;
    cout << "B = " << B << endl;
    cout << "C = " << C << endl;
    cout << "D = " << D << endl;
    cout << "X = " << X << endl;
    cout << "Y = " << Y << endl;
    cout << "Execution time: " << micros << " microseconds" << endl;
    return 0;
}
