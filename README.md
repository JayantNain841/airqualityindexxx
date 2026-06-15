# AQI Index Web Application

## Overview
AQI Index is a web-based application that displays Air Quality Index data in a user-friendly interface. The frontend is developed locally using VS Code and deployed on AWS, while AQI data is stored and managed using AWS cloud services.

## Features
- Real-time AQI data display
- Clean and responsive UI
- Cloud-based data storage
- Scalable AWS deployment

## Tech Stack
### Frontend
- React (Vite)
- TypeScript
- Tailwind CSS
- shadcn-ui

## Cloud Deployment (AWS)
- Deployed the frontend as a static website on Amazon S3
- Configured AWS services to store and retrieve AQI data during the lab
- Tested application functionality using AWS-managed resources
- Cleaned up AWS resources after lab completion

- Amazon S3 – Static website hosting
- AWS (EC2 / Lambda / API Gateway) – Backend services
- DynamoDB / RDS – AQI data storage
- CloudWatch – Monitoring and logs

## Deployment
The application frontend is developed in VS Code and deployed on AWS.  
All AQI data is securely stored and accessed using AWS services.

## Deployment Status
This project was developed and deployed on AWS as part of a cloud lab environment.
After successful testing and validation, the AWS resources were terminated upon lab completion to avoid unnecessary costs.

The application can be redeployed on AWS (such as Amazon S3, EC2, or CloudFront) using the same configuration.


## Setup (Local Development)
```bash
git clone https://github.com/JayantNain841/air-quality-index.git
cd aqi-index
npm install
npm run dev
