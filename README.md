# NGO Registration and Donation Management System

A secure, full-stack web application built with **Next.js 14**, **MongoDB**, and **Stripe** for handling NGO registrations and donations.

## Features
- **Authentication**: Secure Login/Register with Role-Based Access (User/Admin).
- **Donations**: Stripe Checkout integration (Test Mode) with secure Webhook verification.
- **Dashboards**:
    - **User**: View donation history and status.
    - **Admin**: View total platform stats and all donation records.
- **Modern UI**: Built with Tailwind CSS and Lucide Icons for a premium aesthetic.

## Tech Stack
-   **Frontend**: Next.js (App Router), Tailwind CSS, Lucide React
-   **Backend**: Next.js API Routes, NextAuth.js
-   **Database**: MongoDB (Mongoose)
-   **Payments**: Stripe

## Setup Instructions

1.  **Clone the repository** (if not already local).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Rename/Create `.env.local` and fill in the following:
    ```env
    # Database
    MONGODB_URI=your_mongodb_connection_string

    # Auth
    NEXTAUTH_URL=http://localhost:3000
    NEXTAUTH_SECRET=your_auth_secret

    # Stripe
    STRIPE_SECRET_KEY=sk_test_...
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
    STRIPE_WEBHOOK_SECRET=whsec_...
    ```
4.  **Run the Development Server**:
    ```bash
    npm run dev
    ```
5.  **Open** [http://localhost:3000](http://localhost:3000).

## Testing
-   **Register** a new user.
-   **Donate** using Stripe Test Card (e.g., `4242 4242 4242 4242`).
-   To access **Admin Dashboard**, manually change a user's `role` to `'admin'` in your MongoDB collection.
