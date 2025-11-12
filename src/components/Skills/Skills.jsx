import React from 'react'

export default function Skills() {
  return (
   <>
     <section className="container py-5">
      {/* Section Heading */}
      <div className="mb-5">
        <div className="text-uppercase text-muted small mb-2">My Specialty</div>
        <h2 className="fw-bold display-6 ls-1">My Skills</h2>
        <p className="text-muted col-lg-9">
          The Big Oxmox advised her not to do so, because there were thousands of bad Commas, 
          wild Question Marks and devious Semikoli, but the Little Blind Text didn’t listen. 
          She packed her seven versalia, put her initial into the belt and made herself on the way.
        </p>
      </div>


          <div className="row g-5">
       
        <div className="col-md-6">
          <Skill name="Photoshop" percent={75} color="primary" />
          <Skill name="HTML5" percent={85} color="warning" />
          <Skill name="WordPress" percent={70} color="success" />
        </div>

        <div className="col-md-6">
          <Skill name="jQuery" percent={60} color="danger" />
          <Skill name="CSS3" percent={90} color="purple" />
          <Skill name="SEO" percent={80} color="info" />
        </div>
      </div>
      </section>
   </>
  )
}
function Skill({ name, percent, color }) {
  const barColor =
    color === 'purple' ? '#8e44ad' : `var(--bs-${color})`; 

  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <span>{name}</span>
        <span className="fw-semibold" style={{ color: barColor }}>
          {percent}%
        </span>
      </div>
      <div className="progress" style={{ height: '6px', background: '#f3f3f3' }}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{
            width: `${percent}%`,
            background: barColor,
          }}
        />
      </div>
    </div>
  );
}