# Indian Overseas Bank - Adaptive KYC Infrastructure

This repository contains the frontend React source code for the "Adaptive Portable KYC" system, leveraging AI Risk monitoring, Blockchain ledgers, and Zero-Knowledge Proof validations.

## 🚀 Getting Started

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Install Dependencies**:
   Open a terminal in this directory and run:
   ```bash
   npm install
   ```
   *(This will install React, React Router, Vite, Tailwind CSS, Axios, and Lucide React icons.)*

2. **Add Your Logo**:
   I noticed you have a specific logo you want to use. Please create a folder named `public` in the root of this project (next to `package.json`) and save your logo image inside it as `logo.png`.
   ```
   kyc-app/
   ├── public/
   │   └── logo.png
   ├── src/
   ...
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173/` (or the URL provided in the terminal).

## 🗂️ Project Structure

- `/src/components` - Reusable UI elements (Cards, Buttons, Status Badges, Progress Loaders).
- `/src/pages` - Page views grouped by routing domains (Admin, Customer, Tools).
- `/src/context` - Simple Context API implementation for mocked State Management (Roles & Sessions).

Enjoy!
