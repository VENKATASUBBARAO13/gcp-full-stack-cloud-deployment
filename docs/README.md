# Project Documentation

This directory contains architecture diagrams, application
workflows and technical documentation for the PlayVault
full-stack application deployed on Google Cloud Platform.

## GCP Infrastructure Documentation

| Document | Description |
|----------|-------------|
| GCP Architecture | Compute Engine, VPC, load balancer and MIG |
| Deployment Guide | Step-by-step GCP infrastructure deployment |
| Autoscaling | CPU-based horizontal scaling configuration |
| Testing and Validation | Health checks and deployment results |

## Application Architecture

| Diagram | Description |
|---------|-------------|
| 02-frontend-services-map.png | Frontend modules and API communication |
| 03-signup-otp-flow.png | User registration and OTP verification |
| 04-login-otp-flow.png | Login and OTP authentication workflow |
| 05-cart-checkout-flow.png | Shopping cart and order processing |
| 06-api-endpoints.png | Flask REST API endpoints |
| 07-database-schema.png | MySQL database schema |
| 08-security-findings.png | Application security findings |
| 10-request-cheatsheet.png | End-to-end request troubleshooting |
| 11-service-communication-map.png | Application component communication |

## Infrastructure Overview

- Google Cloud Compute Engine
- Custom VPC and firewall rules
- NGINX frontend on port 8080
- Flask backend on port 5000
- Cloud SQL for MySQL
- Regional external Application Load Balancer
- Custom VM image
- Instance template
- Managed Instance Group
- CPU-based autoscaling
- HTTP health checks

## Documentation Status

The application diagrams are inherited from the original
application and are retained for reference. They may contain
legacy deployment references.

GCP-specific architecture diagrams and deployment guides
are being prepared separately.

The legacy diagram generation script requires updating
before it can regenerate GCP-specific diagrams.
