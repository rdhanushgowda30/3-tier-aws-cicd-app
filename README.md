# 🚀 3-Tier AWS Application (EC2 + Docker + RDS + Frontend + Backend)

## 📖 Introduction
This project demonstrates a **production-like 3-tier architecture** deployed on AWS using **EC2, Docker, and RDS**. It is designed to showcase **Cloud + DevOps engineering skills** including infrastructure setup, containerization, networking, and database integration.

The application consists of:
- **Frontend (Nginx)** → Serves static web content.
- **Backend (Node.js + Express)** → REST API connecting to MySQL database.
- **Database (Amazon RDS MySQL)** → Managed relational database service.

This project is ideal for **resume shortlisting** and **interview discussions**, as it covers:
- Cloud infrastructure (AWS EC2, RDS, Security Groups).
- DevOps practices (Docker containerization).
- Networking (VPC, SG rules).
- Application development (Node.js backend, Nginx frontend).

---

## 🧭 Architecture Diagram
┌───────────────┐
│   Frontend    │
│   (Nginx)     │
└───────▲───────┘
│
│ HTTP (Port 80)
│
┌───────┴───────┐
│   Backend     │
│ (Node.js API) │
└───────▲───────┘
│
│ MySQL (Port 3306)
│
┌───────┴───────┐
│     RDS       │
│   (MySQL)     │
└───────────────┘

---

## 🪜 Step-by-Step Setup Guide

### 1️⃣ Launch EC2 Instance
- **AMI**: Ubuntu 22.04  
- **Type**: t2.micro (Free Tier)  
- **Key Pair**: Download `.pem` file for SSH access.  
- **Security Group Rules**:
  | Type       | Port | Source       |
  |------------|------|--------------|
  | SSH        | 22   | My IP        |
  | HTTP       | 80   | 0.0.0.0/0    |
  | Custom TCP | 3000 | 0.0.0.0/0    |

---

### 2️⃣ Connect to EC2
```bash
chmod 400 key.pem
ssh -i key.pem ubuntu@<EC2_PUBLIC_IP>

sudo apt update -y
sudo apt install docker.io -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ubuntu
newgrp docker
docker --version

git clone https://github.com/<your-username>/3tier-aws-cicd-app.git
cd 3tier-aws-cicd-app

5️⃣ Create RDS (MySQL)
Engine: MySQL

DB Name: three-tier-db

Username: admin

Password: <your-password>

Public Access: YES

RDS Security Group Rule:

MySQL (3306) → Source: EC2 Security Group

6️⃣ Connect to RDS & Create Database
bash
sudo apt install mysql-client -y
mysql -h <RDS_ENDPOINT> -u admin -p
CREATE DATABASE `three-tier-db`;
EXIT;
7️⃣ Backend Setup (Node.js + Docker)
server.js

js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

db.connect();

app.get("/", (req, res) => res.send("Backend is running 🚀"));

app.get("/data", (req, res) => {
  db.query("SELECT NOW() as time", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.listen(3000, () => console.log("Backend running on port 3000"));
Dockerfile

dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
Build & Run Backend

bash
cd backend
docker build -t backend-app .
docker run -d -p 3000:3000 \
-e DB_HOST=<RDS_ENDPOINT> \
-e DB_USER=admin \
-e DB_PASS=<PASSWORD> \
-e DB_NAME=three-tier-db \
backend-app
8️⃣ Frontend Setup (Nginx + Docker)
index.html

html
<!DOCTYPE html>
<html>
<head><title>3 Tier App</title></head>
<body>
  <h1>Frontend is working 🚀</h1>
  <button onclick="loadData()">Load Data</button>
  <pre id="output"></pre>
  <script src="app.js"></script>
</body>
</html>
app.js

js
async function loadData() {
  const res = await fetch("http://<EC2_PUBLIC_IP>:3000/data");
  const data = await res.json();
  document.getElementById("output").innerText =
    JSON.stringify(data, null, 2);
}
Dockerfile

dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
Build & Run Frontend

bash
cd frontend
docker build -t frontend-app .
docker run -d -p 80:80 --name frontend frontend-app
9️⃣ Security Group Final Check
Port 80 → Frontend

Port 3000 → Backend

Port 22 → SSH

🔟 Test Application
Backend API → http://<EC2_PUBLIC_IP>:3000/data

Frontend UI → http://<EC2_PUBLIC_IP> → Click Load Data → JSON response from DB

🎯 Final Result
✔ 3-tier architecture (Frontend + Backend + DB)
✔ Dockerized backend & frontend
✔ AWS EC2 hosting
✔ AWS RDS database
✔ REST API working end-to-end

♻️ How to Reuse
Launch EC2

Install Docker

Create RDS

Clone repo

Build backend

Build frontend

Run containers

Adjust Security Groups

