# Tiny Project - Deployment & DevOps Demo
# This file demonstrates simple deployment concepts

# CI/CD = Continuous Integration + Continuous Deployment
# Docker = Containerize applications


print("=== Deployment & DevOps Demo ===")


# 1. Simple CI Pipeline Concept
print("\n=== 1. CI Pipeline (Concept) ===")


def code_check():
    """Simulate code quality checks."""
    print("✓ Running linting (flake8)")
    print("✓ Running tests (pytest)")
    print("✓ Code quality: PASS")


def build_artifact():
    """Simulate building the application."""
    print("✓ Installing dependencies (pip install -r requirements.txt)")
    print("✓ Building application")
    print("✓ Artifact: PASS")


def deploy():
    """Simulate deployment."""
    print("✓ Deploying to staging environment")
    print("✓ Smoke testing")
    print("✓ Deploy: PASS")


# Run CI pipeline
print("Running CI Pipeline:")
code_check()
build_artifact()
deploy()


# 2. Docker Concept
print("\n=== 2. Docker Containerization ===")


# Dockerfile concept - creates a portable environment
dockerfile_content = """
# Use official Python image
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Copy requirements first (for caching)
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port 5000
EXPOSE 5000

# Run the app
CMD ["python", "app.py"]
"""

print("Dockerfile concepts:")
print(dockerfile_content)


# Demonstrate docker run command
print("\nRunning with Docker:")
print("# Build image: docker build -t my-python-app .")
print("# Run container: docker run -p 5000:5000 my-python-app")
print("# Access at: http://localhost:5000")


# 3. Environment Variables
print("\n=== 3. Environment Variables ===")


# Never hardcode secrets! Use environment variables
import os

# Get from environment (in real deployment)
SECRET_KEY = os.environ.get("SECRET_KEY", "default-dev-key")
DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///default.db")

print(f"SECRET_KEY loaded: {SECRET_KEY[:10] if SECRET_KEY else 'None'}...")
print(f"DATABASE_URL: {DATABASE_URL}")


# 4. Simple Health Check
print("\n=== 4. Health Check Endpoint ===")


def health_check():
    """Simple health check for deployment monitoring."""
    return {
        "status": "healthy",
        "service": "tiny-project",
        "version": "1.0.0",
        "timestamp": "2024-01-15T10:30:00Z"
    }


print("Health check response:")
print(json.dumps(health_check(), indent=2))


# 5. Simple Process Management
print("\n=== 5. Running the App ===")


if __name__ == "__main__":
    print("Starting Tiny Project server...")
    print("=" * 50)
    print("✓ Server running at http://127.0.0.1:5000")
    print("✓ Press CTRL+C to stop")
    print("=" * 50)
    # In real app: app.run(host="0.0.0.0", port=5000, debug=True)


print("\n--- Deployment & DevOps Complete ---")
print("\nKey Takeaways:")
print("• CI automates testing and building")
print("• CD automates deployment")
print("• Docker packages apps with dependencies")
print("• Environment variables keep secrets safe")
print("• Health checks monitor service status")