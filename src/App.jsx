import { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar/Navbar';
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';
import Bids from './components/Bids/Bids';
import RightBid from './components/RightBid/RightBid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaRegHeart } from "react-icons/fa";

function App() {


  const [items, setItems] = useState([])
  const [totalAmount, setTotalAmount] = useState(0);

  const handleHeart = (bidItem) => {

    const alreadyAdded = items.find(item => item.id === bidItem.id);
    if (!alreadyAdded) {
      setItems([...items, bidItem]);
      setTotalAmount(prev => prev + bidItem.currentBidPrice);
      toast.success(`${bidItem.title}`);
    }
  }

  const handleRemove = (id, item) => {
    const itemToRemove = items.find(item => item.id === id);

    if (itemToRemove) {
      const remainingData = items.filter(item => item.id !== id);
      setItems(remainingData);
      setTotalAmount(prev => prev - itemToRemove.currentBidPrice);
      toast.warning(`${item.title} Removed`);
    }

  }



  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>


      <div className="main-container pb-20 bg-[#ebf0f5]">
        <h1 className='pt-20 mb-3 ml-28 text-3xl'>Active Auctions</h1>
        <p className='ml-28'>Discover and bid on extraordinary items</p>
        <div className='container flex w-[90%] justify-center gap-5 items-start'>
          <div className="left ml-28 my-10 w-[70%] h-[512px] bg-white rounded-lg overflow-hidden">

            <Bids handleHeart={handleHeart} items={items}></Bids>

          </div>

          <div className="right my-10 bg-white rounded-xl shadow-md p-5 w-[30%]">
            <div className="border-b border-gray-300 pb-3 mb-3">
              <h1 className="flex justify-center items-center gap-3 text-lg font-semibold">
                <FaRegHeart /> Favorite Items
              </h1>
            </div>

            {items.length === 0 ? (
              <div className="no-data text-center  py-3">
                <h3 className="text-lg font-medium mb-1">No favorites yet</h3>
                <p className="text-sm text-gray-500">Click the heart icon on any item to add it to your favorites</p>
              </div>
            ) : (
              <div className="with-data space-y-3 ">
                {items.map(item => (
                  <RightBid key={item.id} handleRemove={handleRemove} item={item} />
                ))}
              </div>
            )}

            <div className="calculate mt-5 pt-3 border-t border-gray-200 flex justify-between items-center font-semibold text-gray-700 text-base">
              <span>Total bids Amount</span>
              <span>${totalAmount}</span>
            </div>
          </div>

        </div>
      </div>

      <Footer></Footer>
      <ToastContainer position="top-center" autoClose={2000} />
    </>
  )



}
export default App