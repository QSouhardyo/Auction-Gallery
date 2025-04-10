import React, { useEffect, useState } from 'react';
import Bid from '../Bid/Bid';

const Bids = ({ handleHeart, items }) => {
    // const bidsItem = use(messagePromise);
    const [bidsItem, setBidsItem] = useState([])
    useEffect(() => {
        fetch("data.json")
            .then(res => res.json())
            .then(data => setBidsItem(data))

    }, [])

    return (
        <div className=''>
            <table className="min-w-full border border-gray-200 ">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">Items</th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">Current Bid</th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">Time Left</th>
                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700 border-b">Bid Now</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {
                        bidsItem.map(bidItem => (
                            <tr key={bidItem.id}>
                                <Bid bidItem={bidItem}
                                    handleHeart={handleHeart}
                                    isFavorite={items.find(item => item.id === bidItem.id) ? true : false}></Bid>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
};

export default Bids;
