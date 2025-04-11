import React from 'react';
import './Banner.css'
const Banner = () => {
    return (
        <div className='banner h-[750px] w-[1375px]'>
            <div className='pt-[270px] pl-16'>
                <h1 className='text-white text-5xl font-semibold'>Bid on Unique Items from <br /> Around the World</h1>
                <p className='text-white my-5'>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions</p>
                <button className='btn bg-white rounded-3xl p-2'>Explore Auctions</button>
            </div>
        </div>
    );
};

export default Banner;