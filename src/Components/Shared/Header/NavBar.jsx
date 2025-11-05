
import { IoGridOutline } from 'react-icons/io5';
import { Link } from 'react-router';

const NavBar = () => {
    return (
        <div className='bg-white border-b border-gray-300 py-1'>
            <div className='flex justify-between container mx-auto py-2 '>
                <div className='bg-green-600 flex items-center gap-1 px-2 text-xl rounded-md font-normal'>
                    <IoGridOutline />
                    <h1 >Browse All Categories</h1>
                </div>
                <div className='flex  items-center gap-6 font-normal text-black'>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/product">Product</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/pages">Pages</Link>

                </div>
                <div className='flex items-center gap-2'>
                    <img className='w-10' src="/img/icon-contact.svg" alt="" />
                    <div>
                        <p className='text-2xl text-green-600 font-bold'>1900 - 888</p>
                        <p className='text-xs text-gray-500'>24/7 Support Center</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavBar;