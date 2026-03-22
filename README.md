# bp-multistage

Docker multi-stage build exercise for the Train With Docker platform.

## Exercise Objective

This repository contains a Node.js TypeScript application packaged with a monolithic Dockerfile that produces a **~1.5GB image**. Your mission is to create an optimized multi-stage Dockerfile that produces an image **under 250MB** while keeping the application fully functional.

## Application

Simple Express.js REST API with:

- `GET /` - Welcome message
- `GET /health` - Health check returning `{"status": "ok", "version": "1.0.0"}`
- `GET /info` - Runtime information

## Quick Start

### 1. Clone this repository

```bash
git clone https://github.com/Train-With-Docker/bp-multistage.git
cd bp-multistage
```

### 2. Build the original (large) image

```bash
docker build -f Dockerfile.original -t bp-multistage:original .
```

Check the size:

```bash
docker images bp-multistage:original
```

Expected size: **~1.5GB**

### 3. Your Task

Create a `Dockerfile` using multi-stage builds to reduce the image size to under 250MB.

Requirements:
- At least 2 stages (builder + production)
- Use `node:24-alpine` as the base image for the final stage
- The application must start and respond on port 3000
- `GET /health` must return `{"status": "ok", "version": "1.0.0"}`

### 4. Build and validate your optimized image

```bash
docker build -t bp-multistage:optimized .

# Check the size
docker images bp-multistage

# Run and test
docker run -d --name bp-test -p 3000:3000 bp-multistage:optimized
sleep 2
curl http://localhost:3000/health

# Cleanup
docker stop bp-test && docker rm bp-test
```

## Local Development (without Docker)

```bash
npm install
npm run dev
```

## Build TypeScript

```bash
npm run build
# Output is in dist/index.js
npm start
```

## Expected Results

| Image | Size |
|-------|------|
| `bp-multistage:original` | ~1.5 GB |
| `bp-multistage:optimized` | < 250 MB |
