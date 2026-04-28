"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";
import userimg from "../../assets/user.png";
import { usePathname } from 'next/navigation'


const Navbar = () => {
    const pathname = usePathname()

  return (
    <div className="flex justify-between items-center border my-5 p-3 border-gray-300 w-10/12 mx-auto shadow-2xl rounded-2xl">
      <div></div>
      <ul className="flex gap-4 text-2xl font-bold text-gray-400">
        <li>
          <Link className={`link ${pathname === '/' ? 'active text-cyan-200 border-b-2' : ''}`} href={"/"}>Home</Link>
        </li>

        <li>
          <Link className={`link ${pathname === '/about' ? 'active text-cyan-200 border-b-2' : ''}`} href={"/about"}>About</Link>
        </li>

        <li>
          <Link className={`link ${pathname === '/login' ? 'active text-cyan-200 border-b-2' : ''}`} href={"/login"}>Career</Link>
        </li>
      </ul>
      <div className="flex gap-4 items-center">
        <Image src={userimg} alt="user img" width={50} height={50}></Image>
        <button className="bg-purple-400 px-4 py-2 rounded-lg text-white font-bold" href={'/login'}>login</button>
      </div>
    </div>
  );
};

export default Navbar;
