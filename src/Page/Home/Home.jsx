import { LiaTelegramPlane } from "react-icons/lia";
import Product from "../../Layout/Product";
import Footer from "./Footer/Footer";
import Features from "./HomeComponents/ComponentsFind/FindComponents";




const Home = () => {
    return (
        <div className="bg-white h-screen">
            <div className="container mx-auto pt-5">
                <div className="text-black px-4 ">
                    <div className="relative rounded-xl  flex items-center justify-between my-15 ">
                        <div className="text-section px-10  bg-[url('https://nest-frontend-v6.vercel.app/assets/imgs/slider/slider-2.png')] bg-cover w-full h-[60vh]] rounded-md  justify-center">
                            <div className="flex flex-col justify-center py-25 gap-3">
                                <h3 className=" font-bold text-4xl py-3">Don't miss Amazing <br /> Grocery deals</h3>
                                <p className="text-gray-600 mb-3 pb-3">Sign up for daily newsletter</p>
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
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white">
                <div className="container  mx-auto">
                    <div className="flex  items-end gap-8">
                        <h1 className="text-3xl font-semibold text-black">Featured Categories</h1>
                        <div className="flex items-center gap-4 cp text-xs">
                            <p>Cake & Milk</p>
                            <p>Coffes & Teas</p>
                            <p>Pet Foods</p>
                            <p>Vegitables</p>   
                        </div>
                    </div>
                    <Product></Product>  
                
                </div>
                
            </div>
            <div>
               <Features></Features>
            </div>
            <div>
               <Footer></Footer>
            </div>
        </div>
    );
};

export default Home;