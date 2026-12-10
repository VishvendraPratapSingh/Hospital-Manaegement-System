import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            ZeeCare Medical Institute is committed to delivering compassionate,
            patient-centered healthcare backed by experienced specialists and
            modern diagnostic technology. From routine check-ups to specialized
            treatments, our focus is on accurate diagnosis, transparent care,
            and faster recovery.
          </p>
          <p>Trusted Healthcare Since Day One</p>
          <p>24/7 Emergency &amp; Multi-Specialty Care</p>
          <p>
            With dedicated departments across Cardiology, Pediatrics,
            Orthopedics, Neurology, Dermatology, and more, our doctors work
            together to ensure every patient receives personalized attention
            and seamless appointment scheduling online.
          </p>
          <p>Your health and comfort come first.</p>
          <p>Caring for you at every step!</p>
        </div>
      </div>
    </>
  );
};

export default Biography;
