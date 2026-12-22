# GCP Full-Stack Cloud Deployment

## Project Overview

A scalable full-stack e-commerce application (PlayVault)
deployed on Google Cloud Platform (GCP), demonstrating
cloud infrastructure, networking, application deployment,
load balancing and automatic horizontal scaling.

The frontend is served using NGINX, while the backend
uses Python Flask and a managed Cloud SQL for MySQL database.

## Cloud Architecture

![GCP Full-Stack Architecture](docs/architecture/01-gcp-architecture.png)

The application uses a regional external Application Load
Balancer to distribute HTTP traffic across a zonal Managed
Instance Group running NGINX. API requests are forwarded
to a backend Compute Engine VM hosting Flask and connecting to Cloud SQL.

### Network and Request Flow

![Network Flow](docs/architecture/02-gcp-network-flow.png)

### Managed Instance Group and Autoscaling

![MIG and Autoscaling](docs/architecture/03-gcp-autoscaling.png)

The frontend instance group automatically scales between
1 and 3 instances based on a target CPU utilization of 60%.

### Deployment Workflow

[View the complete deployment workflow](docs/architecture/04-gcp-deployment-workflow.png)

## Technologies Used

| Category | Technology |
|----------|------------|
| Cloud Provider | Google Cloud Platform |
| Compute | Compute Engine |
| Networking | VPC, Subnets, Firewall Rules |
| Frontend | HTML, CSS, JavaScript |
| Web Server | NGINX |
| Backend | Python Flask |
| Database | Cloud SQL for MySQL 8.4 |
| Load Balancing | Regional External Application Load Balancer |
| Autoscaling | Managed Instance Group |
| Machine Image | Custom VM Image |
| Provisioning | Instance Template |
| Version Control | Git, GitHub |

## Key Features

- Full-stack application deployment on Compute Engine.
- Custom VPC networking and firewall configuration.
- NGINX reverse proxy for backend API communication.
- Private IP communication between frontend and backend.
- Managed Cloud SQL for MySQL database.
- Custom VM image for consistent frontend provisioning.
- Instance template for repeatable VM creation.
- Managed Instance Group with CPU-based autoscaling.
- External Application Load Balancer.
- HTTP health checks and backend health monitoring.
- Automatic NGINX startup on newly provisioned frontend VMs.
- Environment-based database and SMTP configuration.

## Autoscaling Configuration

| Parameter | Configuration |
|-----------|---------------|
| Minimum Instances | 1 |
| Maximum Instances | 3 |
| Target CPU Utilization | 60% |
| Frontend Port | 8080 |
| Backend Port | 5000 |
| Database Port | 3306 |
| Region | us-central1 |

## Deployment Validation

| Test | Result |
|------|--------|
| Frontend deployment | Successful |
| Backend deployment | Successful |
| MySQL deployment | Successful |
| Custom image creation | Successful |
| Instance template creation | Successful |
| Managed Instance Group deployment | Successful |
| Automatic NGINX startup | Verified |
| Load balancer health check | Healthy |
| HTTP response | 200 OK |
| Autoscaling scale-out | Verified: 1 to 3 instances |

## Deployment Documentation

- [Complete GCP Deployment Guide](docs/deployment-guide.md)
- [Testing and Validation](docs/testing-and-validation.md)
- [Architecture Diagrams](docs/architecture/)
- [Deployment Screenshots](screenshots/)

## Deployment Highlights

### PlayVault Application

![PlayVault](screenshots/06-playvault-homepage.jpg)

### Successful MIG Autoscaling: 1 to 3 Instances

![MIG Autoscaling](screenshots/17-autoscaling-scale-out.jpg)

### Cloud SQL Query Insights

![Cloud SQL Monitoring](screenshots/09-cloud-sql-query-insights.jpg)

## Repository Structure

```text
gcp-full-stack-cloud-deployment/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── test.sql
│   └── .env.example
├── frontend/
├── docs/
├── .gitignore
└── README.md
```

## Security Considerations

- Database and SMTP credentials are configured using
  environment variables.
- Sensitive environment files are excluded from Git tracking.
- Frontend-to-backend communication uses private networking.
- The database initialization script contains destructive
  DROP TABLE statements and must only be used in test
  environments.
- Application-level authentication and authorization require
  further hardening before production use.

## Current Limitations

- HTTPS configuration was not completed due to sandbox
  permission restrictions.
- The Flask backend runs on a single Compute Engine VM.
- Backend and database high availability are not implemented.
- Autoscaling scale-in and autohealing were not validated.
- This project is a learning and demonstration environment,
  not a production-ready deployment.

## Future Enhancements

- HTTPS with managed SSL certificates.
- Cloud SQL private connectivity and high availability.
- Backend high availability.
- Terraform infrastructure automation.
- CI/CD pipeline integration.
- Cloud Monitoring and Cloud Logging.
- Secret Manager integration.

## Learning Outcomes

- Google Cloud infrastructure provisioning.
- VPC networking and private IP communication.
- Linux application deployment.
- NGINX reverse proxy configuration.
- Custom VM image and instance template management.
- Application load balancing and health checks.
- Horizontal scaling using Managed Instance Groups.
- Cloud infrastructure troubleshooting.

## Maintainer

**Ventrapragada Venkata Subbarao**

- [Portfolio](https://www.venkatasubbarao.online/)
- [GitHub](https://github.com/VENKATASUBBARAO13)
- [LinkedIn](https://www.linkedin.com/in/ventrapragada-venkata-subbarao/)

## Acknowledgements

This project adapts an existing e-commerce application
for deployment on Google Cloud Platform. Credit belongs
to the original application contributors for their work.
The GCP infrastructure implementation and deployment
documentation are maintained as a cloud engineering project.
