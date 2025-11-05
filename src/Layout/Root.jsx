
import { Outlet } from 'react-router';
import NavBar from '../Components/Shared/Header/NavBar';
import TopHeader from '../Components/Shared/Header/TopHeader';
import Header from '../Components/Shared/Header/Header';
import Features from '../Page/Home/HomeComponents/ComponentsFind/FindComponents';



const Root = () => {
    return (
        <div>
           <TopHeader></TopHeader>
           <Header></Header>
            <NavBar></NavBar>
            
            <Outlet></Outlet>


           

        
        </div>
    );
};

export default Root;