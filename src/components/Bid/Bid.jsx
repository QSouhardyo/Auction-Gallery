import React from 'react';
import { FaHeart } from "react-icons/fa";

const Bid = ({ bidItem, handleHeart, isFavorite }) => {
    const { image, title, currentBidPrice, timeLeft } = bidItem;

    return (
        <>
            <td className="px-4 py-2 text-sm text-gray-800">
                <div className="flex items-center gap-2">
                    <img className="w-12 h-12 object-cover rounded" src={image} alt="" />
                    <span>{title}</span>
                </div>
            </td>
            <td className="px-4 py-2 text-sm text-gray-800">${currentBidPrice}</td>
            <td className="px-4 py-2 text-sm text-gray-800">{timeLeft}</td>
            <td className="px-4 py-2 text-sm text-gray-800">

                <button onClick={() => handleHeart(bidItem)} disabled={isFavorite}
                    className={`w-9 h-9 
                        ${isFavorite ? 'text-red-600 cursor-not-allowed  ' : 'text-gray-500 cursor-pointer'}`}><FaHeart /></button>

            </td>
        </>
    );
};

export default Bid;
