import React from 'react';

const TopHeader = () => {
    return (
        <div className='border-b border-gray-300 bg-white'>
            <div className='flex justify-between py-2 items-center container mx-auto '>
                <div className='flex gap-3 items-center text-xs text-gray-500 '>
                    <h3>About Us </h3> |
                    <h3>My Account  </h3>|
                    <h3>Wishlist  </h3>|
                    <h3>Order Tracking </h3>
                </div>
                <div className='text-xs text-gray-500'>
                    <p>100% Secure delivery without contacting the courier
                    </p>
                </div>
                <div className='flex text-xs text-gray-500 gap-3'>
                    <p>Need help? Call Us: +8801516552895</p>|
                    <p>English</p>|
                    <p>USD</p>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;