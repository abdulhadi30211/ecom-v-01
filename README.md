# Marketplace Full-Stack Application

## Project Overview

This is a full-stack e-commerce marketplace application featuring:

- **Backend**: Node.js, Express, MySQL with REST API, JWT Authentication, Role-based Access Control (Admin, Seller, User).
- **Frontend**: Next.js 14 React application with Tailwind CSS, React Query, JWT authentication, product browsing, cart, checkout, user profiles, seller and admin dashboards.
- **Admin Panel**: React Admin application with resources for managing users, products, and orders.
- **Dockerized**: All components containerized with Docker Compose for easy local development.

---

## Features

- User registration, login, and JWT authentication with token refresh.
- Product listing, filtering, searching, product details.
- Shopping cart management (add, update, remove, clear).
- Checkout process simulating payment.
- Seller dashboard to manage own products.
- Admin dashboard with user, product, and order management.
- Role-based route protection and authorization.
- REST API with error handling and input validation.
- Responsive UI styled with Tailwind CSS.
- Docker Compose multi-container setup: MySQL, backend API, frontend, admin panel.

---

## Prerequisites

- Docker (version 20+) and Docker Compose installed.
- Node.js (version 18+) and npm/yarn if running without Docker.
- MySQL client (optional, for direct DB access).

---

## Installation Steps

### Clone repository

