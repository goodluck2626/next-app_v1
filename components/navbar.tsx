import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow lg:px-10">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="hover:text-blue-600 font-bold">
          King's men
        </Link>
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="font-bold">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-600 font-bold">
            Products
          </Link>
          <Link href="/checkout" className="hover:text-blue-600 font-bold">
            Checkout
          </Link>
        </div>
      </div>
      <div className="flex items-center space-x-4"></div>
    </nav>
  );
};
