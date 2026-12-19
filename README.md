# NexusHR – AI-Enabled Enterprise HR & Workforce Intelligence Platform

A Java Full-Stack Enterprise HR Management Platform designed to streamline employee lifecycle management, attendance, payroll, performance tracking, and workforce intelligence.

## Project Overview

NexusHR is a modular HR management platform developed as part of the Zidio Development Java Full Stack project.

The platform aims to simplify HR operations through centralized employee management, automated workflows, dashboards, and workforce insights.

## Key Modules

- Employee Lifecycle Management
- Authentication and Authorization
- Attendance and Leave Management
- Payroll Processing
- Performance Management
- AI Workforce Insights
- Admin and Manager Dashboards
- Email and SMS Notifications

## Technology Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 4.1.1 |
| Frontend | React 19, TypeScript, Vite |
| Database | MySQL 8.0 |
| Cache | Redis-compatible Memurai |
| Security | Spring Security, JWT |
| Build Tool | Maven |
| Containerization | Docker |
| Orchestration | Kubernetes |
| Version Control | Git and GitHub |

## Project Architecture

NexusHR follows a modular microservices-oriented architecture.

- API Gateway – Central entry point for backend APIs.
- Auth Service – Authentication and authorization.
- Employee Service – Employee-related operations.
- Payroll Service – Payroll processing.
- Common Module – Shared backend components.
- Frontend – React-based user interface.

## Repository Structure

```text
NexusHR/
├── api-gateway/
├── auth-service/
├── common/
├── employee-service/
├── payroll-service/
├── frontend/
├── k8s/
├── docker-compose.yml
├── pom.xml
├── .gitignore
└── README.md
```

## Local Development Requirements

- Java 21
- Apache Maven
- Node.js and npm
- MySQL 8.0
- Docker Desktop
- Kubernetes-enabled Docker Desktop

## Database Configuration

Create a MySQL database named `nexushr`.

Configure database credentials through your local application configuration or environment variables.

Never commit database passwords, API keys, JWT secrets, or Kubernetes secret values to GitHub.

## Running the Project

### Backend

From the project root:

```bash
mvn clean install
```

Build and run individual services using their respective Maven configurations.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Docker and Kubernetes

Dockerfiles and Kubernetes deployment manifests are included in the repository.

Use Docker Desktop with Kubernetes enabled for local container orchestration.

## Security

- JWT-based authentication.
- Role-based access control.
- Environment-based configuration.
- Sensitive credentials excluded from version control.

## Project Objectives

- Centralize HR operations.
- Improve workforce management.
- Simplify payroll and attendance workflows.
- Provide workforce analytics and insights.
- Support modular deployment and scalability.

## Project Information

**Project:** NexusHR – AI-Enabled Enterprise HR & Workforce Intelligence Platform

**Organization:** Zidio Development

**Domain:** Java Full Stack Development

**Developer:** Utkarsh Katiyar

---

This project is developed for learning, portfolio development, and demonstration purposes.