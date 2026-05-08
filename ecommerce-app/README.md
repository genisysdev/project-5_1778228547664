# E-commerce Application

This is a full-stack e-commerce application built with React, Node.js (Express), and MongoDB.

## Project Structure

```
ecommerce-app/
├── backend/          # Node.js Express backend
└── frontend/         # React frontend
```

## Setup Instructions

Follow these steps to get the project up and running on your local machine.

### 1. Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd ecommerce-app/backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Copy the `.env.example` file and rename it to `.env`. Update the values accordingly.
    ```bash
    cp .env.example .env
    ```
    *Example `.env` content:*
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/ecommerce
    JWT_SECRET=a_very_secret_jwt_key_for_auth
    # Optionally, for email service (if implemented)
    # EMAIL_SERVICE_HOST=smtp.example.com
    # EMAIL_SERVICE_PORT=587
    # EMAIL_SERVICE_USER=your_email@example.com
    # EMAIL_SERVICE_PASS=your_email_password
    ```

4.  **Start the backend server:**
    ```bash
    npm run dev
    ```
    The backend server will run on `http://localhost:5000` (or the `PORT` specified in your `.env` file).

### 2. Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd ecommerce-app/frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Copy the `.env.example` file and rename it to `.env`. Update the values accordingly.
    ```bash
    cp .env.example .env
    ```
    *Example `.env` content:*
    ```
    REACT_APP_API_URL=http://localhost:5000/api
    ```

4.  **Start the frontend development server:**
    ```bash
    npm start
    ```
    The React app will open in your browser, usually at `http://localhost:3000`.

## User Stories Covered (Initial Structure)

This initial setup provides placeholders and basic routes/components for the following user stories:

*   **Product Management:** Search for Products, View Product Details
*   **Cart & Checkout:** Add Product to Cart, Manage Shopping Cart, Proceed to Checkout, Capture Shipping Address, Capture Payment Information (placeholder), Process Payment (placeholder)
*   **Order Management:** Confirm Order Placement, View Order History
*   **User Management:** Manage User Profile (Registration, Login, Profile View)

## Next Steps

*   **Implement actual logic:** Fill in the controller and service functions with real database operations and business logic.
*   **Enhance UI:** Develop detailed UI components for product display, cart, checkout, etc.
*   **Error Handling & Validation:** Add robust error handling and input validation on both frontend and backend.
*   **Payment Gateway Integration:** Replace payment placeholders with actual integration (e.g., Stripe, PayPal).
*   **Email Service Integration:** Configure a real email service for order confirmations.
*   **Testing:** Write unit, integration, and end-to-end tests for all features.