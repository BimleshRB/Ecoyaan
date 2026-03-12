# Ecoyaan Checkout Flow - Take-Home Assignment

## Overview
This is a simplified Checkout Flow built for Ecoyaan using Next.js 15, React, and TypeScript. The application demonstrates proficiency in SSR data fetching, state management, form validation, and responsive UI design.

## Features
- **SSR Data Fetching**: Cart details are fetched using Next.js Server Components.
- **State Management**: Context API is used to manage global state for the cart and checkout progress.
- **Responsive UI**: A modern, responsive design built with Tailwind CSS.
- **Form Validation**: Real-time validation for shipping address (Phone, Email, Required fields).
- **Multi-step Flow**: Sequential steps from Cart -> Shipping -> Payment -> Success.

## Project Structure
- `src/app/page.tsx`: Main server-side entry point with SSR.
- `src/components/`: Reusable UI components (CartItem, OrderSummary, ShippingForm, etc.).
- `src/context/`: State providers for Cart and Checkout.
- `src/data/`: Mock data source.
- `src/app/api/cart/`: Mock API route.

## How to Run Locally

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd ecoyaan-checkout
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in browser**:
    Navigate to [http://localhost:3000](http://localhost:3000)

## Design Decisions
- **Inter Font**: Chosen for its readability and modern look.
- **Vibrant Green Palette**: Reflects Ecoyaan's focus on sustainability and eco-friendliness.
- **Component-Level State**: Kept form state local to the `ShippingForm` to minimize re-renders, while syncing with global context on successful validation.
- **Transitions**: Added `animate-in` classes for smooth screen transitions between steps.

## Deliverables
- [x] Modular and readable code.
- [x] Responsive layout.
- [x] SSR data fetching.
- [x] Form validation.
- [x] Clear README.
