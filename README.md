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

### Cloud & Backend
- Amazon S3 – Static website hosting
- AWS (EC2 / Lambda / API Gateway) – Backend services
- DynamoDB / RDS – AQI data storage
- CloudWatch – Monitoring and logs

## Deployment
The application frontend is developed in VS Code and deployed on AWS.  
All AQI data is securely stored and accessed using AWS services.

## Live Demo
🔗 <YOUR_AWS_DEPLOYMENT_URL>

## Setup (Local Development)
```bash
git clone https://github.com/<JayantNain841>/aqi-index.git
cd aqi-index
npm install
npm run dev
