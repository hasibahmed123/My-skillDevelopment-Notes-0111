# Tiny Project - FastAPI Basics
# This file demonstrates FastAPI modern API framework

# FastAPI is high-performance, based on Python type hints
# It automatically generates interactive API documentation

from fastapi import FastAPI, Path, Query
from pydantic import BaseModel
from typing import Optional

# Create FastAPI app
app = FastAPI(
    title="Tiny API",
    description="A simple FastAPI demonstration",
    version="1.0.0"
)


# 1. Basic Route
print("=== FastAPI Routes ===")


@app.get("/")
def read_root():
    """Root endpoint."""
    return {"message": "Hello, FastAPI!"}


@app.get("/items/{item_id}")
def read_item(item_id: int):
    """Endpoint with path parameter."""
    return {"item_id": item_id, "name": "Sample Item"}


# 2. Request and Response Models
print("\n=== Pydantic Models ===")


# Pydantic defines data validation and serialization
class Item(BaseModel):
    """Model for item data with validation."""
    id: int
    name: str
    description: Optional[str] = None  # Optional field
    price: float
    tax: Optional[float] = None


class User(BaseModel):
    """Model for user data."""
    id: int
    username: str
    email: str
    is_active: bool = True


# 3. POST endpoint with request body
print("\n=== POST Request Body ===")


@app.post("/items/")
def create_item(item: Item):
    """Create a new item from JSON request body."""
    # FastAPI automatically validates and parses the request
    return {
        "message": "Item created successfully",
        "item": item.dict()
    }


# 4. Query Parameters
print("\n=== Query Parameters ===")


@app.get("/search/")
def search_items(
    q: Optional[str] = Query(None, max_length=50),
    skip: int = 0,
    limit: int = 10
):
    """Search endpoint with query parameters."""
    results = {
        "query": q,
        "skip": skip,
        "limit": limit,
        "results": ["item1", "item2", "item3"][:limit]
    }
    return results


# 5. Response Model
print("\n=== Response Models ===")


@app.get("/shopping/", response_model=dict)
def shopping():
    """Endpoint with defined response model."""
    product = {"id": 1, "name": "Laptop", "price": 999.99}
    tax = 50.0
    return {"product": product, "total": product["price"] + tax}


# 6. Async operations
print("\n=== Async Operations ===")


import asyncio

@app.get("/async-data/")
async def async_endpoint():
    """Async endpoint that simulates waiting for data."""
    await asyncio.sleep(1)  # Simulate network delay
    return {"data": "Async response after 1 second", "timestamp": "2024-01-15"}


# 7. Automatic documentation
print("\n=== Automatic Documentation ===")

# FastAPI automatically provides:
# - Swagger UI at http://127.0.0.1:8000/docs
# - ReDoc at http://127.0.0.1:8000/redoc

print("Visit http://127.0.0.1:8000/docs to see interactive API documentation")


# 8. Running FastAPI
print("\n=== Running FastAPI ===")

# Run with: uvicorn tiny_project:app --reload
# Then visit http://127.0.0.1:8000/

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)


print("\n--- FastAPI Basics Complete ---")