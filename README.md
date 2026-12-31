# **Student Management System**

A containerized Student Management System backend built using Node.js, Express.js, Docker, and Docker Compose, with an automated CI/CD pipeline using GitHub Actions.

## **Project Overview**

The Student Management System is a backend application developed using Node.js and Express.js. It runs inside a Docker container to provide a consistent application environment.

The project also uses GitHub Actions to automate code checking, Docker image building, and publishing images to GitHub Container Registry (GHCR).

## **Technologies Used**
Node.js: JavaScript runtime environment.
Express.js: Backend web application framework.
Docker: Containerization platform.
Docker Compose: Container management and orchestration.
GitHub: Source code management.
GitHub Actions: CI/CD automation.
GitHub Container Registry (GHCR): Docker image storage.
## **Project Structure**
text
studnet-management-system/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── app/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── .dockerignore
├── .env
├── .gitignore
├── Docker-Compose.yaml
├── Dockerfile
└── README.md

## **Features**
Express.js backend server.
REST API endpoints.
Health-check endpoint.
Docker containerization.
Docker Compose configuration.
Environment variable configuration.
Automated CI/CD using GitHub Actions.
Automated Docker image building.
Docker image publishing to GHCR.

## **Installation and Setup**
### **1. Clone the Repository**
bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git


Navigate to the project directory:

bash
cd studnet-management-system

### **2. Install Dependencies**

Navigate to the app directory:

bash
cd app


Install dependencies:

bash
npm install

3. Configure Environment Variables

Create a .env file in the project root:

env
PORT=5000

4. Run the Application Locally

From the app directory:

bash
npm start


The application will run at:

text
http://localhost:5000


Health check:

text
http://localhost:5000/health

## **Docker Setup**
### **Build Docker Image**

Navigate to the project root directory and execute:

bash
docker build -t student-management-system .

### **Run Docker Container**
bash
docker run -d -p 5000:5000 --env-file .env --name student-management-container student-management-system

Check Running Containers
bash
docker ps

Stop Container
bash
docker stop student-management-container

Remove Container
bash
docker rm student-management-container

## **Docker Compose Setup**

Docker Compose simplifies the process of building and running the application container.

Start Application
bash
docker compose -f Docker-Compose.yaml up --build

Run in Background
bash
docker compose -f Docker-Compose.yaml up -d --build

View Running Containers
bash
docker compose -f Docker-Compose.yaml ps

View Application Logs
bash
docker compose -f Docker-Compose.yaml logs -f

Stop Application
bash
docker compose -f Docker-Compose.yaml down

## **CI/CD Pipeline Using GitHub Actions**

This project uses GitHub Actions to automate Continuous Integration and Continuous Delivery.

The workflow configuration is located at:

text
.github/workflows/ci.yml

CI/CD Workflow

The pipeline performs the following operations:

Checkout Code: Downloads the repository source code.
Setup Node.js: Configures the Node.js environment.
Install Dependencies: Installs project dependencies.
Code Validation: Checks JavaScript syntax.
Setup Docker Buildx: Prepares the Docker build environment.
Login to GHCR: Authenticates with GitHub Container Registry.
Docker Metadata: Generates Docker image tags.
Build and Push: Builds and publishes the Docker image.
Workflow Triggers

The GitHub Actions workflow runs when:

Code is pushed to the main branch.
A pull request is created targeting the main branch.
CI/CD Pipeline Architecture
text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    v
Install Dependencies
    |
    v
Check JavaScript Syntax
    |
    v
Build Docker Image
    |
    v
Push Image to GHCR
    |
    v
Docker Image Published

🐋 Docker Image Registry

Docker images are published to GitHub Container Registry.

Image format:

text
ghcr.io/YOUR-USERNAME/YOUR-REPOSITORY:latest


The workflow also generates a commit-specific image tag.

🔐 Environment Variables

The application uses the following environment variable:

Variable	Description	Default
PORT	Application server port	5000

Note: Keep sensitive environment variables out of public repositories.

🧪 Testing the Application

After starting the application, open your browser and visit:

Home endpoint:

text
http://localhost:5000


Health endpoint:

text
http://localhost:5000/health


A successful health check returns HTTP status code 200.

## **Future Improvements**
Student registration functionality.
Add, update, and delete student records.
Database integration using MongoDB or MySQL.
Student authentication and authorization.
Frontend integration.
Automated application testing.
Automatic production deployment.
🎯 Learning Objectives

This project demonstrates practical knowledge of:

Backend development using Node.js and Express.
REST API development.
Docker containerization.
Docker Compose configuration.
Git and GitHub version control.
CI/CD pipeline implementation.
Automated Docker image publishing.
## **Author**

Student Management System Project

Developed as a practical project to demonstrate backend development, containerization, and DevOps automation.

📝 Note: This project currently provides a basic Express backend and health-check endpoint. Full student management functionality and production deployment can be added in future versions.

<p align="center">

⭐ If you find this project useful, consider giving it a star!

Built with ❤️ using Node.js, Docker and GitHub Actions.

</p>
