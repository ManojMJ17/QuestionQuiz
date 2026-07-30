# QuizSphere - Java Microservices Quiz Platform

A backend application built using the Spring Boot microservices ecosystem to demonstrate modern distributed system architecture. The project provides authentication, quiz management, and question management services connected through an API Gateway and Service Registry.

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

## Getting Started

Clone the repository

```bash
git clone https://github.com/ManojMJ17/quizsphere-microservices.git
```

Navigate to the project

```bash
cd quizsphere-microservices
```

Start the services

```bash
docker compose up
```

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
