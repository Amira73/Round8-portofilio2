import React from 'react'
import slider1 from '/img_bg_2-DzCs5o-0.jpg'
import slider2 from '/img_bg_1-PzvG2r05.jpg'

export default function Home() {

  return (
   <>
  <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="true">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner h-75">
    <div className="carousel-item active " >

         <div
      className="position-relative d-flex align-items-center justify-content-center text-white text-center"
      style={{
        backgroundImage: `url(${slider2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}
    >
<div className="position-relative z-1 me-auto m-5">
        <h1 className="display-4 fw-bold text-black ">Hi</h1>
        <p className="text-black">Iam Ameera </p>
        <p className="text-black">Front-End Developer </p>
        <button className="btn btn-dark mt-3">Download CV</button>
      </div>

    </div>
    
      {/* <img src={slider2} className="d-block w-100" alt="..."/>



      <h1>hhh</h1> */}
    </div>
    <div className="carousel-item">
      <div
      className="position-relative d-flex align-items-center justify-content-center text-white text-center"
      style={{
        backgroundImage: `url(${slider1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}
    >
<div className="position-relative z-1 me-auto m-5">
        <h1 className="display-4 fw-bold text-black ">Hi</h1>
        <p className="text-black">Iam Designer </p>
        <p className="text-black">Front-End Developer </p>
        <button className="btn btn-dark mt-3">Download CV</button>
      </div>

    </div>
    </div>
   
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  {/* <div id="carouselExampleControls" classNameName="carousel slide" data-ride="carousel">
  <div classNameName="carousel-inner">
    <div classNameName="carousel-item active">
      <img classNameName="d-block w-100" src={slider1} alt="First slide"/>
    </div>
    <div classNameName="carousel-item">
      <img classNameName="d-block w-100" src={slider2} alt="Second slide"/>
    </div>
   
 </div>
</div> */}
   </>
  )
}
