import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import { Mail, Phone,  ArrowUp } from "lucide-react";
import {
  Car,
  ChevronRight,
  DraftingCompass,
  Eye,
  Heart,
  LocationEdit,
  MailCheck,
  MailOpen,
  MapPin,
  PhoneCall,
  Plug,
  Plus,
  RefreshCcw,
  SearchSlash,
} from "lucide-react";
import categories from "../data/categories";
import subBanners from "../data/subBanners";
import bestsaller from "../data/bestsaller";
import featuredProducts from "../data/featuredProducts";
import blog from "../data/blog";
import slider1 from "../Pages/slider-01__51787.jpg";
import slider2 from "../Pages/slider-02__58525.jpg";
import bottombanner1 from "../Pages/bottom-banner-01.jpg";
import bottombanner2 from "../Pages/bottom-banner-02.jpg";

import blog1 from "../Pages/blog-1.jpg";
import blog2 from "../Pages/blog-2.jpg";
import blog3 from "../Pages/blog-3.jpg";
import blog4 from "../Pages/blog-4.jpg";
import blog5 from "../Pages/blog-5.jpg";
import { Card } from "antd";

const Flexbody2 = () => {
  const [rating, setRating] = useState(4);
  return (
    <div>
      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden ">
        <Splide
          options={{
            type: "loop",
            focus: "center",
            perPage: 1, // Desktop default
            autoplay: false,
            gap: "1rem",
            pauseOnHover: true,
            speed: 1000,
            arrows: true,
            pagination: false,
            //   breakpoints: {
            //     1024: {
            //       perPage: 2,   // ✅ Tablet me 2
            //     },
            //     640: {
            //       perPage: 1,   // ✅ Mobile me 1
            //     },
            //   },
          }}
          aria-label="My React Splide Example"
        >
          <SplideSlide>
            <div className=" py-24">
              <div className="relative ">
                <img src={slider1} alt="" className="h-96 w-full " />

                <div className="absolute top-20 left-20 text-white space-y-7">
                  <h1 className="text-3xl font-light">GO SOLO</h1>
                  <h2 className="text-3xl font-bold">
                    Headphone & Smartbr <br /> Gadgets
                  </h2>

                  <div className="flex items-center bg-yellow-500 w-34 p-2 rounded-md py-1 text-black font-semibold cursor-pointer  transition-all duration-300 hover:w-38">
                    <Link className="relative">Shope Now</Link>
                    <span className=" absolute right-44">
                      <ChevronRight className="bg-black text-yellow-500 rounded-full py-1" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className=" py-24">
              <div className="relative ">
                <img src={slider2} alt="" className="h-96 w-full " />

                <div
                  className='      absolute 
        top-20 
        left-20 
   
        
        md:left-auto md:right-20 
        text-white space-y-7
      "'
                >
                  <h1 className="text-3xl font-light">Weekend SALE</h1>
                  <h2 className="text-3xl font-bold">
                    Save 50% OFF On Shope & Smartbr <br /> Gadgets
                  </h2>

                  <div className="flex items-center bg-yellow-500 w-34 p-2 rounded-md py-1 text-black font-semibold cursor-pointer  transition-all duration-300 hover:w-38">
                    <Link className="relative">Shope Now</Link>
                    <span className=" absolute left-30">
                      <ChevronRight className="bg-black text-yellow-500 rounded-full py-1" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SplideSlide>
        </Splide>
      </div>
      {/* shop categories */}
      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden py-4 ">
        <div className="flex items-center ">
          <h1 className=" text-black font-bold  text-2xl pe-8">
            Shop Categories
          </h1>
          <p className="border-t-4 border-gray-400 w-[82%]"></p>
        </div>
        <div className="  px-10 md:grid grid-cols-5 gap-6 mt-4 md:px-0">
          {categories.map((cat, idx) => (
            <div>
              <div key={idx}>
                <div className="group">
                  <img
                    src={cat.img}
                    alt=""
                    className=" hover:scale-110 transition-all duration-500 "
                  />
                  <div className="py-4 space-y-5">
                    <h1
                      className="
       text-2xl font-serif 
      text-gray-500
      relative
      inline-block
      overflow-hidden"
                    >
                      {" "}
                      <span
                        className="
        absolute 
        bg-gradient-to-r from-amber-500 to-gray-900 
        bg-[length:0%_100%] bg-left bg-no-repeat 
        group-hover:bg-[length:100%_100%] 
        transition-all duration-700 ease-out 
        text-transparent bg-clip-text
      "
                      >
                        {cat.title}
                      </span>
                      {cat.title}
                    </h1>
                    <ul>
                      {cat.items.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-center ${
                            i === cat.items.length - 1
                              ? "text-gray-800"
                              : "text-gray-500 "
                          }`}
                        >
                          <ChevronRight />
                          <Link className="text-[20px]">{item}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subBanners.map((banner, idx) => (
            <div className="relative" key={idx}>
              <img src={banner.img} alt="" className="rounded-2xl w-full " />
              <div className="absolute top-15  right-6 space-y-1">
                <p className="text-white text-lg sm:text-xl font-light">
                  {banner.subtitle}
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  {banner.title}
                </h1>
                <div className="flex items-center justify-center w-28 sm:w-32 bg-yellow-500 mt-4 p-2 rounded-3xl transition-all duration-300 hover:w-36">
                  <Link className="relative text-sm sm:text-base">
                    {banner.button}
                  </Link>
                  <span
                    className={`absolute  bg-black text-white rounded-2xl ${
                      idx === 0 ? "right-6" : idx === 1 ? "right-7" : "right-1"
                    }`}
                  >
                    <ChevronRight />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Product */}
      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden">
        <div>
          <div className="flex items-center py-5 ">
            <h1 className=" text-black font-bold  text-2xl pe-8">
              {" "}
              Featured Products
            </h1>
            <p className="border-t-4 border-gray-400 w-[82%]"></p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-5 pb-20">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="border-1 border-gray-300 space-y-1 relative group overflow-hidden"
            >
              <img
                src={product.img}
                alt=""
                className="w-full group-hover:scale-95 transition-all duration-300 group-hover:"
              />
              <hr className="text-gray-500" />
              <div className="relative border-t-2 border-gray-500 ">
                <div className="absolute right-5 -top-6">
                  <Link className="group flex items-center text-white">
                    <span
                      className="bg-gray-900 w-10 h-10 rounded-full flex items-center justify-center 
                     transition-all duration-500 group-hover:w-40 group-hover:bg-yellow-400 relative"
                    >
                      {/* Plus symbol */}
                      <p className=" absolute text-white text-2xl transition-all duration-500 group-hover:opacity-0">
                        +
                      </p>

                      {/* Choose Options text */}
                      <span className="ml-2 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500">
                        + {product.option}
                      </span>
                    </span>
                  </Link>
                </div>
                <div className="text-center space-y-2 pt-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{ color: "#FFC107", fontSize: "24px" }}
                    >
                      {i < product.rating ? "★" : "☆"}
                    </span>
                  ))}
                  <p className="text-[20px] group-hover:opacity-0 transition-transform duration-500">
                    {product.title}
                  </p>
                  <span className="text-2xl font-medium group-hover:opacity-0 transition-transform duration-500">
                    {" "}
                    $ {product.price.toFixed(2)}
                  </span>
                  <div className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-2 text-white p-4 bg-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <Heart className="hover:text-gray-950" />|
                    <RefreshCcw className="hover:text-gray-950" />|
                    <Eye className="hover:text-gray-950" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
{/* Best Seller */}
      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden bg-gray-100">
        <div>
          <div className="flex items-center py-5 ">
            <h1 className=" text-black font-bold  text-2xl pe-8">
              Best Sellers
            </h1>
            <p className="border-t-4 border-gray-400 w-[82%]"></p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-20">
          {bestsaller.map((product) => (
            <div
              key={product.id}
              className="border-1 border-gray-300 space-y-1 relative group overflow-hidden"
            >
              <img
                src={product.img}
                alt=""
                className="w-full group-hover:scale-95 transition-all duration-300 group-hover:"
              />
              <hr className="text-gray-500" />
              <div className="relative border-t-2 border-gray-500 bg-white">
                <div className="absolute right-5 -top-6">
                  <Link className="group flex items-center text-white">
                    <span
                      className="bg-gray-900 w-10 h-10 rounded-full flex items-center justify-center 
                     transition-all duration-500 group-hover:w-40 group-hover:bg-yellow-400 relative"
                    >
                      {/* Plus symbol */}
                      <p className=" absolute text-white text-2xl transition-all duration-500 group-hover:opacity-0">
                        +
                      </p>

                      {/* Choose Options text */}
                      <span className="ml-2 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500">
                        + {product.option}
                      </span>
                    </span>
                  </Link>
                </div>

                <div className="text-center space-y-2 pt-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{ color: "#FFC107", fontSize: "24px" }}
                    >
                      {i < product.rating ? "★" : "☆"}
                    </span>
                  ))}
                  <p className="text-[20px] ">{product.title}</p>
                  <span className="text-2xl font-medium">
                    {" "}
                    $ {product.price.toFixed(2)}
                  </span>
                  <div className="text-center text-gray-500 italic mb-2">
                    Available : {product.stock}
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full">
                    <div
                      className="h-3 bg-yellow-400 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          (product.stock / product.maxStock) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-2 text-white p-4 bg-yellow-500 translate-y-30 group-hover:translate-y-5 transition-transform duration-500">
                    <Heart className="hover:text-gray-950" />|
                    <RefreshCcw className="hover:text-gray-950" />|
                    <Eye className="hover:text-gray-950" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden">
        <div className=" grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className="   grid col-span-2 ">
            <div className="relative  ">
                 <img src={bottombanner1} alt="" className="" />
                 <div className="  absolute top-15 right-40 text-white space-y-2">
                  <p className="text-2xl">New Generation</p>
                  <h1 className="text-3xl">

New Redmi Note 8 Pro.</h1>
 <div className="flex items-center bg-yellow-500 w-34 px-4 py-2 rounded-3xl  text-white font-semibold cursor-pointer  transition-all duration-300 hover:w-38">
                    <Link className="relative">Shope Now</Link>
                    <span className=" absolute right-42">
                      <ChevronRight className="bg-black text-yellow-500 rounded-full " />
                    </span>
                  </div>
                 </div>
            </div>

          </div>

            <div className="grid col-span-1 ">
            <div className="relative">
                 <img src={bottombanner2} alt="" className="" />
                 <div className="absolute top-15 left-10 text-white space-y-2">
                  <p className="text-2xl">New Arrivals</p>
                  <h1 className="text-3xl text-black font-bold">

Headset <br /> With Mic Pro.</h1>
 <div className="flex items-center bg-yellow-500 w-34 px-4 py-2 rounded-3xl  text-white font-semibold cursor-pointer  transition-all duration-300 hover:w-38">
                    <Link className="relative">Shope Now</Link>
                    <span className=" absolute left-29">
                      <ChevronRight className="bg-black text-yellow-500 rounded-full " />
                    </span>
                  </div>
                 </div>
            </div>

          </div>

        </div>
         

          <div>
            
          </div>

         </div> */}

      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Banner 1 - Large */}
          <div className="lg:col-span-2">
            <div className="relative w-full h-full">
              <img
                src={bottombanner1}
                alt=""
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute top-6 left-6 sm:top-10 sm:left-10 lg:top-16 lg:left-20 text-white space-y-2 max-w-[80%]">
                <p className="text-lg sm:text-xl lg:text-2xl">New Generation</p>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
                  New Redmi Note 8 Pro.
                </h1>
                <div className="flex items-center bg-yellow-500 px-4 py-2 rounded-3xl text-black font-semibold cursor-pointer w-32 transition-all duration-300 hover:w-36 mt-2">
                  <Link className="relative">Shop Now</Link>
                  <span className=" absolute left-28">
                    <ChevronRight className="bg-black text-yellow-500 rounded-full " />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Banner 2 - Small */}
          <div className="relative w-full h-full">
            <img
              src={bottombanner2}
              alt=""
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute top-6 left-6 sm:top-10 sm:left-10 text-white space-y-2 max-w-[80%]">
              <p className="text-lg sm:text-xl">New Arrivals</p>
              <h1 className="text-xl sm:text-2xl lg:text-3xl text-black font-bold">
                Headset <br /> With Mic Pro.
              </h1>
              <div className="flex items-center bg-yellow-500 px-4 py-2 rounded-3xl text-black font-semibold cursor-pointer w-32 transition-all duration-300 hover:w-36 mt-2">
                <Link className="relative">Shop Now</Link>
                <span className=" absolute left-28">
                  <ChevronRight className="bg-black text-yellow-500 rounded-full " />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[95%] mx-auto mt-8 px-4 overflow-hidden">
        <div>
          <div className="flex items-center py-5 ">
            <h1 className=" text-black font-bold  text-2xl pe-8">
              Latest Blog
            </h1>
            <p className="border-t-4 border-gray-400 w-[82%]"></p>
          </div>
          <Splide
            options={{
              type: "loop",
              focus: "center",
              perPage: 3, // Desktop default
              autoplay: true,
              gap: "1rem",
              pauseOnHover: true,
              speed: 1000,
              arrows: false,
              pagination: false,
              breakpoints: {
                1024: {
                  perPage: 2, // ✅ Tablet me 2
                },
                640: {
                  perPage: 1, // ✅ Mobile me 1
                },
              },
            }}
            aria-label="My React Splide Example"
          >
            {blog.map((blog, idx) => (
              <SplideSlide key={idx}>
                <div className="border-2 border-gray-400 rounded-lg overflow-hidden p-2 space-y-2 group relative  ">
                  <div className=" group transition-all overflow-hidden duration-500 hover:scale-95 ">
                    <img
                      src={blog.img}
                      alt=""
                      className="w-full h-full object-cover   "
                    />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className=" absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 
                  rounded-full p-4 border-2 border-white opacity-0 
                  group-hover:opacity-100 transition-opacity duration-500">
                    <SearchSlash className=" text-white" />
                  </div>

                  <div className="text-center">
                    <h1 className="text-gray-950">{blog.title}</h1>
                    <p className="text-gray-500">{blog.subtitle}</p>
                  </div>
                </div>
              </SplideSlide>
            ))}
          </Splide>
        </div>
      </div>

      <div className="bg-yellow-500 mt-10">
                <div className="max-w-full  px-4 py-4 mx-auto pt-6">
                  <div className="md:grid grid-cols-4 gap-3 flex flex-col md:flex-row items-center w-full ">
                 
                  <div className="col-span-1">
                    <div className="flex items-center gap-2 ">
                     <MailOpen/>
                      <h1 className="text-2xl"> Sign Up For Newsletter</h1>
                    </div>
                  </div>

                  <div className="col-span-1">
                    <div className="flex items-center gap-2 ">
                     
                      <h1 className=""> ...and receive $20 coupon on next shopping</h1>
                    </div>
                  </div>



                    <div className=" w-full col-span-2 ">
                      <div className="flex items-center bg-white justify-between  h-12 rounded-3xl w-full m-0">
                        <input
                          type="text"
                          placeholder="Your email address"
                          className="placeholder-gray-600 focus:outline-none focus:ring-0 ring-yellow-400 w-[70%] text-gray-900 h-full text-sm border-none shadow-none px-3"
                        />
                        <button
                          className="bg-gray-950 w-[30%] py-1 rounded-3xl font-semibold focus:outline-none h-full text-white border-none shadow-none relative overflow-hidden transition-all duration-300 "
                        >
                          <span className="relative z-10">SUBSCRIBE</span>
                        </button>
                      </div>
                    </div>
      
                   
      
                  
                </div>
              </div>
    </div>



 
    
<div className="bg-gray-950">
     <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Info */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Info</h3>
          <p className="flex items-start gap-2 text-gray-500">
            <MapPin className="w-5 h-5 text-yellow-400 mt-1" />
            A-111, Acme Widgets <br />
            123 Widget Street <br />
            Acmeville, AC 12345 <br />
            United States of America
          </p>
          <p className="flex items-center gap-2 mt-3 text-gray-500">
            <Mail className="w-5 h-5 text-yellow-400" />
            support@yourstore.com
          </p>
          <p className="flex items-center gap-2 mt-3 font-bold text-white">
            <Phone className="w-5 h-5 text-yellow-400" />
            1-999-564-666
          </p>
        </div>

        {/* Navigate */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Navigate</h3>
          <ul className= "grid grid-cols-2 space-y-2 space-x-2 text-gray-500">
            <li>About Us</li>
            <li>Affiliate</li>
            <li>Terms & Conditions</li>
            <li>Blog</li>
            <li>Contact Us</li>
            <li>Return Policy</li>
            <li>Shipping & Returns</li>
            <li>Sitemap</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Categories</h3>
          <ul className="grid grid-cols-2 gap-y-3 gap-x-2 text-gray-500">
            <li>Shop All</li>
            <li>Electronic</li>
            <li>Gaming Accessories</li>
            <li>Accessories & Supplies</li>
            <li>Speakers</li>
            <li>Home Audio</li>
            <li>Office Electronics</li>
            <li>Camera & Photo</li>
            <li>Video Games</li>
            <li>Television & Video</li>
            <li>Headphones</li>
          </ul>
        </div>

        {/* Popular Brands */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Popular Brands</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "OFS",
              "Sagaform",
              "Lenovo Mobile",
              "Panasonic",
              "Mountain Climbing",
              "Premium Quality",
              "Trendyzone",
              "View All",
            ].map((brand, idx) => (
              <span
                key={idx}
                className="bg-gray-800 px-3 py-1 rounded-md text-sm hover:bg-yellow-500 hover:text-black cursor-pointer transition"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
</div>













    </div>
  );
};

export default Flexbody2;
