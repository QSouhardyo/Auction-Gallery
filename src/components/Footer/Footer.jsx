import React from 'react';

const Footer = () => {
    return (
        <div className='flex justify-center items-center p-10 py-20'>
            <div className='text-center'>
                <a className="btn btn-ghost gap-0 p-0 text-blue-800 text-3xl">Auction<span className='text-amber-500'>Gallery</span></a>
                <div className='flex gap-3 ml-28 mt-2 text-xl font-semibold'>
                    <p>Bid.</p>
                    <p>Win.</p>
                    <p>Own.</p>
                </div>
                <div className='flex gap-6 my-5'>
                    <a>Home</a>
                    <a>Auctions</a>
                    <a>Categories</a>
                    <a>How to works</a>
                </div>
                <p>© 2025 AuctionHub All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;