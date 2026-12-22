# Testing and Validation

## Test Environment

- Platform: Google Cloud Platform
- Environment: Pluralsight cloud sandbox
- Deployment date: December 22, 2026
- Application: PlayVault

## Deployment Results

| Test | Result |
|------|--------|
| VPC networking | Passed |
| Cloud SQL connection | Passed |
| Database schema import | Passed |
| Flask API health check | Passed |
| NGINX frontend availability | Passed |
| Frontend-to-backend connectivity | Passed |
| User registration and OTP | Passed |
| Shopping cart | Passed |
| Demo order placement | Passed |
| Order confirmation email | Passed |
| Load balancer health check | Passed |
| Application access through load balancer | Passed |
| Custom image provisioning | Passed |
| Automatic NGINX startup on MIG VM | Passed |
| MIG load balancer integration | Passed |
| Automatic scale-out from 1 to 3 VMs | Passed |
| Cloud SQL System Insights | Verified |
| Cloud SQL Query Insights | Verified |
| Automatic scale-in | Not tested |
| Autohealing recovery | Not tested |
| HTTPS | Not completed |

## Application Validation

The frontend was successfully accessed using NGINX
on port 8080.

The Flask backend returned a successful API health
response on port 5000.

![Application Homepage](../screenshots/06-playvault-homepage.jpg)

The application was tested using demo registration,
shopping cart and checkout workflows.

Payments were simulated and no real payment processing
was performed.

![Order History](../screenshots/07-order-history.jpg)

## Load Balancer Validation

The regional external Application Load Balancer
successfully forwarded HTTP requests to the
frontend instance group on port 8080.

![Healthy Backend](../screenshots/11-load-balancer-health.jpg)

## Autoscaling Experiment

| Parameter | Value |
|-----------|-------|
| Instance group type | Zonal MIG |
| Machine type | e2-medium |
| Minimum instances | 1 |
| Maximum instances | 3 |
| CPU utilization target | 60% |
| Initial instance count | 1 |
| Observed scaled instance count | 3 |

CPU stress was generated on the frontend VM during
a controlled sandbox test.

The autoscaler increased the instance count from
one to three using the configured instance template.

![Successful Scale-out](../screenshots/17-autoscaling-scale-out.jpg)

The group size increase was verified. Application
health across all three instances was not separately
recorded.

## Database Monitoring

Cloud SQL System Insights and Query Insights were
used to observe database performance and SQL queries.

![System Insights](../screenshots/08-cloud-sql-system-insights.jpg)

![Query Insights](../screenshots/09-cloud-sql-query-insights.jpg)

## Troubleshooting Experience

| Issue | Resolution |
|-------|------------|
| Frontend connection timeout | Corrected firewall source configuration |
| Default NGINX welcome page | Identified application listener on port 8080 |
| Flask connection refused | Started the backend application |
| Python package access | Activated the existing virtual environment |
| Address already in use | Identified the existing backend process |
| MIG application startup | Configured startup script in instance template |
| Certificate creation denied | Documented sandbox IAM restriction |

## Conclusion

The project demonstrated successful full-stack cloud
deployment, managed database connectivity, regional
HTTP load balancing and automated frontend scale-out.

The original sandbox has been removed. This document
records the historical experiment and does not represent
a currently running production environment.
