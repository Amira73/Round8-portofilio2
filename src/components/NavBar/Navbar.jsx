import React from 'react'

import viteLogo from '/vite.svg'
import profile from '/unnamed.jpg'

export default function Navbar() {
  return (
   <>
   <div className="text-center py-4">
              <img
                src={profile}     
                className="rounded-circle img-fluid"
                alt="profile"
                style={{ width: 180, height: 180, objectFit: 'cover' }}
              />
              <h5 className="mt-4 mb-1 fw-bold">AmeeRa Habeeb</h5>
              <a className="text-decoration-none" href="#">
                <span className="text-primary">Front-End Developer</span> <span className="text-muted">IN</span> EatYummy
              </a>

               <div class="" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About</a>
        </li>


          <li class="nav-item">
          <a class="nav-link" href="#">Skills</a>
        </li>



          <li class="nav-item">
          <a class="nav-link" href="#">Experience</a>
        </li>


          <li class="nav-item">
          <a class="nav-link" href="#">Work</a>
        </li>
       </ul>
       
    
   

            </div>
            </div>
  </>
  )
}
