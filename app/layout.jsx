import { Inter } from 'next/font/google';
import { getServerSession } from 'next-auth';
import { authOptions } from '../lib/auth';
import { headers } from 'next/headers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

async function NavBar() {
  const session = await getServerSession(authOptions);

  return (
    <div className="navbar bg-base-200/50 backdrop-blur-sm">
      <div className="container">
        <div className="flex-1">
          <a href="/" className="btn btn-ghost text-xl">BengalTech</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li><a href="/products">Products</a></li>
            {session ? (
              <>
                <li><a href="/dashboard/add-product">Add Product</a></li>
                <li><form action="/api/auth/signout" method="post">
                  <button type="submit">Logout</button>
                </form></li>
              </>
            ) : (
              <li><a href="/login">Login</a></li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer footer-center p-4 bg-base-200/50 text-base-content">
      <div>
        <p>Copyright © 2025 - All rights reserved by BengalTech Ltd</p>
      </div>
    </footer>
  );
}

export const metadata = {
  title: 'BengalTech - Your Premium Tech Shop',
  description: 'Find the best tech products for your needs',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark-purple">
      <body className={inter.className}>
        <NavBar />
        <main className="min-h-screen container py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
