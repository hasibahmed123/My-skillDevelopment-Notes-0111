# Tiny Project - Django Basics
# This file demonstrates Django web framework concepts

# Django is a "batteries-included" Python web framework
# It follows the MVT (Model-View-Template) pattern

# 1. Model - Database structure
print("=== Django Models ===")

# In Django, models define database tables
# Each model is a Python class that subclass models.Model

# Example: User model
class User:
    def __init__(self, id, username, email):
        self.id = id
        self.username = username
        self.email = email
    
    def __str__(self):
        return self.username

# Example: Blog Post model
class BlogPost:
    def __init__(self, id, title, content, author):
        self.id = id
        self.title = title
        self.content = content
        self.author = author  # Reference to User
        self.created_at = "2024-01-15"  # Auto timestamp
    
    def publish(self):
        """Method to publish the blog post."""
        print(f"Post '{self.title}' published by {self.author.username}")


# 2. View - Business logic
print("\n=== Django Views ===")


def home_view(request):
    """Home page view - handles HTTP requests."""
    # In real Django, this would return an HttpResponse
    users = [
        User(1, "alice", "alice@example.com"),
        User(2, "bob", "bob@example.com")
    ]
    posts = [
        BlogPost(1, "First Post", "Hello World", users[0]),
        BlogPost(2, "Second Post", "Django is great", users[1])
    ]
    return {
        "users": users,
        "posts": posts
    }


def post_detail_view(request, post_id):
    """View to display a specific blog post."""
    # In real Django, this would query the database
    print(f"Displaying post detail for ID: {post_id}")
    return {"post_id": post_id, "detail": "This is the post detail page"}


# 3. URL routing
print("\n=== Django URL Patterns ===")


# In Django, URLs are mapped to views
urlpatterns = [
    # Map root URL to home view
    "", home_view, name="home"),
    
    # Map post/<id> to post detail view
    "post/<int:post_id>/", post_detail_view, name="post-detail"),
]

# Example URL resolution:
# "/" -> home_view()
# "/post/1/" -> post_detail_view(post_id=1)


# 4. Template - HTML rendering
print("\n=== Django Templates ===")


# Templates are HTML files with Django template language
# {% ... %} for logic, {{ ... }} for variable display

# Example template: home.html
"""
<!DOCTYPE html>
<html>
<head>
    <title>{% title %}</title>
</head>
<body>
    <h1>Welcome to the Blog</h1>
    {% for post in posts %}
        <h2>{{ post.title }}</h2>
        <p>By {{ post.author.username }}</p>
        <p>{{ post.content|truncatewords:30 }}</p>
    {% empty %}
        <p>No posts yet.</p>
    {% endfor %}
</body>
</html>
"""

# 5. Running Django
print("\n=== Running Django ===")


# In a real Django project, you would run:
# python manage.py runserver
# Then visit http://127.0.0.1:8000/

print("Django server would start here...")
print("Visit http://127.0.0.1:8000/ to see the homepage")


print("\n--- Django Basics Complete ---")