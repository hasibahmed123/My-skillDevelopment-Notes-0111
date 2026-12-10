"""
Quick test script for the REST API
Run this AFTER starting the server with: python rest_api_example.py

This script demonstrates all the endpoints using Python's requests library.
If you don't have requests installed: pip install requests
"""

import requests
import json

BASE_URL = "http://127.0.0.1:5000"


def test_welcome():
    resp = requests.get(f"{BASE_URL}/")
    print("=== GET ===")
    print(f"Status: {resp.status_code}")
    print(f"Body: {resp.json()}\n")


def test_health():
    resp = requests.get(f"{BASE_URL}/health")
    print(f"GET /health -> {resp.status_code}: {resp.json()}\n")


def test_list_items():
    resp = requests.get(f"{BASE_URL}/items")
    print(f"GET /items -> {resp.status_code}: {json.dumps(resp.json(), indent=2)}\n")


def test_list_items_by_tag():
    resp = requests.get(f"{BASE_URL}/items?tag=electronics")
    print(f"GET /items?tag=electronics -> {resp.status_code}: {json.dumps(resp.json(), indent=2)}\n")


def test_create_item():
    new_item = {"name": "Keyboard", "description": "Mechanical keyboard", "price": 79.99, "tag": "electronics"}
    resp = requests.post(f"{BASE_URL}/items", json=new_item)
    print(f"POST /items -> {resp.status_code}")
    print(f"Created: {resp.json()}\n")
    return resp.json()["id"]  # Return the new ID


def test_get_item(item_id: int):
    resp = requests.get(f"{BASE_URL}/items/{item_id}")
    print(f"GET /items/{item_id} -> {resp.status_code}: {resp.json()}\n")


def test_update_item(item_id: int):
    updated = {"name": "Keyboard Pro", "price": 99.99}
    resp = requests.put(f"{BASE_URL}/items/{item_id}", json=updated)
    print(f"PUT /items/{item_id} -> {resp.status_code}: {resp.json()}\n")


def test_delete_item(item_id: int):
    resp = requests.delete(f"{BASE_URL}/items/{item_id}")
    print(f"DELETE /items/{item_id} -> {resp.status_code}: {resp.json()}\n")


def test_get_nonexistent():
    resp = requests.get(f"{BASE_URL}/items/9999")
    print(f"GET /items/9999 (not found) -> {resp.status_code}: {resp.json()}\n")


if __name__ == "__main__":
    print("=" * 50)
    print("REST API Test Script")
    print("=" * 50 + "\n")

    test_welcome()
    test_health()
    test_list_items()

    print("--- Creating a new item ---")
    new_id = test_create_item()

    print("--- Retrieving items ---")
    test_get_item(new_id)
    test_list_items()

    print("--- Updating the item ---")
    test_update_item(new_id)

    print("--- Deleting the item ---")
    test_delete_item(new_id)

    print("--- Testing error cases ---")
    test_get_nonexistent()

    print("All tests complete!")