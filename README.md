# BengalTech - Next.js 15 E-commerce Demo

A modern e-commerce demo built with Next.js 15 (App Router), featuring product listing, authentication, and protected product management.

## Features

- Next.js 15 App Router
- NextAuth.js authentication with Google and demo credentials
- Product listing and detail pages
- Protected product creation
- Dark purple gradient theme using Tailwind CSS + DaisyUI
- Responsive design

## Routes

- `/` - Landing page with hero section and featured products
- `/login` - Authentication page (Google + demo credentials)
- `/products` - Product listing page
- `/products/[id]` - Product detail page
- `/dashboard/add-product` - Protected product creation page (requires authentication)

## Tech Stack

- Next.js 15
- NextAuth.js for authentication
- Tailwind CSS + DaisyUI for styling
- File-based JSON storage (data/products.json)

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd your-repo-name
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` and add your:
   - `NEXTAUTH_SECRET` (generate a strong secret)
   - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` (from Google Cloud Console)
   - `NEXTAUTH_URL` (http://localhost:3000 for local development)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.




