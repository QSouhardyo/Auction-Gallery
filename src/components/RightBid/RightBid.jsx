import React from 'react';
import { IoMdClose } from "react-icons/io";


const RightBid = ({ item, handleRemove }) => {
    const { id, image, title, currentBidPrice, bidsCount } = item

    return (

        <div className='flex relative gap-3 border border-gray-300 rounded-md p-5'>
            <div>
                <img className="w-32 h-20 object-cover rounded" src={image} alt="" />
            </div>
            <div className="description text-[#0e2954]">
                <p className='w-48 text-[14px]'>{title}</p>
                <div className="price-bids flex gap-5 text-[15px]">
                    <p>${currentBidPrice}</p>
                    <p>Bid: {bidsCount}</p>
                </div>
            </div>
            <button onClick={() => handleRemove(id, item)} className='cursor-pointer absolute ml-[240px]'><IoMdClose /></button>
        </div>

    );
};

export default RightBid;