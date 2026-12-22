# GCP Deployment Guide

## 1. Overview

This guide documents the deployment of the PlayVault full-stack
application on Google Cloud Platform using a temporary cloud sandbox.

The application consists of:

- HTML, CSS and JavaScript frontend
- NGINX web server and reverse proxy
- Python Flask REST API
- Cloud SQL for MySQL
- Regional External Application Load Balancer
- Zonal Managed Instance Group with CPU-based autoscaling

## 2. Infrastructure Configuration

| Resource | Configuration |
|----------|---------------|
| Region | us-central1 |
| VPC | vpc-1 |
| Backend subnet | 10.0.0.0/24 |
| Frontend subnet | 10.0.1.0/24 |
| Proxy-only subnet | 10.0.10.0/24 |
| Backend zone | us-central1-c |
| Frontend zone | us-central1-f |
| Machine type | e2-medium |
| Operating system | Ubuntu 26.10 Minimal |
| Database | Cloud SQL for MySQL 8.4.13 |

## 3. VPC and Networking

Create a custom-mode VPC and separate subnets
for the frontend and backend compute instances.

Create a regional managed proxy subnet for the
regional external Application Load Balancer.

Recommended firewall configuration:

| Traffic | Port | Source |
|---------|------|--------|
| SSH | 22 | Authorized administrative access |
| HTTP health checks | 8080 | 35.191.0.0/16, 130.211.0.0/22 |
| Load balancer proxy | 8080 | 10.0.10.0/24 |
| Flask API | 5000 | Frontend subnet |

Direct public access to application instances should
be restricted after load balancer validation.

![VPC Network](../screenshots/01-vpc-network.jpg)

## 4. Cloud SQL Deployment

Create a Cloud SQL for MySQL instance.

The sandbox deployment used MySQL 8.4 with
2 vCPUs, 8 GB RAM and 10 GB SSD storage.

The database used public IP connectivity during
the lab. Private connectivity or an authenticated
Cloud SQL connector is recommended for future deployments.

Configure the application database and user.

Use backend/test.sql only for initial test database
setup. This script contains DROP TABLE statements
and must not be run against a database containing
important production data.

![Database Connection](../screenshots/02-cloud-sql-connection.jpg)

![Schema Import](../screenshots/03-database-schema-import.jpg)

## 5. Backend Deployment

Create a Compute Engine VM in the backend subnet.

Install Python, Git and virtual environment support.

```bash
sudo apt update
sudo apt install -y git python3 python3-venv
```

Clone the repository:

```bash
git clone https://github.com/VENKATASUBBARAO13/gcp-full-stack-cloud-deployment.git

cd gcp-full-stack-cloud-deployment/backend

python3 -m venv venv
source venv/bin/activate

python -m pip install -r requirements.txt
cp .env.example .env
```

Edit the environment file with the actual Cloud SQL
connection details and SMTP credentials.

Never commit the real .env file.

Start the Flask application:

```bash
python app.py
```

For temporary background execution:

```bash
nohup python app.py > backend.log 2>&1 < /dev/null &
```

Use only one startup method.

Validate the backend:

```bash
curl http://localhost:5000/api
ss -tuln | grep :5000
```

![Backend Health](../screenshots/04-backend-api-health.jpg)

## 6. Frontend Deployment

Create a Compute Engine VM in the frontend subnet.

Install NGINX and Git:

```bash
sudo apt update
sudo apt install -y nginx git
```

Clone the application repository and prepare its
static frontend files.

```bash
git clone https://github.com/VENKATASUBBARAO13/gcp-full-stack-cloud-deployment.git
cd gcp-full-stack-cloud-deployment/frontend

mkdir -p ~/nginx-app/html
cp -r ./* ~/nginx-app/html/
cp -r main/* ~/nginx-app/html/
```

Configure NGINX to listen on port 8080 and proxy
/api requests to the backend VM private IP
on port 5000.

The original sandbox used a separate user-managed
NGINX process with its own configuration, document
root, PID file, logs and temporary directories.

Start that process after preparing its configuration:

```bash
nginx -t -p "$HOME/nginx-app/" -c "$HOME/nginx-app/nginx.conf"

nginx -p "$HOME/nginx-app/" -c "$HOME/nginx-app/nginx.conf"
```

Validate the frontend:

```bash
curl -I http://localhost:8080
curl http://BACKEND_PRIVATE_IP:5000/api
```

![NGINX Configuration](../screenshots/05-nginx-configuration.jpg)

## 7. Application Load Balancer

