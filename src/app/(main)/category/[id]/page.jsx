import LeftNewsPage from "@/components/newspage/LeftNewsPage";
import NewsCard from "@/components/newspage/NewsCard";
import RightSideBar from "@/components/newspage/RightSideBar";
import React from "react";

const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;
  console.log(id, "params data");
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${id}`,
  );
  const categoryNews = await res.json();
  const news = categoryNews.data;
  console.log(news, "dynamic news")
  return (
    <div className="grid grid-cols-12 gap-2 my-10 w-10/12 mx-auto">
      <div className="font-bold col-span-3 bg-lime-200 p-2 border shadow-2xl rounded-2xl">
        <LeftNewsPage activeId={id}></LeftNewsPage>
      </div>
      <div className=" shadow-2xl rounded-2xl col-span-6  p-4 border">
        <h2 className="font-bold text-2xl">News by category</h2>
        
        <div className="space-y-3 my-2">
        {news.length > 0 ? news.map((data) => (
          <NewsCard key={data._id} data={data}>
          </NewsCard>
        )) : <h2 className="text-2xl font-bold text-center my-3">no news found</h2>}
      </div>
      </div>
      <div className="font-bold shadow-2xl rounded-2xl col-span-3 text-2xl p-4 bg-purple-300">
        <RightSideBar></RightSideBar>
      </div>
    </div>
  );
};

export default NewsCategoryPage;
