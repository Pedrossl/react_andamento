import { FaMapMarkerAlt, FaShoppingCart } from "react-icons/fa"
import { MdDeliveryDining } from "react-icons/md"
function Navbar(){
    return(
        <header className="bg-red-600">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-white rounded-2xl p-2 shadow-md">
                        <MdDeliveryDining size={34} className="text-red-500"/>
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 ">Inas <span className="text-yellow-300">App</span></h1>
                        <p className="text-red-100 text-xs font-medium">Delivery rápido até você</p>
                    </div>
                </div>
                <div className="flex items-center bg-white/15 rounded-x1 px-4 py-2">
                    <FaMapMarkerAlt size={13} className="text-yellow-300"/>
                    <span className="text-white text-sm font-medium">Rua Unisenac, 123</span>
                </div>

                <div>
                    <FaShoppingCart size={22} className="text-white"/>
                </div>
            </div>
        </header>
    )
}
export default Navbar
