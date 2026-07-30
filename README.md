# QuizSphere - Java Microservices Quiz Platform

A full-stack quiz platform: a Spring Boot microservices backend (service discovery, API Gateway, inter-service communication, Docker) paired with a React + TypeScript frontend that talks exclusively to the API Gateway.

> **Note:** This project was developed as a hands-on learning exercise while exploring Spring Boot Microservices. It demonstrates practical implementation of service discovery, API Gateway, inter-service communication, JWT authentication, Docker, and load balancing.

---

## Features

- Authentication using JWT
- User Registration & Login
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

- PostgreSQL / MySQL _(update with the one you used)_

### Infrastructure

- Docker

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
├── AuthService
├── QuestionService
├── QuizService
├── ServiceRegistry
│
├── docker-compose.yml
└── README.md
```

---

## Architecture

The application follows a microservices architecture where every service has a single responsibility.

- API Gateway routes client requests.
- Eureka Server handles service discovery.
- Auth Service manages authentication and JWT.
- Question Service manages questions.
- Quiz Service manages quizzes.
- OpenFeign enables communication between services.
- Docker simplifies deployment.

> Architecture diagram coming soon.

---

## Services

### Authentication Service

Responsible for

- User Registration
- Login
- JWT Token Generation
- JWT Validation

---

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
- Authentication Filter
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
