import Link from "next/link";
import React from "react";

const LeftNewsPage = async ({ activeId }) => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const category = await res.json();
  const data = category.data.news_category;
  return (
    <div>
      <h2 className="text-xl">All Category</h2>

      {data.map((category) => (
        <div
          className={`border text-center my-3 rounded-2xl ${
            activeId === category.category_id ? "bg-emerald-400 text-white" : ""
          }`}
          key={category.category_id}
        >
          <Link
            href={`/category/${category.category_id}`}
            className="block p-2"
          >
            {category.category_name}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default LeftNewsPage;
