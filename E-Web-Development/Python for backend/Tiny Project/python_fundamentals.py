# Tiny Project - Python Fundamentals
# This file covers Python basics for backend development

# 1. Data Types and Collections
print("=== Python Data Types ===")

# String operations
name = "Backend Developer"
print(f"Hello, {name}")

# List operations - mutable
numbers = [1, 2, 3, 4, 5]
numbers.append(6)  # Add item
print(f"List after append: {numbers}")

# Tuple operations - immutable
coordinates = (10, 20)
# coordinates[0] = 15  # This would cause error - tuples are immutable

# Dictionary operations - key-value pairs
user = {"id": 1, "name": "Alice", "role": "admin"}
print(f"User role: {user['role']}")

# Set operations - unique values
unique_ids = {1, 2, 3, 2, 1}  # Duplicates are removed
print(f"Unique IDs: {unique_ids}")

# 2. Control Structures
print("\n=== Control Structures ===")

# If-elif-else
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
print(f"Grade: {grade}")

# For loop - iterate over list
for num in numbers:
    print(f"Number: {num}")

# While loop
count = 0
while count < 3:
    print(f"Count: {count}")
    count += 1

# 3. Functions
print("\n=== Functions ===")


def greet(name="User"):
    """Simple function to greet someone."""
    return f"Hello, {name}!"

print(greet("Alice"))
print(greet())  # Uses default parameter


def add(a, b):
    """Add two numbers and return result."""
    return a + b


result = add(5, 3)
print(f"5 + 3 = {result}")


# 4. Modules and Importing
print("\n=== Modules ===")


# Import math module for calculations
import math

print(f"Pi value: {math.pi}")
print(f"Square root of 16: {math.sqrt(16)}")

# 5. Error Handling
print("\n=== Error Handling ===")


try:
    # This might cause an error
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")
finally:
    print("This always runs")

print("\n--- Python Fundamentals Complete ---")