# QuizSphere — Spring Boot Microservices Quiz Platform

A full-stack quiz platform: a Spring Boot microservices backend (service discovery, API Gateway, inter-service communication, Docker) paired with a React + TypeScript frontend that talks exclusively to the API Gateway.

> **Note:** This project was developed as a hands-on learning exercise while exploring Spring Boot Microservices. It demonstrates practical implementation of service discovery, API Gateway, inter-service communication, Docker, and load balancing.

---

## 🎥 Project Demo

<a href="./assets/QuizSphere-Demo.mp4">
  <img src="./assets/thumbnail.png" alt="Watch Demo" width="900">
</a>

## Features

- Question Management
- Quiz Creation
- Quiz Evaluation
- RESTful APIs
- API Gateway
- Service Discovery with Eureka
- Inter-service Communication using OpenFeign
- Load Balancing
- Docker Support
- React frontend with category browsing, timed quiz attempts, scoring, answer review, and a local leaderboard

---

## Tech Stack

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Cloud Gateway
- Spring Cloud OpenFeign
- Spring Cloud Netflix Eureka
- Spring Data JPA

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Zustand
- Axios
- React Hook Form

### Database

- PostgreSQL 17

### Infrastructure

- Docker
- Docker Compose

### Tools

- Maven
- Postman
- Git

---

## Project Structure

```
QuizSphere
│
├── frontend
├── ApiGateway
├── QuestionService
├── QuizService
├── ServiceRegistry
│
├── docker-compose.yml
└── README.md
```

---

## Architecture

The application follows a **Spring Boot Microservices Architecture**. Client requests are routed through the **API Gateway**, which discovers backend services via **Eureka Service Registry**. The **Question Service** and **Quiz Service** communicate using **OpenFeign**, while PostgreSQL provides persistent storage. All backend components are containerized using Docker Compose.

<p align="center">
  <img src="./assets/architecture.png" alt="QuizSphere Microservices Architecture" width="900"/>
</p>

### Request Flow

```text
React Frontend
        │
        ▼
 API Gateway
        │
        ▼
 Service Registry (Eureka)
        │
 ┌──────┴────────┐
 ▼               ▼
Question      Quiz
 Service      Service
        │
        ▼
   PostgreSQL
```

---

## Services


### Question Service

Responsible for

- Add Questions
- Update Questions
- Delete Questions
- Retrieve Questions

---

### Quiz Service

Responsible for

- Create Quiz
- Fetch Quiz
- Evaluate Quiz
- Communicate with Question Service using OpenFeign

---

### API Gateway

Responsible for

- Request Routing
- Load Balancing

---

### Service Registry

Responsible for

- Service Registration
- Service Discovery

---

### Frontend

A React + TypeScript SPA that talks **only** to the API Gateway (`http://localhost:8765`) — it never
calls QuestionService or QuizService directly. See [frontend/README.md](frontend/README.md) for
details on structure and available scripts.

Pages: Home, Quiz Categories, Available Quizzes, Start Quiz, Quiz Attempt, Quiz Result, Leaderboard
(client-side only, since the backend doesn't persist results), About, and a 404 page.

---

## Getting Started

Clone the repository

```bash
git clone https://github.com/ManojMJ17/quizsphere-microservices.git
```

Navigate to the project

```bash
cd quizsphere-microservices
```

Start the backend services

```bash
docker compose up
```

This exposes the API Gateway on `http://localhost:8765`, Eureka on `http://localhost:8761`, and
Postgres on `5432`. QuestionService and QuizService are only reachable through the gateway.

Run the frontend (in a separate terminal)

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_BASE_URL defaults to http://localhost:8765
npm run dev
```

The app is served at `http://localhost:5173`.

---

## Future Improvements

- Centralized Configuration Server
- Circuit Breaker with Resilience4j
- Distributed Tracing
- Monitoring with Prometheus & Grafana
- Kubernetes Deployment
- CI/CD Pipeline

---

## License

This project is intended for educational and portfolio purposes.
