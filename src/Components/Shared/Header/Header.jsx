import SearchBox from "./SearchBox";


const Header = () => {
    return (
        <div className='bg-white border-b  border-gray-300'>
            <div className='flex  justify-between items-center mx-auto container py-6'>
                <div className='w-30 '>
                    <img src="/img/logo (1).svg" alt="" />
                </div>
                <div className="text-black w-140">
                    <SearchBox></SearchBox>
                </div>

                <div className="flex gap-2 items-center text-black text-xs  duration-1000 hover:scale-110 border border-green-500 px-2 py-1 rounded-md ">
                    <img src="/img/icon-location.svg" alt="" />
                    <p>Your Location</p>
                </div>
                <div className="flex justify-between items-center gap-6">
                    <div className="flex gap-1 text-black text-xs items-center">
                        <img className="w-5" src="/img/icon-compare.svg" alt="" />
                        <p>Compare</p>
                    </div>
                    <div className="flex gap-1 text-black text-xs items-center">
                        <img className="w-5" src="/img/icon-heart.svg" alt="" />
                        <p>Wishlist</p>
                    </div>
                    <div className="flex gap-1 text-black text-xs items-center">
                        <img className="w-5" src="/img/icon-cart.svg" alt="" />
                        <p>Cart</p>
                    </div>
                    <div className="flex gap-1 text-black text-xs items-center">
                        <img className="w-5" src="/img/icon-user.svg" alt="" />
                        <p>Account</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;