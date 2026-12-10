"""
REST API Example using Flask
============================

A simple but complete REST API demonstrating common patterns and best practices.

Endpoints:
  GET     /                   -> Welcome message
  GET     /health             -> Health check
  GET     /items              -> List all items
  POST    /items              -> Create a new item
  GET     /items/<item_id>    -> Get a specific item
  PUT     /items/<item_id>    -> Update an item
  DELETE  /items/<item_id>    -> Delete an item
  GET     /items?tag=<tag>    -> Filter items by tag

Data model:
  Each item has: id, name, description, price, tag (optional)

Run:
  1. pip install flask
  2. python rest_api_example.py
  3. Visit http://127.0.0.1:5000 in your browser or use curl/Postman
"""

from __future__ import annotations

from typing import Dict, List, Optional

from flask import Flask, jsonify, request

app = Flask(__name__)

# In-memory "database" for demonstration purposes
items: Dict[int, dict] = {
    1: {"id": 1, "name": "Laptop", "description": "Gaming laptop", "price": 999.99, "tag": "electronics"},
    2: {"id": 2, "name": "Mouse", "description": "Wireless mouse", "price": 29.99, "tag": "electronics"},
    3: {"id": 3, "name": "Coffee Mug", "description": "Ceramic coffee mug", "price": 9.99, "tag": "home"},
}


# --- Helper functions ---

def find_item(item_id: int) -> Optional[dict]:
    """Find an item by ID, returns None if not found."""
    return items.get(item_id)


def generate_id() -> int:
    """Generate a new unique ID for a new item."""
    if not items:
        return 1
    return max(item["id"] for item in items.values()) + 1


# --- Routes ---

@app.route("/", methods=["GET"])
def welcome():
    """Welcome endpoint - API info."""
    return jsonify({
        "message": "Welcome to the REST API Example",
        "version": "1.0.0",
        "endpoints": {
            "get_items": "GET /items",
            "create_item": "POST /items",
            "get_item": "GET /items/<id>",
            "update_item": "PUT /items/<id>",
            "delete_item": "DELETE /items/<id>",
            "health": "GET /health",
        }
    })


@app.route("/health", methods=["GET"])
def health_check():
    """Health check endpoint - useful for Docker/Kubernetes."""
    return jsonify({"status": "healthy", "service": "rest-api-example"})


@app.route("/items", methods=["GET"])
def list_items():
    """List all items, with optional tag filtering."""
    tag: Optional[str] = request.args.get("tag")
    result = list(items.values())

    if tag:
        result = [item for item in result if item.get("tag") == tag]

    return jsonify({"count": len(result), "items": result})


@app.route("/items", methods=["POST"])
def create_item():
    """Create a new item. Expects JSON: {name, description, price, tag?}"""
    data = request.get_json()

    if not data or not data.get("name"):
        return jsonify({"error": " 'name' is required"}), 400

    item_id = generate_id()
    new_item = {
        "id": item_id,
        "name": data["name"],
        "description": data.get("description", ""),
        "price": data.get("price", 0.0),
        "tag": data.get("tag"),
    }

    items[item_id] = new_item
    return jsonify(new_item), 201


@app.route("/items/<int:item_id>", methods=["GET"])
def get_item(item_id: int):
    """Get a specific item by ID."""
    item = find_item(item_id)
    if item is None:
        return jsonify({"error": f"Item {item_id} not found"}), 404
    return jsonify(item)


@app.route("/items/<int:item_id>", methods=["PUT"])
def update_item(item_id: int):
    """Update an existing item. Optional fields: name, description, price, tag."""
    item = find_item(item_id)
    if item is None:
        return jsonify({"error": f"Item {item_id} not found"}), 404

    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400

    item["name"] = data.get("name", item["name"])
    item["description"] = data.get("description", item["description"])
    item["price"] = data.get("price", item["price"])
    item["tag"] = data.get("tag", item["tag"])

    return jsonify(item)


@app.route("/items/<int:item_id>", methods=["DELETE"])
def delete_item(item_id: int):
    """Delete an item by ID."""
    item = find_item(item_id)
    if item is None:
        return jsonify({"error": f"Item {item_id} not found"}), 404

    del items[item_id]
    return jsonify({"message": f"Item {item_id} deleted successfully"}), 200


# --- Run the app ---

if __name__ == "__main__":
    # Flask's built-in dev server
    # Debug mode auto-reloads on code changes
    # Host 0.0.0.0 makes it accessible on your network
    app.run(host="0.0.0.0", port=5000, debug=True)