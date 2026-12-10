"""
Simple CLI Calculator
---------------------
Features:
- Addition, Subtraction, Multiplication, Division
- Calculation history
- Clear history
- Division-by-zero protection
- Loop until user chooses to exit
"""

from __future__ import annotations

from typing import List


class Calculator:
    """A basic calculator that keeps a history of operations."""

    def __init__(self) -> None:
        self.history: List[str] = []

    def add(self, a: float, b: float) -> float:
        result = a + b
        self._record(f"{a} + {b} = {result}")
        return result

    def subtract(self, a: float, b: float) -> float:
        result = a - b
        self._record(f"{a} - {b} = {result}")
        return result

    def multiply(self, a: float, b: float) -> float:
        result = a * b
        self._record(f"{a} * {b} = {result}")
        return result

    def divide(self, a: float, b: float) -> float | str:
        if b == 0:
            error_msg = "Error: Cannot divide by zero"
            self._record(f"{a} / {b} = {error_msg}")
            return error_msg
        result = a / b
        self._record(f"{a} / {b} = {result}")
        return result

    def _record(self, entry: str) -> None:
        self.history.append(entry)

    def show_history(self) -> None:
        if not self.history:
            print("\nNo calculations yet.")
        else:
            print("\n--- Calculation History ---")
            for i, entry in enumerate(self.history, start=1):
                print(f"{i}. {entry}")
            print("---------------------------\n")

    def clear_history(self) -> None:
        self.history.clear()
        print("\nHistory cleared.\n")


def get_number(prompt: str) -> float:
    """Prompt the user until a valid number is entered."""
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print("Invalid input. Please enter a valid number.")


def display_menu() -> None:
    print("\n=== Python Calculator ===")
    print("1. Add")
    print("2. Subtract")
    print("3. Multiply")
    print("4. Divide")
    print("5. View History")
    print("6. Clear History")
    print("7. Exit")
    print("=========================")


def main() -> None:
    calc = Calculator()

    while True:
        display_menu()
        choice = input("Choose an option (1-7): ").strip()

        if choice == "1":
            a = get_number("Enter first number: ")
            b = get_number("Enter second number: ")
            print(f"Result: {calc.add(a, b)}\n")

        elif choice == "2":
            a = get_number("Enter first number: ")
            b = get_number("Enter second number: ")
            print(f"Result: {calc.subtract(a, b)}\n")

        elif choice == "3":
            a = get_number("Enter first number: ")
            b = get_number("Enter second number: ")
            print(f"Result: {calc.multiply(a, b)}\n")

        elif choice == "4":
            a = get_number("Enter first number: ")
            b = get_number("Enter second number: ")
            print(f"Result: {calc.divide(a, b)}\n")

        elif choice == "5":
            calc.show_history()

        elif choice == "6":
            calc.clear_history()

        elif choice == "7":
            print("Goodbye!")
            break

        else:
            print("Invalid choice. Please select 1-7.\n")


if __name__ == "__main__":
    main()