Create an unmanaged instance group containing
the original frontend VM.

Configure a named port:

- Name: http
- Port: 8080

Create a Regional External Application Load Balancer.

| Setting | Value |
|---------|-------|
| Region | us-central1 |
| Frontend protocol | HTTP |
| Frontend port | 80 |
| Network tier | Standard |
| Backend protocol | HTTP |
| Named port | http |
| Backend port | 8080 |
| Health check | HTTP GET / |
| Health check interval | 5 seconds |
| Health check timeout | 5 seconds |

Confirm that the backend reports a healthy instance
and the application loads through the load balancer IP.

![Load Balancer](../screenshots/10-load-balancer-configuration.jpg)

![Health Check](../screenshots/11-load-balancer-health.jpg)

## 8. Custom Image

Create a custom image from the configured frontend
VM boot disk.

Image name:

playvault-frontend-image

A custom image preserves disk contents, not running
application processes.

Ensure application startup is automated when
creating new instances.

![Custom Image](../screenshots/12-custom-image.jpg)

## 9. Instance Template

Create a regional instance template using
the custom frontend image.

| Setting | Value |
|---------|-------|
| Name | playvault-frontend-template |
| Machine type | e2-medium |
| Boot image | playvault-frontend-image |
| Boot disk | 10 GB balanced persistent disk |
| Network | vpc-1 |
| Subnet | subnet-2 |
| Network tag | frontend-server |

Configure a startup script to start the custom
NGINX process using the existing application user.

Example template startup script:

```bash
#!/bin/bash
set -e

APP_USER="YOUR_IMAGE_APPLICATION_USER"
APP_DIR="/home/$APP_USER/nginx-app"

if curl -fsS --max-time 5 http://localhost:8080/ >/dev/null; then
    exit 0
fi

rm -f "$APP_DIR/nginx.pid"

runuser -u "$APP_USER" -- /usr/sbin/nginx \
    -t -p "$APP_DIR/" -c "$APP_DIR/nginx.conf"

runuser -u "$APP_USER" -- /usr/sbin/nginx \
    -p "$APP_DIR/" -c "$APP_DIR/nginx.conf"
```

Replace the application username with the actual
account stored in the custom image.

![Instance Template](../screenshots/13-instance-template.jpg)

## 10. Managed Instance Group

Create a stateless zonal Managed Instance Group.

| Setting | Value |
|---------|-------|
| Name | playvault-frontend-mig |
| Zone | us-central1-f |
| Template | playvault-frontend-template |
| Minimum instances | 1 |
| Maximum instances | 3 |
| CPU target | 60% |
| Named port | http:8080 |

Verify that NGINX starts automatically on the
first managed VM.

Attach the MIG to the existing load balancer backend
service and wait for the health check to pass.

Remove the old unmanaged group only after validating
the new backend.

![Managed Instance Group](../screenshots/15-managed-instance-group.jpg)

![MIG Integration](../screenshots/16-mig-load-balancer-integration.jpg)

## 11. Autoscaling Test

CPU load was generated on the managed frontend VM
during a controlled sandbox experiment.

GCP automatically increased the group size
from one instance to three instances.

![Autoscaling Policy](../screenshots/14-autoscaling-policy.jpg)

![Scale-out Result](../screenshots/17-autoscaling-scale-out.jpg)

## 12. Database Monitoring

Cloud SQL System Insights and Query Insights were
used to inspect database resource utilization
and executed SQL queries.

![System Insights](../screenshots/08-cloud-sql-system-insights.jpg)

![Query Insights](../screenshots/09-cloud-sql-query-insights.jpg)

## 13. Troubleshooting

| Problem | Diagnostic |
|---------|------------|
| Website timeout | Check firewall rules and application port |
| Default NGINX page | Verify port 8080 and custom web root |
| Flask connection refused | Verify Python process and port 5000 |
| Address already in use | Identify existing listening process |
| Unhealthy load balancer backend | Check named port and health check |
| API error | Review NGINX proxy and database connectivity |
| New MIG instance unhealthy | Check startup script execution |

## 14. Limitations and Cleanup

- HTTPS was not completed because of sandbox permissions.
- The frontend MIG was zonal, not multi-zone.
- Backend high availability was not implemented.
- Autoscaling scale-in and autohealing were not validated.
- The Flask development server was used for demonstration.
- Some deployment commands are reusable examples rather
  than a fully automated installation procedure.

All sandbox resources were subsequently removed.
The screenshots provide historical deployment evidence;
the demonstration environment is no longer running.
