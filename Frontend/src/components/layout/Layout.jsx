import {Outlet} from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function layout() {
    return(
          <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar/>
        <main className="flex-1">
             <Outlet/>
        </main>
        <Footer/>
    </div>

    );
  

}