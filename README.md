# Jenkins + Kubernetes CI/CD Pipeline

A fully automated CI/CD pipeline integrating Jenkins with Kubernetes on AWS, built to demonstrate end-to-end DevOps automation from code commit to containerised deployment.

---

## Overview

This project implements a production-style CI/CD workflow where every code change triggers an automated pipeline that builds, tests, and deploys a containerised application to a Kubernetes cluster on AWS — with zero manual intervention.

---

## Architecture

```
Developer Push
      │
      ▼
  GitHub Repo
      │
      ▼
  Jenkins Server  ──►  Build Stage (compile + package)
      │
      ▼
  Test Stage (automated tests)
      │
      ▼
  Docker Build & Push (image registry)
      │
      ▼
  Kubernetes Cluster (AWS)
      │
      ▼
  Running Pods / Services
```

---

## Tech Stack

| Tool | Role |
|------|------|
| Jenkins | CI/CD orchestration & pipeline automation |
| Kubernetes (kubectl) | Container orchestration & deployment |
| AWS (EC2 / IAM) | Cloud infrastructure hosting |
| Docker | Application containerisation |
| Python | Application & test scripts |
| Git | Version control & pipeline trigger |

---

## Pipeline Stages

1. **Checkout** — Jenkins pulls the latest code from the GitHub repository
2. **Build** — Application is compiled and packaged
3. **Test** — Automated tests run; pipeline fails fast on errors
4. **Docker Build** — Application image is built and tagged
5. **Push to Registry** — Image is pushed to the container registry
6. **Deploy to K8s** — `kubectl apply` rolls out the new image to the cluster
7. **Health Check** — Pipeline verifies pod status post-deployment

---

## Key Outcomes

- Eliminated manual deployment steps, reducing human error risk
- Cut deployment time significantly through full automation
- Demonstrated scalable container orchestration using Kubernetes pods and services
- Applied real-world AIOps and DevOps principles: automated feedback loops, fast rollback capability, and infrastructure repeatability

---

## Getting Started

### Prerequisites
- Jenkins installed and running
- Kubernetes cluster (local via Minikube or cloud via AWS EKS)
- Docker installed
- AWS CLI configured with appropriate IAM permissions

### Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/jawad-glitch/jenkins-k8s-pipeline.git
   ```

2. Configure Jenkins credentials for your Docker registry and AWS account.

3. Create a Jenkins pipeline job pointing to the `Jenkinsfile` in this repo.

4. Push a commit — the pipeline triggers automatically.

---

## About

Built as part of my AIOps Diploma Level 6 studies at Al-Nafi University, this project demonstrates practical DevOps engineering: automating the full software delivery lifecycle using industry-standard tools.

---

## Author

**Muhammad Jawad** — AIOps & DevOps Engineer  
[LinkedIn](https://www.linkedin.com/in/muhammad-jawad-a48b1031b/) • [GitHub](https://github.com/jawad-glitch)
