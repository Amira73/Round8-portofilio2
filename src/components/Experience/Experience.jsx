import React from 'react'

export default function Experience() {
  return (
    <>
    <section className="container py-5">
     
      <div className="mb-5">
        <div className="text-uppercase text-muted small mb-2">Experience</div>
        <h2 className="fw-bold display-6 ls-1">Work Experience</h2>
      </div>


       <div className="timeline position-relativ">
        {/* Full Stack Developer */}
        <div className="timeline-item">
          <div className="timeline-icon bg-primary">
            <i className="fa-solid fa-pen" />
          </div>
          <div className="timeline-content bg-light p-4 rounded-3 shadow-sm">
            <h5 className="fw-bold mb-1">
              Full Stack Developer <span className="fw-normal text-muted">2017–2018</span>
            </h5>
            <p className="text-muted mb-0">
              Tolerably earnestly middleton extremely distrusts she boy now not. 
              Add and offered prepare how cordial two promise. Greatly who affixed suppose 
              but enquire compact prepare all put.
            </p>
          </div>
        </div>


          <div className="timeline-item">
          <div className="timeline-icon bg-info">
            <i className="fa-solid fa-pen" />
          </div>
          <div className="timeline-content bg-light p-4 rounded-3 shadow-sm">
            <h5 className="fw-bold mb-1">
              Front End Developer at Google Company{' '}
              <span className="fw-normal text-muted">2017–2018</span>
            </h5>
            <p className="text-muted mb-0">
              Even the all-powerful Pointing has no control about the blind texts it is an 
              almost unorthographic life. One day however a small line of blind text decided 
              to leave for the far World of Grammar.
            </p>
          </div>
        </div>

          <div className="timeline-item">
          <div className="timeline-icon bg-danger">
            <i className="fa-solid fa-pen" />
          </div>
          <div className="timeline-content bg-light p-4 rounded-3 shadow-sm">
            <h5 className="fw-bold mb-1">
              Front End Developer at Google Company{' '}
              <span className="fw-normal text-muted">2017–2018</span>
            </h5>
            <p className="text-muted mb-0">
              Even the all-powerful Pointing has no control about the blind texts it is an 
              almost unorthographic life. One day however a small line of blind text decided 
              to leave for the far World of Grammar.
            </p>
          </div>
        </div>

          <div className="timeline-item">
          <div className="timeline-icon bg-warning">
            <i className="fa-solid fa-pen" />
          </div>
          <div className="timeline-content bg-light p-4 rounded-3 shadow-sm">
            <h5 className="fw-bold mb-1">
              Front End Developer at Google Company{' '}
              <span className="fw-normal text-muted">2017–2018</span>
            </h5>
            <p className="text-muted mb-0">
              Even the all-powerful Pointing has no control about the blind texts it is an 
              almost unorthographic life. One day however a small line of blind text decided 
              to leave for the far World of Grammar.
            </p>
          </div>
        </div>
        </div>
      </section>
    </>
  )
}
