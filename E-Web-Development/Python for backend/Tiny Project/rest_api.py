# Tiny Project - REST API Basics
# This file demonstrates REST API architecture concepts

# REST (Representational State Transfer) architectural style
# Uses standard HTTP methods for CRUD operations

from flask import Flask, request, jsonify

# Create Flask app for demo
app = Flask(__name__)

# In-memory "database" for demonstration
items = [
    {"id": 1, "name": "Laptop", "price": 999},
    {"id": 2, "name": "Mouse", "price": 25},
    {"id": 3, "name": "Keyboard", "price": 75}
]


# 1. GET - Retrieve resources
print("=== GET Requests ===")


@app.route("/api/items", methods=["GET"])
def get_items():
    """GET all items - safe and idempotent."""
    return jsonify({
        "status": "success",
        "count": len(items),
        "data": items
    })


@app.route("/api/items/<int:item_id>", methods=["GET"])
def get_item(item_id):
    """GET single item by ID."""
    # Find item in our "database"
    item = next((i for i in items if i["id"] == item_id), None)
    if item:
        return jsonify({"status": "success", "data": item})
    else:
        return jsonify({
            "status": "error",
            "message": "Item not found"
        }), 404


# 2. POST - Create resource
print("\n=== POST Requests ===")


@app.route("/api/items", methods=["POST"])
def create_item():
    """POST - Create a new item."""
    data = request.get_json()  # Get JSON from request body
    
    if not data or not "name" in data or not "price" in data:
        return jsonify({
            "status": "error",
            "message": "Missing required fields: name and price"
        }), 400
    
    # Create new item with auto-incremented ID
    new_id = max(i["id"] for i in items) + 1 if items else 1
    new_item = {
        "id": new_id,
        "name": data["name"],
        "price": data["price"]
    }
    
    items.append(new_item)
    
    return jsonify({
        "status": "success",
        "message": "Item created successfully",
        "data": new_item
    }), 201  # 201 Created status code


# 3. PUT - Update resource completely
print("\n=== PUT Requests ===")


@app.route("/api/items/<int:item_id>", methods=["PUT"])
def update_item(item_id):
    """PUT - Update entire item."""
    data = request.get_json()
    item = next((i for i in items if i["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "status": "error",
            "message": "Item not found"
        }), 404
    
    # Update all fields
    item["name"] = data.get("name", item["name"])
    item["price"] = data.get("price", item["price"])
    
    return jsonify({
        "status": "success",
        "message": "Item updated successfully",
        "data": item
    })


# 4. PATCH - Partially update resource
print("\n=== PATCH Requests ===")


@app.route("/api/items/<int:item_id>", methods=["PATCH"])
def partial_update_item(item_id):
    """PATCH - Partially update item."""
    data = request.get_json()
    item = next((i for i in items if i["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "status": "error",
            "message": "Item not found"
        }), 404
    
    # Only update provided fields
    if "name" in data:
        item["name"] = data["name"]
    if "price" in data:
        item["price"] = data["price"]
    
    return jsonify({
        "status": "success",
        "message": "Item partially updated",
        "data": item
    })


# 5. DELETE - Remove resource
print("\n=== DELETE Requests ===")


@app.route("/api/items/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    """DELETE - Remove item."""
    global items
    item = next((i for i in items if i["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "status": "error",
            "message": "Item not found"
        }), 404
    
    # Remove item from list
    items = [i for i in items if i["id"] != item_id]
    
    return jsonify({
        "status": "success",
        "message": "Item deleted successfully"
    }), 204  # 204 No Content status code


# 6. HTTP Status Codes
print("\n=== HTTP Status Codes ===")


# Status codes are returned with responses:
# 200 - OK (successful GET)
# 201 - Created (successful POST)
# 204 - No Content (successful DELETE)
# 400 - Bad Request (invalid input)
# 404 - Not Found (resource doesn't exist)
# 405 - Method Not Allowed (wrong HTTP method)


# 7. Running the REST API
print("\n=== Running REST API ===")


if __name__ == "__main__":
    app.run(debug=True)
    # Test with:
    # GET http://127.0.0.1:5000/api/items
    # POST http://127.0.0.1:5000/api/items {name: "Phone", price: 500}
    # PUT http://127.0.0.1:5000/api/items/1 {name: "Phone Updated", price: 550}
    # DELETE http://127.0.0.1:5000/api/items/1


print("\n--- REST API Basics Complete ---")