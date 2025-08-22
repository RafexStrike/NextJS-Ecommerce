import { Inter } from 'next/font/google';
import Link from 'next/link';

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
          <Link href="/" className="btn btn-ghost text-xl">BengalTech</Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li><Link href="/products">Products</Link></li>
            {session ? (
              <>
                <li><Link href="/dashboard/add-product">Add Product</Link></li>
                <li><form action="/api/auth/signout" method="post">
                  <button type="submit">Logout</button>
                </form></li>
              </>
            ) : (
              <li><Link href="/login">Login</Link></li>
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
