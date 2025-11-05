import { CgSearch } from "react-icons/cg";


function SearchBox() {
    return (
        <div className="border border-green-600  px-2 gap-5 py-1 rounded-md flex items-center">

            <button className="text-xs">View All</button>|
            <div className="flex justify-between items-center">
                <input type="text" className="w-105" placeholder="Search here..." />
                <CgSearch />
            </div>
        </div>
    );
}

export default SearchBox;
