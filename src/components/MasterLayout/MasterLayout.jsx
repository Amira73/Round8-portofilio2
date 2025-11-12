import React from 'react'
import Navbar from '../NavBar/Navbar'
import { Outlet, } from 'react-router-dom'; // ⬅️ أضف NavLink هنا
import Footer from '../Footer/Footer'

export default function MasterLayout() {
  return (
    <>
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-12 col-md-3 col-lg-3 border-end bg-light">
              <Navbar/>
        </div>




          <div className="col-12 col-md-9 col-lg-9 border-end bg-light">
               <Outlet/>
        </div>
   
    <Footer/>
    </div>
    </div>
    </>
  )
}
