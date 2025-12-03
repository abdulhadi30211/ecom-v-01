import Link from "next/link";
import { useAuth } from "./AuthProvider";

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <Link href="/">
          <a className="font-bold text-xl">Marketplace</a>
        </Link>
        <nav className="space-x-4">
          <Link href="/products">
            <a>Products</a>
          </Link>
          <Link href="/cart">
            <a>Cart</a>
          </Link>
          {user ? (
            <>
              <Link href="/profile">
                <a>Profile</a>
              </Link>
              {(user.role === "seller" || user.role === "admin") && (
                <Link href="/seller/dashboard">
                  <a>Seller Dashboard</a>
                </Link>
              )}
              {user.role === "admin" && (
                <Link href="/admin/dashboard">
                  <a>Admin Dashboard</a>
                </Link>
              )}
              <button
                onClick={() => logout()}
                className="ml-2 bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login">
                <a>Login</a>
              </Link>
              <Link href="/auth/register">
                <a>Register</a>
              </Link>
            </>
          )}
        </nav>
      </header>
      <main className="flex-grow container mx-auto px-4 py-6">{children}</main>
      <footer className="bg-gray-200 text-center p-4 mt-auto">
        &copy; {new Date().getFullYear()} Marketplace. All rights reserved.
      </footer>
    </div>
  );
}
