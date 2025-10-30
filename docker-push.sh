#!/bin/bash

# Docker Hub Push Script for Pat's Coffee Bar
# Usage: ./docker-push.sh <your-dockerhub-username>

if [ -z "$1" ]; then
    echo "Error: Please provide your Docker Hub username"
    echo "Usage: ./docker-push.sh <your-dockerhub-username>"
    exit 1
fi

DOCKER_USERNAME=$1
IMAGE_NAME="patscoffeebar"
TAG="latest"
FULL_IMAGE_NAME="${DOCKER_USERNAME}/${IMAGE_NAME}:${TAG}"

echo "🔐 Logging in to Docker Hub..."
docker login

if [ $? -ne 0 ]; then
    echo "❌ Login failed!"
    exit 1
fi

echo ""
echo "🏗️  Setting up buildx for cross-platform build..."
docker buildx create --use --name amd64-builder 2>/dev/null || docker buildx use amd64-builder

echo ""
echo "🔨 Building Docker image for linux/amd64: ${FULL_IMAGE_NAME}"
docker buildx build \
    --platform linux/amd64 \
    -t ${FULL_IMAGE_NAME} \
    --push \
    .

if [ $? -ne 0 ]; then
    echo "❌ Build and push failed!"
    exit 1
fi

echo ""
echo "✅ Successfully built and pushed to Docker Hub!"
echo ""
echo "📋 Your image is available at: ${FULL_IMAGE_NAME}"
echo "   ✓ Platform: linux/amd64 (Intel/AMD servers)"
echo ""
echo "🚀 To use on your server, run:"
echo "   docker pull ${FULL_IMAGE_NAME}"
echo "   docker run -d -p 8080:80 --name patscoffeebar ${FULL_IMAGE_NAME}"
echo ""
echo "Or update docker-compose.yml to use:"
echo "   image: ${FULL_IMAGE_NAME}"
