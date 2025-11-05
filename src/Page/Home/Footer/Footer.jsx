
import { AiOutlineInstagram } from 'react-icons/ai';
import { CiLocationOn } from 'react-icons/ci';
import { FaPinterest, FaTwitter } from 'react-icons/fa';
import { IoLogoYoutube } from 'react-icons/io5';
import { LiaStopwatchSolid } from 'react-icons/lia';
import { LuPhoneCall } from 'react-icons/lu';
import { MdOutlineHeadsetMic } from 'react-icons/md';
import { PiTelegramLogoDuotone } from 'react-icons/pi';
import { TiSocialFacebook } from 'react-icons/ti';

const Footer = () => {
    return (
        <div className='bg-white pt-10'>
            <div className='flex bg-white container mx-auto border-b border-gray-500 pb-4 '>
                <div className='justify-between  '>
                    <div className='justify-between flex items-center mx-auto container'>
                        <div className='w-30 '>
                            <img src="/img/logo (1).svg" alt="" />
                            <div className='py-4'>
                                <p className='text-black text-xs w-50'>Awesome grocery store website template</p>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center container mx-auto gap-1 py-2'>
                        <CiLocationOn className='text-black ' />
                        <p className='text-xs text-black w-70'>Address: 5171 W Campbell Ave <br /> undefined Kent, Utah 53127 United States</p>
                    </div>
                    <div className='flex items-center gap-2 container mx-auto text-black text-xs py-2'>
                        <MdOutlineHeadsetMic />
                        <p>Call Us:(+91) - 540-025-124553</p>
                    </div>
                    <div className='flex items-center gap-2 container mx-auto text-black text-xs py-2'>
                        <PiTelegramLogoDuotone />
                        Email:sale@Nest.com
                    </div>
                    <div className='flex items-center gap-2 container mx-auto text-black text-xs py-2'>
                        <LiaStopwatchSolid />
                        <p>Hours:10:00 - 18:00, Mon - Sat</p>
                    </div>

                </div>
                <div className='flex justify-between items-center gap-16'>
                    <div>
                        <h2 className='text-xl font-semibold text-black'>Company</h2>
                        <p className='text-xs text-black  hover:text-green-600 pt-5 pb-3'>About Us</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Delivery Information</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Privacy Policy</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Terms & Conditions</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Contact Us</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Support Center</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Careers</p>
                    </div>
                    <div>
                        <h2 className='text-xl font-semibold text-black'>Account</h2>
                        <p className='text-xs text-black  hover:text-green-600 pt-5 pb-3'>Sign In</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'> View Cart</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>  My Wishlist</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Track My Order</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Help Ticket</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Shipping Details</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'> Compare products</p>
                    </div>
                    <div>
                        <h2 className='text-xl font-semibold text-black'>Corporate</h2>
                        <p className='text-xs text-black  hover:text-green-600 pt-5 pb-3'>Become a Vendor</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Affiliate Program</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'> Farm Business</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Farm Careers</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Our Suppliers</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Accessibility</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Promotions</p>
                    </div>
                    <div>
                        <h2 className='text-xl font-semibold text-black'>Popular</h2>
                        <p className='text-xs text-black  hover:text-green-600 pt-5 pb-3'>Milk & Flavoured Milk</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Butter and Margarine</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Eggs Substitutes</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Marmalades</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>CSour Cream and Dips</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'>Tea & Kombucha</p>
                        <p className='text-xs text-black  hover:text-green-600 pb-3'> Cheese</p>
                    </div>
                    <div>
                        <h2 className='text-black font-semibold text-xl'>Install App</h2>
                        <p className='text-xs text-black  hover:text-green-600 py-10'>From App Store or Google Play</p>
                        <div className='flex justify-between items-center gap-1 pb-4'>
                            <img className='w-35' src="/img/app-store.jpg" alt="" />
                            <img className='w-35' src="/img/google-play.jpg" alt="" />
                        </div>
                        <p className='text-xs text-black  hover:text-green-600 pb-4'>Secured Payment Gateways</p>
                        <div>
                            <img src="/img/payment-method.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className='flex text-black items-center justify-between container mx-auto py-4'>
                    <p className='text-xs'>©  2024, Nest - HTML Ecommerce Template <br />
                        All rights reserved</p>
                    <div className=' flex items-center gap-20'>
                        <div className='flex  items-center text-black gap-2'>
                            <LuPhoneCall className='text-2xl font-bold' />
                            <div className=''>
                                <h2 className='text-xl font-bold'>1900 - 6666</h2>
                                <p className='text-xs'>Working 8:00 - 22:00</p>
                            </div>
                        </div>
                        <div className='flex  items-center text-black gap-2'>
                            <LuPhoneCall className='text-2xl font-bold' />
                            <div className=''>
                                <h2 className='text-xl font-bold'>1900 - 6666</h2>
                                <p className='text-xs'>Working 8:00 - 22:00</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex items-center gap-2'>
                            <h3 className='font-semibold text-xs'>Follow Us</h3>
                            <div className='flex items-center gap-4'>
                                <TiSocialFacebook className='rounded-full border bg-green-500 text-white border-green-600 text-xl' />
                                <FaTwitter className='rounded-full border bg-green-500 text-white border-green-600 text-xl' />
                                <AiOutlineInstagram className='rounded-full border bg-green-500 text-white border-green-600 text-xl' />
                                <FaPinterest className='rounded-full border bg-green-500 text-white border-green-600 text-xl' />
                                <IoLogoYoutube className='rounded-full border bg-green-500 text-white border-green-600 text-xl' />
                            </div>
                        </div>
                        <p className='text-xs text-gray-400 py-1'>Up to 15% discount on your first subscribe</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;