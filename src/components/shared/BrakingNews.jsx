import React from 'react';
import Marquee from 'react-fast-marquee';


const newsData = [
  {
    id: 1,
    title: "AI is changing the world",
    category: "Technology",
    date: "2026-04-25"
  },
  {
    id: 2,
    title: "Bangladesh wins cricket match",
    category: "Sports",
    date: "2026-04-24"
  },
  {
    id: 3,
    title: "New smartphone launched",
    category: "Technology",
    date: "2026-04-23"
  },
  {
    id: 4,
    title: "Global economy update",
    category: "Business",
    date: "2026-04-22"
  },
  {
    id: 5,
    title: "Olympics 2026 preparation",
    category: "Sports",
    date: "2026-04-21"
  }
];

const BrakingNews = () => {
    return (
        <div className='flex gap-5 items-center p-3 rounded-2xl bg-gray-200 my-7 w-10/12 mx-auto'>
            <button className='btn btn-outline bg-red-400 text-white'>latest News</button>
            <Marquee pauseOnHover={true} speed={80}>
                {
                    newsData.map(data=> <div key={data.id}>{data.title}</div>)
                }
            </Marquee>
        </div>
    );
};

export default BrakingNews;