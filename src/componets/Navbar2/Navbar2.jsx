import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, PackagePlus, LogOut } from "lucide-react";

function Navbar2() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClasses =
    "relative flex items-center gap-2 px-3 py-1 rounded-md font-semibold overflow-hidden transition-all duration-300 " +
    "before:absolute before:left-0 before:top-0 before:h-full before:w-0 before:bg-yellow-400 before:transition-all before:duration-300 " +
    "hover:before:w-full hover:text-black";

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-xl font-bold">
            <Link to="/store">MyStore</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/store/product" className={linkClasses}>
              <PackagePlus size={18} className="relative z-10" />
              <span className="relative z-10">Product</span>
            </Link>

            <Link to="/store/create" className={linkClasses}>
              <PackagePlus size={18} className="relative z-10" />
              <span className="relative z-10">Create Product</span>
            </Link>

            <Link to="/store/logout" className={linkClasses}>
              <LogOut size={18} className="relative z-10" />
              <span className="relative z-10">Logout</span>
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-700 px-4 pb-4 space-y-3">
          <Link
            to="/store/product"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
            onClick={() => setIsOpen(false)}
          >
            <PackagePlus size={18} />
            <span>Product</span>
          </Link>

          <Link
            to="/store/create"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
            onClick={() => setIsOpen(false)}
          >
            <PackagePlus size={18} />
            <span>Create Product</span>
          </Link>

          <Link
            to="/store/logout"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
            onClick={() => setIsOpen(false)}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar2;
