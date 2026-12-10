# Tiny Project - Flask Basics
# This file demonstrates Flask microframework concepts

# Flask is a lightweight Python web framework
# It's called "micro" because it doesn't require specific tools

from flask import Flask, render_template, request, jsonify

# Create Flask app instance
app = Flask(__name__)

# 1. Basic Route
print("=== Flask Routes ===")


@app.route("/")
def home():
    """Root route - returns 'Hello World'."""
    return "Hello, Welcome to Flask!"


@app.route("/about")
def about():
    """About page route."""
    return "<h1>About Page</h1><p>This is a simple Flask app.</p>"


# 2. Dynamic Routes with Parameters
print("\n=== Dynamic Routes ===")


@app.route("/user/<username>")
def user_profile(username):
    """Route that accepts a username parameter."""
    return f"<h1>Profile: {username}</h1><p>Welcome to your profile page.</p>"


@app.route("/post/<int:post_id>")
def post_detail(post_id):
    """Route that accepts an integer post ID."""
    return f"<h1>Post ID: {post_id}</h1><p>Viewing post number {post_id}.</p>"


# 3. Request Methods (GET and POST)
print("\n=== Request Methods ===")


@app.route("/submit", methods=["GET", "POST"])
def submit():
    """Handle form submissions."""
    if request.method == "POST":
        # Get form data
        name = request.form.get("name")
        return f"<h1>Hello, {name}!</h1><p>Form submitted successfully.</p>"
    else:
        # Return HTML form for GET requests
        return """
        <form method="post">
            <label>Enter your name:</label><br>
            <input type="text" name="name"><br>
            <button type="submit">Submit</button>
        </form>
        """


# 4. JSON Response
print("\n=== JSON Responses ===")


@app.route("/api/data")
def api_data():
    """Return JSON data."""
    data = {
        "status": "success",
        "message": "This is JSON data",
        "count": 42
    }
    return jsonify(data)


# 5. Template Rendering
print("\n=== Template Rendering ===")


@app.route("/greet/<name>")
def greet(name):
    """Render an HTML template with a name variable."""
    # In real Flask, you would use render_template("greet.html", name=name)
    # For this demo, we'll return a simple HTML string
    return f"""
    <!DOCTYPE html>
    <html>
    <head><title>Greeting</title></head>
    <body>
        <h1>Hello, {name}!</h1>
        <p>Welcome to the greeting page.</p>
        <a href="/">Go home</a>
    </body>
    </html>
    """


# 6. Running the Flask app
print("\n=== Running Flask ===")


if __name__ == "__main__":
    # debug=True enables debug mode with auto-reload
    app.run(debug=True)
    # Visit http://127.0.0.1:5000/ to see the app


print("\n--- Flask Basics Complete ---")