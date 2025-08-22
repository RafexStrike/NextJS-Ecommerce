# TechStore - Next.js 15 E-commerce Demo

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

## Setting up Google Authentication

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy the Client ID and Client Secret to your `.env.local`

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server

## Demo Login

For demonstration purposes, you can use any email/password combination in the credentials login form. This is strictly for demo purposes and should be replaced with proper authentication in a production environment.

## Deployment

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add the environment variables in Vercel's dashboard
4. Deploy!

Remember to:
- Add your production domain to Google OAuth authorized redirect URIs
- Set `NEXTAUTH_URL` to your production URL
- Generate a strong `NEXTAUTH_SECRET`

## License

MIT

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
