import React from "react";
import logo from "../../assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";


const Header = () => {
  return (
    <div className="text-center my-8 space-y-3">
      <Image
        className="mx-auto"
        src={logo}
        
        alt="logo"
      ></Image>
      <p>Journalism Without Fear or Favour</p>
      <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>
    </div>
  );
};

export default Header;
