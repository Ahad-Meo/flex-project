import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, User, ShoppingCart, ChevronDown, Menu, X, PhoneCall, Car, Gift } from "lucide-react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import "@splidejs/react-splide/css";
import { Card, Input, Space } from "antd";

const Navbar = ({cart}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const [user,Setuser]= useState(false)
    // For demo, About Us is active. In real app, use location.pathname
  const activeLink = "";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    // { name: "Affiliate", path: "/affiliate" },
    { name: "Return Policy", path: "/return" },
  ];

  return (
    <div>
      <div className="w-full bg-gray-900 text-white ">
        <div className="flex items-center justify-between px-2 py-3 ">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-2xl font-bold">
              <span className="text-yellow-400">flex</span>
              <span>cart</span>
              <ShoppingCart size={32} className="ml-2 text-white" />
            </div>
           
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 rounded transition-all duration-300 font-semibold overflow-hidden group ${
                  activeLink === link.name
                    ? "bg-yellow-400 text-black hover:bg-yellow-500 hover:text-black"
                    : "before:absolute before:left-0 before:top-0 before:h-full before:w-0 before:bg-yellow-400 before:transition-all before:duration-300 hover:before:w-full hover:text-black"
                }`}
                style={{ minWidth: 110, textAlign: "center" }}
              >
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center px-4 py-2 rounded font-semibold hover:text-yellow-400">
                More <ChevronDown size={16} className="ml-1" />
              </button>
              <div className="absolute hidden group-hover:block bg-gray-800 mt-2 rounded shadow-lg min-w-[140px] z-20 p-4">
                <p className="text-gray-300 text-sm">
                  Yahan aapko extra information milay gi.
                </p>
              </div>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <Heart className="cursor-pointer hover:text-yellow-400 " size={22} />
          <div className="relative">
  <button onClick={() => Setuser(!user)}>
    <User className="cursor-pointer hover:text-yellow-400" size={22} />
  </button>
  {user && (
    <div className="absolute right-0 mt-2 w-32 bg-white rounded shadow-lg z-30 border border-gray-200">
      <ul className="py-2">
        <li>
          <Link to='/register' className="block px-4 py-2 text-gray-700 hover:bg-yellow-200 hover:text-black rounded">Register</Link>
        </li>
        <li>
          <Link to='/login' className="block px-4 py-2 text-gray-700 hover:bg-yellow-200 hover:text-black rounded">Login</Link>
        </li>
      </ul>
    </div>
  )}
</div>
           
            <div className="relative cursor-pointer hover:text-yellow-400 flex items-center">
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold px-1 rounded-full">
                {cart.length}
              </span>
            </div>
            <span className="hidden md:inline">Cart</span>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden bg-gray-800 flex flex-col space-y-2 px-6 py-4 z-30">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 rounded font-semibold transition-all duration-300 ${
                  activeLink === link.name
                    ? "bg-yellow-400 text-black"
                    : "hover:bg-yellow-400 hover:text-black"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}

        <div className="bg-gray-950">
          <div className="max-w-full w-full px-4 py-4 mx-auto">
            <div className="md:grid grid-cols-5 gap-3 flex flex-col md:flex-row items-center w-full ">
              <div className="hidden md:block col-span-1 w-full">
                <div className="   relative inline-block text-left">
                  {/* Dropdown Button */}
                  <button
                    onClick={() => setCategoriesOpen(!categoriesOpen)}
                    className="flex py-3 px-2 rounded-md space-x-2 items-center bg-yellow-400 text-sm font-medium text-black hover:bg-yellow-500 focus:outline-none"
                  >
                    <Menu size={26} />
                    <h1 className="">Shop by categories </h1>
                  </button>

                  {/* Dropdown Menu */}
                  {categoriesOpen && (
                    <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-white ring-opacity-5 z-20">
                      <div className="py-1">
                        {/* Child Menu Example */}
                        <div className="relative group">
                          <button className=" w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between transition-all duration-400 group  ">
                              <p>➤ Shop All</p>
                              <ChevronDown className="  group-hover:-rotate-90 transition-all duration-400 " />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Automotive
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Smart Home
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Printers
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Warranties & Services
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Networking Products
                            </a>
                          </div>
                        </div>
                        <div className="relative group">
                          <button className=" w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between  group transition-all duration-400  ">
                              <p>➤ Gaming & Accessories</p>
                              <ChevronDown className="group-hover:-rotate-90 transition-all duration-400 " />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              PalyStation 3
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              PalyStation 4
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              PalyStation Vita
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Sony PSP Xbox 360
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Xbox 360
                            </a>
                          </div>
                        </div>
                        <div className="relative group">
                          <button className="  w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between transition-all duration-400  group ">
                              <p>➤ Accessories & Supplies</p>
                              <ChevronDown className="group-hover:-rotate-90 transition-all duration-400 " />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Powerbank USB
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Tablet Air
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Earphones
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Pendrive USB
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Games accessories
                            </a>
                          </div>
                        </div>
                        <div className="relative group">
                          <button className=" w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between transition-all duration-400  group ">
                              <p>➤ Speakers</p>
                              <ChevronDown className="group-hover:-rotate-90 transition-all duration-400" />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Boomboxes
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Radios
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Portable Speakers
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Minidisc Players
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              MP3 & MP4 Players
                            </a>
                          </div>
                        </div>
                        <div className="relative group">
                          <button className=" w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between transition-all duration-400   group ">
                              <p>➤ Home Audio</p>
                              <ChevronDown className="group-hover:-rotate-90 transition-all duration-400" />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Digital Voice Recorders
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Cassette Players
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Cassette Recorders
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              DVD Players
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              CD Players
                            </a>
                          </div>
                        </div>
                        <div className="relative group">
                          <button className=" w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black">
                            <div className="flex justify-between transition-all duration-400   group ">
                              <p>➤ Offices Electronies</p>
                              <ChevronDown className="group-hover:-rotate-90 transition-all duration-400" />
                            </div>

                            <p className=" border border-gray-200"></p>
                          </button>

                          {/* Child dropdown */}
                          <div className="absolute top-0 left-full hidden group-hover:block w-40 bg-white shadow-md rounded-md">
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Calculators
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Fax Machines
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Cassette Recorders
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Scanners & Accessories
                            </a>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-yellow-200 hover:text-black"
                            >
                              Printers & Accessories
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="hidden md:block w-full col-span-2 ">
                <div className="flex items-center bg-white justify-between p-1 h-12 rounded-md w-full m-0">
                  <input
                    type="text"
                    placeholder="Search the Store"
                    className="placeholder-gray-600 focus:outline-none focus:ring-0 ring-yellow-400 w-[70%] text-gray-900 h-full text-sm border-none shadow-none px-3"
                  />
                  <button
                    className="bg-gray-950 w-[30%] py-1 rounded-md font-semibold focus:outline-none h-full text-white border-none shadow-none relative overflow-hidden transition-all duration-300 before:absolute before:left-0 before:top-0 before:h-full before:w-0 before:bg-yellow-400 before:transition-all before:duration-300 hover:before:w-full hover:text-black group"
                  >
                    <span className="relative z-10">Search</span>
                  </button>
                </div>
              </div>

              <div className=" hidden md:block col-span-1 w-full">
                <div className="flex space-x-2 items-center justify-center bg-gray-900 px-2 focus:outline-none font-semibold rounded-md  cursor-pointer">
                  <PhoneCall/>
                  <h1 className="text-white">Whatsapp: <br />1-99-578-666</h1>
                </div>

              </div>

              <div className=" text-center md:col-span-1  ">
                <div className="bg-white py-3 rounded-md  ">
  <Splide
      options={{
        type: "loop",
        drag: "free",
        focus: "center",
        perPage: 1,
        
        pagination: false,
        arrows: false,
        autoScroll: {
          speed: 1,
        },
       
        
      }}
      extensions={{ AutoScroll }}
      aria-label="Text Auto Scroll Slider"
    >

   <SplideSlide className='  '>
   
        <h2 className=" text-[10px] font-bold text-gray-900 flex items-center">  <Gift/>_giftcard- free shipping on order $99</h2>
      </SplideSlide>
      </Splide>
</div>
 

   
      
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
