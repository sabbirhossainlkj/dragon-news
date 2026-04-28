import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ data }) => {
  return (
    <div className="border space-y-3 bg-taupe-600 text-white  rounded-2xl shadow-2xl p-4">
      <div className="flex justify-between items-center p-3 bg-gray-300">
        <div className="flex gap-3 items-center">
          <Image
            className="rounded-full"
            src={data.author.img}
            alt={'good img'}
            width={50}
            height={50}
          ></Image>
          <div>
            <p className="font-bold">{data.author.name}</p>
            <p>{data.author.published_date}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <CiShare2 />
          <CiBookmark />
        </div>
      </div>
      <div>
        <p className="font-bold text-xl">{data.title}</p>
        <Image
          className="w-full"
          src={data.image_url}
          alt={data.title}
          width={200}
          height={200}
        ></Image>
        <p className="line-clamp-3">{data.details}</p>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <p className="flex gap-2 items-center">
            <FaStar />
            {data.rating.number}
          </p>
          <p  className="flex gap-2 items-center">
            <FaEye />
            {data.total_view}
          </p>
        </div>
        <Link href={`/news/${data._id}`}>
          <button className="btn btn-primary">see details</button>
        </Link>
      </div>
    </div>
  );
};

export default NewsCard;
