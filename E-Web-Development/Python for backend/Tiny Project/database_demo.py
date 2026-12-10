# Tiny Project - Database Integration Demo
# This file demonstrates database concepts with SQLite (built-in)

# SQLite is a lightweight disk-based database
# No separate server process required - great for learning

import sqlite3
from sqlite3 import Error


print("=== SQLite Database Demo ===")


# 1. Connect to Database
print("\n=== 1. Database Connection ===")


def create_connection():
    """Create a database connection to SQLite database."""
    connection = None
    try:
        # Create database file (or connect if exists)
        connection = sqlite3.connect("tiny_project.db")
        print("Successfully connected to SQLite database")
        return connection
    except Error as e:
        print(f"Error connecting to database: {e}")
    return connection


# 2. Create Table
print("\n=== 2. Create Table ===")


def create_table(connection):
    """Create a table for storing users."""
    try:
        cursor = connection.cursor()
        create_table_query = """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        """
        cursor.execute(create_table_query)
        connection.commit()
        print("Table 'users' created successfully")
    except Error as e:
        print(f"Error creating table: {e}")


# 3. INSERT data
print("\n=== 3. Insert Data ===")


def insert_user(connection, username, email):
    """Insert a new user into the users table."""
    try:
        cursor = connection.cursor()
        insert_query = """
        INSERT INTO users (username, email) VALUES (?, ?);
        """
        cursor.execute(insert_query, (username, email))
        connection.commit()
        print(f"User '{username}' inserted successfully")
        return cursor.lastrowid  # Return the ID of the new row
    except Error as e:
        print(f"Error inserting user: {e}")
        return None


# 4. READ data
print("\n=== 4. Read Data ===")


def get_all_users(connection):
    """Query all users from the users table."""
    try:
        cursor = connection.cursor()
        select_query = "SELECT id, username, email, created_at FROM users;"
        cursor.execute(select_query)
        rows = cursor.fetchall()
        
        print(f"Total users: {len(rows)}")
        for row in rows:
            print(f"ID: {row[0]}, Username: {row[1]}, Email: {row[2]}, Joined: {row[3]}")
        return rows
    except Error as e:
        print(f"Error reading users: {e}")
        return []


def get_user_by_id(connection, user_id):
    """Query a single user by ID."""
    try:
        cursor = connection.cursor()
        select_query = "SELECT id, username, email FROM users WHERE id = ?;"
        cursor.execute(select_query, (user_id,))
        row = cursor.fetchone()
        
        if row:
            print(f"Found user: ID={row[0]}, Username={row[1]}, Email={row[2]}")
            return row
        else:
            print(f"No user found with ID {user_id}")
            return None
    except Error as e:
        print(f"Error fetching user: {e}")
        return None


# 5. UPDATE data
print("\n=== 5. Update Data ===")


def update_user_email(connection, user_id, new_email):
    """Update a user's email."""
    try:
        cursor = connection.cursor()
        update_query = """
        UPDATE users SET email = ? WHERE id = ?;
        """
        cursor.execute(update_query, (new_email, user_id))
        connection.commit()
        print(f"User {user_id} email updated to {new_email}")
        return cursor.rowcount  # Number of rows affected
    except Error as e:
        print(f"Error updating user: {e}")
        return 0


# 6. DELETE data
print("\n=== 6. Delete Data ===")


def delete_user(connection, user_id):
    """Delete a user from the table."""
    try:
        cursor = connection.cursor()
        delete_query = "DELETE FROM users WHERE id = ?;"
        cursor.execute(delete_query, (user_id,))
        connection.commit()
        print(f"User {user_id} deleted successfully")
        return cursor.rowcount
    except Error as e:
        print(f"Error deleting user: {e}")
        return 0


# 7. Using the database functions
print("\n=== 7. Demonstration ===")


def main():
    # Create connection
    conn = create_connection()
    
    if conn:
        # Create table
        create_table(conn)
        
        # Insert sample users
        print("\n--- Inserting Users ---")
        insert_user(conn, "alice", "alice@example.com")
        insert_user(conn, "bob", "bob@example.com")
        insert_user(conn, "charlie", "charlie@example.com")
        
        # Read all users
        print("\n--- All Users ---")
        get_all_users(conn)
        
        # Read specific user
        print("\n--- Get User by ID (2) ---")
        get_user_by_id(conn, 2)
        
        # Update user
        print("\n--- Update User Email ---")
        update_user_email(conn, 1, "alice_new@example.com")
        
        # Read again to verify
        print("\n--- Get User by ID (1) After Update ---")
        get_user_by_id(conn, 1)
        
        # Delete user
        print("\n--- Delete User ---")
        delete_user(conn, 3)
        
        # Show remaining users
        print("\n--- Remaining Users ---")
        get_all_users(conn)
        
        # Close connection
        conn.close()
        print("\nDatabase connection closed.")


if __name__ == "__main__":
    main()


print("\n--- Database Integration Complete ---")