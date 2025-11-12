import React from 'react'

export default function About() {
  return (
   <>

    <section className="container py-5">
      {/* Section heading */}
      <div className="mb-4">
        <div className="text-uppercase text-black mb-2 text-gray">About us</div>
        <h2 className="fw-bold display-6">Who am I?</h2>
      </div>



      <div className="col-lg-10 col-xl-9">
        <p className="lead mb-3">
          <strong>Hi Im Jackson Ford</strong> On her way she met a copy. The copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times…
        </p>
        <p className="mb-5">
          Even the all-powerful Pointing has no control about the blind texts… a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.
        </p>
      </div>



      <div className="row g-4">
        <div className="col-12 col-md-6 col-lg-3">
          <div className="feature-card border-0 rounded-3 p-4 h-100 shadow-soft border-bottom border-info border-3 bg-white">
            <div className="icon-wrap text-primary mb-3">
              {/* <i className="fa-regular fa-lightbulb fa-2x" /> */}
            </div>
            <h5 className="mb-0">Graphic Design</h5>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="feature-card border-0 rounded-3 p-4 h-100 shadow-soft border-bottom border-danger border-3 bg-white">
            <div className="icon-wrap text-danger mb-3">
              {/* <i className="fa-solid fa-earth-americas fa-2x" /> */}
            </div>
            <h5 className="mb-0">Web Design</h5>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="feature-card border-0 rounded-3 p-4 h-100 shadow-soft border-bottom border-primary border-3 bg-white">
            
            <div className="icon-wrap text-warning mb-3">
              {/* <i className="fa-solid fa-coins fa-2x" /> */}
            </div>
            <h5 className="mb-0">Software</h5>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="feature-card border-0 rounded-3 p-4 h-100 shadow-soft border-bottom border-warning border-3 bg-white">
            <div className="icon-wrap text-purple mb-3">
              {/* <i className="fa-solid fa-mobile-screen-button fa-2x" /> */}
            </div>
            <h5 className="mb-0">Application</h5>
          </div>
        </div>
      </div>
      </section>
   </>
  )
}

