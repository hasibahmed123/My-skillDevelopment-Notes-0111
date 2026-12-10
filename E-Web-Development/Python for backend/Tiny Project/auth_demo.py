# Tiny Project - Authentication & Authorization Demo
# This file demonstrates basic auth concepts simply

# Authentication = "Who are you?" (verify identity)
# Authorization = "What can you do?" (permissions/roles)

import hashlib
import json


print("=== Authentication & Authorization Demo ===")


# 1. Password Hashing (Authentication)
print("\n=== 1. Password Hashing ===")


def hash_password(password):
    """Hash a password using SHA-256 (for demonstration only).
    In real applications, use bcrypt, argon2, or pbkdf2."""
    return hashlib.sha256(password.encode()).hexdigest()


def verify_password(stored_hash, provided_password):
    """Verify a password against a stored hash."""
    current_hash = hash_password(provided_password)
    return current_hash == stored_hash


# Example usage
plain_password = "secret123"
hashed = hash_password(plain_password)
print(f"Original password: {plain_password}")
print(f"Hashed password: {hashed[:20]}...")  # Show first 20 chars

# Verify
is_valid = verify_password(hashed, "secret123")
print(f"Verify 'secret123': {is_valid}")

is_invalid = verify_password(hashed, "wrongpassword")
print(f"Verify 'wrongpassword': {is_invalid}")


# 2. Simple Authentication System
print("\n=== 2. Simple Auth System ===")


class User:
    """Simple user class."""
    def __init__(self, user_id, username, password_hash, role="user"):
        self.id = user_id
        self.username = username
        self.password_hash = password_hash
        self.role = role


# In-memory user database
users_db = {
    1: User(1, "alice", hash_password("alice123"), "admin"),
    2: User(2, "bob", hash_password("bob123"), "user"),
    3: User(3, "charlie", hash_password("charlie123"), "user")
}


def authenticate(username, password):
    """Authenticate a user by username and password."""
    user = users_db.get(username_to_id(username))
    if user and verify_password(user.password_hash, password):
        return user
    return None


def username_to_id(username):
    """Helper to find user ID by username."""
    for user_id, user in users_db.items():
        if user.username == username:
            return user_id
    return None


# Test authentication
print("\n--- Authentication Tests ---")
logged_in_user = authenticate("alice", "alice123")
if logged_in_user:
    print(f"Login successful! Welcome, {logged_in_user.username}")
    print(f"Role: {logged_in_user.role}")
else:
    print("Login failed! Invalid credentials.")

# Test failed auth
logged_in_user = authenticate("alice", "wrongpassword")
if not logged_in_user:
    print("Login failed as expected with wrong password")


# 3. Authorization (Permissions)
print("\n=== 3. Authorization ===")


def check_permission(user, required_role):
    """Check if user has the required role."""
    if user is None:
        return False
    return user.role >= required_role  # Simplified role checking


# Define role hierarchy: admin > user
ROLE_LEVEL = {"user": 1, "admin": 2}


def check_permission_level(user, required_role):
    """Check if user's role level meets requirement."""
    if user is None:
        return False
    return ROLE_LEVEL.get(user.role, 0) >= ROLE_LEVEL.get(required_role, 0)


# Test authorization
print("\n--- Authorization Tests ---")
alice = authenticate("alice", "alice123")
bob = authenticate("bob", "bob123")

print(f"Alice (admin) can access admin panel: {check_permission_level(alice, 'admin')}")
print(f"Bob (user) can access admin panel: {check_permission_level(bob, 'admin')}")
print(f"Alice (admin) can edit content: {check_permission_level(alice, 'user')}")
print(f"Bob (user) can edit content: {check_permission_level(bob, 'user')}")


# 4. Token-based Auth (Conceptual)
print("\n=== 4. Token Concept ===")

# In real apps, after login, user receives a JWT token
# Token contains: user ID, roles, expiration time
# Client sends token in Authorization header for subsequent requests
# Server validates token on protected routes

print("Concept: After login, receive JWT token")
print("Concept: Include token: Authorization: Bearer <token>")
print("Concept: Server validates token before allowing access")


# 5. Flask-like decorator concept
print("\n=== 5. Protected Route Decorator ===")


def login_required(func):
    """Decorator to protect routes (simplified)."""
    def wrapper(*args, **kwargs):
        # In real Flask, check if 'user_id' in session
        # Here we just demonstrate the concept
        print("Checking authentication status...")
        # if 'user_id' not in session:
        #     return redirect('/login')
        return func(*args, **kwargs)
    return wrapper


@login_required
def protected_route():
    """A route that requires login."""
    return "This is a protected route - you are logged in!"


print(f"Protected route result: {protected_route()}")


print("\n--- Authentication & Authorization Complete ---")