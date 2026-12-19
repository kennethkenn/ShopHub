# ShopHub — E-Commerce Platform

A full-stack e-commerce application built with Spring Boot and React. It covers a product catalogue, cart, JWT authentication, order history, a basic checkout flow with Stripe and M-Pesa payment hooks, customer reviews and an admin dashboard.

![ShopHub product catalogue preview](screenshots/preview.png)

## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Product Catalog
![Product Catalog](screenshots/products.png)

### Product Details
![Product Details](screenshots/product_details.png)

### Orders
![Orders](screenshots/orders.png)

## Features

- **Storefront**: Product catalogue with categories, search and sorting, product detail pages and image gallery.
- **Cart & Checkout**: Persistent cart, quantity updates, checkout form and order history.
- **Accounts**: Registration and login with JWT-based authentication; admin role for management.
- **Admin Dashboard**: Order overview, product management and store statistics.
- **Reviews**: Customer product reviews with moderation support.
- **Payments**: Stripe and M-Pesa integration hooks (test credentials required to process real payments).

## Tech Stack

- **Backend**: Java, Spring Boot, Spring Security, Spring Data JPA, Flyway
- **Frontend**: React, Vite, React Router, Axios
- **Database**: PostgreSQL

## Project Structure

```text
ecommerce-backend/    Spring Boot REST API
  src/main/java/com/ecommerce/
    controller/       REST endpoints
    service/          Business logic
    repository/       Data access
    model/            JPA entities
    security/         JWT and authentication
  src/main/resources/
    application.yml
    db/migration/     Flyway scripts
ecommerce-frontend/   React + Vite UI
  src/
    components/
    pages/
    services/
screenshots/          README images
```

## Quick Start

### 1. Database

Create a PostgreSQL database and user:

```sql
CREATE DATABASE ecommerce_db;
CREATE USER ecommerce_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE ecommerce_db TO ecommerce_user;
```

### 2. Backend

Set the required environment variables:

```powershell
set DB_PASSWORD=your_password
set JWT_SECRET=your-256-bit-secret-key-base64-encoded
set STRIPE_SECRET_KEY=sk_test_your_stripe_key
set MPESA_CONSUMER_KEY=your_mpesa_key
set MPESA_CONSUMER_SECRET=your_mpesa_secret
```

Then start the API:

```powershell
cd ecommerce-backend
mvn spring-boot:run
```

The backend starts on `http://localhost:8080`. See `ENVIRONMENT_VARIABLES.md` for the full list of supported variables.

### 3. Frontend

```powershell
cd ecommerce-frontend
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`.

## Default Credentials

Seeded accounts for local development:

- **Admin**: `admin@ecommerce.com` / `admin123`
- **Demo customer**: `demo@example.com` / `admin123`

## API Documentation

See `API_DOCUMENTATION.md` for the endpoint reference.

## Notes

- Payment providers are wired for test mode; real transactions require your own Stripe and M-Pesa credentials.
