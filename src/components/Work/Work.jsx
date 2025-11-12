import React from 'react'
import imgwork1 from '/img-2-D-4H1m4L.jpg'
import imgwork2 from '/img-3-pR2ZEVY9.jpg'
import imgwork3 from '/img-4-tHccITd-.jpg'
import imgwork4 from '/img-2-D-4H1m4L.jpg'

export default function Work() {
  return (
    <>

     <section className="container py-5">
    
      <div className="mb-4">
        <div className="text-uppercase text-muted small mb-2">My Work</div>
        <h2 className="fw-bold display-6 ls-1">Recent Work</h2>

       
        <div className="d-flex gap-4 mt-3">
          <a href="#" className="text-primary fw-semibold text-decoration-none">Graphic Design</a>
          <a href="#" className="text-dark text-decoration-none">Apps</a>
          <a href="#" className="text-dark text-decoration-none">Software</a>
        </div>
      </div>



      <div className="row g-4">
     
        <div className="col-12 col-md-6">
          <div className="work-item overflow-hidden rounded-3 shadow-sm">
        
            <img
              src={imgwork1}
              alt="work-1"
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>

     
        <div className="col-12 col-md-6">
          <div className="work-item overflow-hidden rounded-3 shadow-sm h-100">
            <img
              src={imgwork2}
              alt="work-2"
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>

       
        <div className="col-12 col-md-6">
          <div className="work-item overflow-hidden rounded-3 shadow-sm h-100">
          
            <img
              src={imgwork3}
              alt="work-3"
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
            
          </div>
        </div>

      
        <div className="col-12 col-md-6">
          <div className="work-item overflow-hidden rounded-3 shadow-sm">
            <img
              src={imgwork4}
              alt="work-4"
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
      </section>
    </>
  )
}
