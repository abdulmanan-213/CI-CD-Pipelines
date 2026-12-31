# StudentHub - Student Management Dashboard

A responsive student management dashboard built with Node.js, Express, HTML, CSS, and JavaScript. The application is containerized with Docker and Docker Compose, and GitHub Actions automates syntax validation and publishes container images to GitHub Container Registry (GHCR).

## Features

- Responsive dashboard for desktop and mobile screens
- Overview cards for students, courses, attendance, and faculty
- Attendance and course-distribution visualizations
- Student search and status filtering
- Add-student dialog with duplicate student ID validation
- Browser-side persistence using `localStorage`
- Responsive mobile navigation
- Docker and Docker Compose support
- GitHub Actions CI/CD for Node.js syntax checks and Docker image publishing

## Technology Stack

- Node.js 20
- Express.js
- HTML, CSS, and JavaScript
- Docker and Docker Compose
- GitHub Actions
- GitHub Container Registry (GHCR)

The `mysql2` dependency is included in the package configuration, but the current application stores added students in browser `localStorage` and does not require a database connection.

## Project Structure

```text
CI-CD-Pipelines/
├── .github/workflows/
│   └── ci.yml
├── app/
│   ├── public/
│   │   ├── app.js
│   │   ├── index.html
│   │   └── styles.css
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── .dockerignore
├── .env
├── Docker-Compose.yaml
├── Dockerfile
└── README.md
```

## Run Locally

### Prerequisites

- Node.js 20 or later
- npm
- Docker and Docker Compose (for containerized setup)

### Node.js

```bash
cd app
npm install
npm start
```

Open `http://localhost:5000` in a browser.

For automatic server restarts during development:

```bash
npm run dev
```

Syntax check:

```bash
npm run check
```

## Environment Variables

The application reads `PORT` from the environment and uses port `5000` by default.

Create or update `.env` in the project root:

```env
PORT=5000
```

Docker Compose loads this file when starting the container.

## Run with Docker

Build and start the application:

```bash
docker compose -f Docker-Compose.yaml up --build
```

Run in detached mode:

```bash
docker compose -f Docker-Compose.yaml up -d --build
```

View logs:

```bash
docker compose -f Docker-Compose.yaml logs -f
```

Stop the application:

```bash
docker compose -f Docker-Compose.yaml down
```

The dashboard is then available at `http://localhost:5000`.

## CI/CD Pipeline

The workflow in `.github/workflows/ci.yml` runs on pushes and pull requests targeting `main`.

### Pull Requests

- Checks out the repository
- Sets up Node.js 20
- Installs dependencies
- Runs `npm run check`
- Builds the Docker image
- Does not push the image

### Pushes to `main`

The same checks run, and a successful build authenticates to GHCR and publishes the image with:

- The `latest` tag
- A commit-SHA-based tag

The image is published at:

```text
ghcr.io/<owner>/<repository>:latest
ghcr.io/<owner>/<repository>:<sha>
```

Required repository permissions:

```text
contents: read
packages: write
```

## Docker Image

Pull and run the latest published image:

```bash
docker pull ghcr.io/abdulmanan-213/ci-cd-pipelines:latest
docker run --rm -p 5000:5000 ghcr.io/abdulmanan-213/ci-cd-pipelines:latest
```

## Application Behavior

The dashboard initially displays a small set of sample students and summary values. New students are saved in the browser's `localStorage` under `studenthub-added-students`.

Student data remains local to the browser; it is not sent to or stored in a database by the current server implementation.

## Future Improvements

- Add CRUD API endpoints
- Connect to MySQL or another database
- Add authentication and role-based access
- Add automated unit and end-to-end tests
- Add production deployment automation
- Improve pagination and row actions

## Author

[Abdul Manan](https://github.com/abdulmanan-213)
