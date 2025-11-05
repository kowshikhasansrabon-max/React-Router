import React from 'react';
import Footer from '../Footer/Footer';
import Features from './ComponentsFind/FindComponents';

const About = () => {
    return (
        <div className='bg-white'>
            <div className='flex justify-between container mx-auto text-black px-20 pt-20 pb-20'>
                <img className='w-120 rounded-md' src="/img/about-1.png" alt="" />
                <div className='pt-4'>
                    <h1 className='text-3xl font-bold '>Welcome to Nest</h1>
                    <p className='w-150 pb-6 pt-3 text-justify text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.</p>

                    <p className='w-150 text-justify text-gray-400'>Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante Etiam sit amet orci eget. Quis commodo odio aenean sed adipiscing. Turpis massa tincidunt dui ut ornare lectus. Auctor elit sed vulputate mi sit amet. Commodo consequat. Duis aute irure dolor in reprehenderit in voluptate id est laborum.</p>
                    <div className='flex items-center gap-4 pt-4'>
                        <img className='w-35 rounded-md' src="/img/about-2.png" alt="" />
                        <img className='w-35 rounded-md' src="/img/about-3.png" alt="" />
                        <img className='w-35 rounded-md' src="/img/about-4.png" alt="" />
                        <img className='w-35 rounded-md' src="/img/about-2.png" alt="" />
                    </div>
                </div>
            </div>
            <div>
                <div>
                    <h1 className='text-center text-3xl font-bold text-black'>What We Provide?</h1>
                    <img className='mx-auto pt-5' src="/img/wave.png" alt="" />
                </div>
            </div>
            <div>
                <Features></Features>
            </div>
            <div>
                <div className='flex justify-between items-center container mx-auto px-20 py-20'>
                    <img className='w-120' src="/img/about-5.png" alt="" />
                    <div className='text-black'>
                        <h2 className='text-2xl font-bold text-gray-400 px-10'>Our performance</h2>
                        <h1 className='text-5xl font-semibold px-10 text-gray-600 py-2'>Your Partner for e-commerce grocery solution</h1>
                        <p className='w-135 text-justify px-10 text-xs text-gray-400 py-3'>Ed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto</p>
                        <p className='text-justify w-135 text-xs text-gray-400 px-10'>Pitatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed qui</p>
                    </div>
                </div>
            </div>
            <div className='flex container mx-auto px-20 items-center justify-between'>
                <div>
                    <h1 className='text-3xl font-bold text-black'>Who we are</h1>
                    <p className='text-gray-400 text-xs w-75 pt-6 text-justify'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                </div>
               <div>
                    <h1 className='text-3xl font-bold text-black'>Our history</h1>
                    <p className=' text-xs w-75 pt-6 text-gray-400 text-justify'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                </div>
                <div>
                    <h1 className='text-3xl font-bold text-black'>Our mission</h1>
                    <p className='text-gray-400 text-xs w-75 pt-6 text-justify'>Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio orci ultrices in. ellus eros donec ac odio orci ultrices in.</p>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default About;