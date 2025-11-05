import React from 'react';
import { CiLocationOn } from 'react-icons/ci';
import Footer from '../Footer/Footer';
import MapPage from './ComponentsFind/MapPage';
import { LiaTelegramPlane } from 'react-icons/lia';

const Contact = () => {
    return (
        <div className='bg-white h-screen'>
            <div className='flex container justify-between mx-auto text-black px-20 py-20 pb-10'>
                <div>
                    <h2 className='text-2xl text-green-600 font-semibold pb-4'>How can help you ?</h2>
                    <h1 className='text-4xl font-bold pb-3'>Let us know how <br /> we can help you</h1>
                    <p className='text-xs text-gray-400 w-80'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                    <p className='text-xs text-gray-400 w-80 py-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                </div>
                <div className='flex items-center justify-between gap-20 pt-15'>
                    <div>
                        <div>
                            <h1 className='text-xl font-semibold'>01. Visit Feedback</h1>
                            <p className='text-xs text-gray-400 w-80 py-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                        <div>
                            <h1 className='text-xl font-semibold text-green-600'>03. Billing Inquiries</h1>
                            <p className='text-xs text-gray-400 w-80 py-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                    </div>
                    <div>
                        <div>
                            <h1 className='text-xl font-semibold'>02. Employer Services</h1>
                            <p className='text-xs text-gray-400 w-80 py-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                        <div>
                            <h1 className='text-xl font-semibold'>04.General Inquiries</h1>
                            <p className='text-xs text-gray-400 w-80 py-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                        </div>
                    </div>

                </div>
            </div>
            <div>

            </div>
            <div className='flex justify-between container mx-auto px-20'>
                <div className=' text-black'>
                    <h1 className='text-3xl font-semibold pb-3 text-green-600'>Office</h1>
                    <p className='text-xs text-gray-500 pb-2'>205 North Michigan Avenue, Suite 810</p>
                    <p className='text-xs text-gray-500 pb-2'>Chicago, 60601, USA</p>
                    <p className='text-xs text-gray-500 pb-2'>Phone: (+880) 1328604178</p>
                    <p className='text-xs text-gray-500 pb-2'>Email: contact@Evara.com</p>
                    <button className='flex items-center gap-2 bg-green-600 text-white rounded-md px-6 py-2 cursor-pointer hover:bg-amber-600 duration-1000 hover:scale-110'>
                        <CiLocationOn />
                        View map
                    </button>
                </div>
                <div className=' text-black'>
                    <h1 className='text-3xl font-semibold pb-3 text-green-600'>Studio</h1>
                    <p className='text-xs text-gray-500 pb-2'>205 North Michigan Avenue, Suite 810</p>
                    <p className='text-xs text-gray-500 pb-2'>Chicago, 60601, USA</p>
                    <p className='text-xs text-gray-500 pb-2'>Phone: (+880) 1328604178</p>
                    <p className='text-xs text-gray-500 pb-2'>Email: contact@Evara.com</p>
                    <button className='flex items-center gap-2 bg-green-600 text-white rounded-md px-6 py-2 cursor-pointer hover:bg-amber-600 duration-1000 hover:scale-110'>
                        <CiLocationOn />
                        View map
                    </button>
                </div>
                <div className=' text-black'>
                    <h1 className='text-3xl font-semibold pb-3 text-green-600'>Shop</h1>
                    <p className='text-xs text-gray-500 pb-2'>205 North Michigan Avenue, Suite 810</p>
                    <p className='text-xs text-gray-500 pb-2'>Chicago, 60601, USA</p>
                    <p className='text-xs text-gray-500 pb-2'>Phone: (+880) 1328604178</p>
                    <p className='text-xs text-gray-500 pb-2'>Email: contact@Evara.com</p>
                    <button className='flex items-center gap-2 bg-green-600 text-white rounded-md px-6 py-2 cursor-pointer hover:bg-amber-600 duration-1000 hover:scale-110'>
                        <CiLocationOn />
                        View map
                    </button>
                </div>
            </div>
            <div className='bg-white'>
                <div className='flex container mx-auto justify-between gap-6 items-center px-20 py-20'>
                    <div className=' text-black bg-white'>
                        <h2 className='text-green-600 text-xl font-semibold pb-3'>Contact form</h2>
                        <h1 className='text-3xl font-semibold pb-3'>Drop Us a Line</h1>
                        <p className='text-xs text-gray-400 pb-5'>Your email address will not be published. Required fields are marked *</p>
                        <div className='flex items-center gap-10'>
                            <input type="text" placeholder="First Name"
                                className="w-90 px-4 py-2 border border-gray-300 rounded-xl mb-6"></input>
                            <input type="text" placeholder="Your Email"
                                className="w-90 px-4 py-2 border border-gray-300 rounded-xl mb-6"></input>

                        </div>
                        <div className='flex items-center gap-10'>
                            <input type="text" placeholder="Your Phone"
                                className="w-90  px-4 py-2 border border-gray-300 rounded-xl mb-6"></input>
                            <input type="text" placeholder="Subject"
                                className="w-90 px-4 py-2 border border-gray-300 rounded-xl mb-6"></input>

                        </div>
                        <input type="text" placeholder="Subject"
                            className="w-190  h-50 px-4 py-2 border border-gray-300 rounded-xl "></input>
                        <button className='bg-[#253D4E] text-white px-6 py-2 rounded-md hover:bg-[#59B87E] duration-1000 font-semibold mt-6'>Send Message</button>
                    </div>
                    <div>
                        <img className='w-100 rounded-md' src="/img/about-8.png" alt="" />
                    </div>
                </div>
            </div>
            <div className='bg-white px-24'>
                <div className='bg-[url(https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-10.png)] h-full rounded-2xl container mx-auto px-16 flex justify-between'>
                    <div className='py-20 text-black'>
                        <h1 className='text-3xl text-[#253D4E] font-semibold pb-4'>Stay home & get your daily <br />
                            needs from our shop</h1>
                        <p className='text-[#7E7E9C] pb-5'>Start You'r Daily Shopping with <span className='text-green-600'>Nest Mart</span></p>
                        <div className="flex items-center border bg-white border-green-600 rounded-full overflow-hidden w-[400px] ">
                            <LiaTelegramPlane className="w-14" />
                            <input
                                type="text"
                                placeholder="Search here..."
                                className="flex-1 px-3 py-2 outline-none " />
                            <button className="bg-green-500 text-white px-4 py-2 font-bold rounded-full">
                                Subscribe
                            </button>
                        </div>
                    </div>
                    <div>
                        <img className='bg-cover' src="https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-13.png" alt="" />
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Contact;