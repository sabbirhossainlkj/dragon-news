import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaStar } from "react-icons/fa";
import { IoIosArrowRoundBack, IoMdArrowRoundBack } from "react-icons/io";

const NewsDetailsPage = async ({ params }) => {
  const { id } = await params;

  console.log(id);

  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/${id}`,
  );

  const newsData = await res.json();
  const news = newsData.data;

  console.log(news, "dynamic data");

  return (
    <div className="w-6/12 mx-auto my-10">
      <h2 className="text-2xl font-bold mb-5">News Details Page</h2>

      {news?.map((item) => (
        <div key={item._id} className="border p-4 rounded-xl my-4">
          <div className="border space-y-3 bg-white rounded-2xl shadow-2xl p-4">
            <div className="flex justify-between items-center p-3 bg-gray-300">
              <div className="flex gap-3 items-center">
                <Image
                  className="rounded-full"
                  src={item.author.img}
                  alt={item.author.name}
                  width={50}
                  height={50}
                ></Image>
                <div>
                  <p className="font-bold">{item.author.name}</p>
                  <p>{item.author.published_date}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CiShare2 />
                <CiBookmark />
              </div>
            </div>
            <div>
              <p className="font-bold text-xl">{item.title}</p>
              <Image
                className="w-full"
                src={item.image_url}
                alt={item.title}
                width={200}
                height={200}
              ></Image>
              <p>{item.details}</p>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <p className="flex gap-2 items-center">
                  <FaStar />
                  {item.rating.number}
                </p>
                <p className="flex gap-2 items-center">
                  <FaEye />
                  {item.total_view}
                </p>
              </div>
              <Link href={`/category/${item.category_id}`}>
                <button className="btn btn-primary">
                  <IoMdArrowRoundBack />

                  see other news for this category
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsDetailsPage;
