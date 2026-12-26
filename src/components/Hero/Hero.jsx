import React from 'react'
import './Hero.css'
import photo_640 from '../../assets/profile/david-vu-with-ibm-bob-640.webp'
import photo_960 from '../../assets/profile/david-vu-with-ibm-bob-960.webp'
import photo_1280 from '../../assets/profile/david-vu-with-ibm-bob-1280.webp'
import photo_1800 from '../../assets/profile/david-vu-with-ibm-bob-1800.webp'
import phone_430 from '../../assets/profile/david-vu-with-ibm-bob-phone-430.webp'
import phone_640 from '../../assets/profile/david-vu-with-ibm-bob-phone-640.webp'
import phone_860 from '../../assets/profile/david-vu-with-ibm-bob-phone-860.webp'
import photo_edge from '../../assets/profile/hero-photo-edge.webp'
import github from '../../assets/social-icons/Orion_github.svg'
import linkedin from '../../assets/social-icons/linkedin.svg'
import email from '../../assets/social-icons/envelope.svg'

const Hero = () => {
  return (
    <div className="hero-section">
      {/* The plain left edge of the photo, stretched and blurred to carry the room under the text */}
      <div className="hero-photo-edge" aria-hidden="true">
        <img src={photo_edge} alt="" />
      </div>
      <picture className="hero-photo">
        {/* Phones get a closer crop, so David fills the frame */}
        <source
          media="(max-width: 600px)"
          srcSet={`${phone_430} 430w, ${phone_640} 640w, ${phone_860} 860w`}
          sizes="100vw"
          width="860"
          height="1150"
        />
        <img
          alt="David Vu with IBM Bob"
          width="1800"
          height="2400"
          fetchPriority="high"
          sizes="(max-width: 900px) 125vw, 60vw"
          srcSet={`${photo_640} 640w, ${photo_960} 960w, ${photo_1280} 1280w, ${photo_1800} 1800w`}
          src={photo_1280}
        />
      </picture>
      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-label" aria-hidden="true">(ง •̀_•́)ง _______ (︶︹︶)</p>
          <h1 className="hero-heading">Hi!! I'm <br className="hero-break" />David.</h1>
          <p className="hero-bio">
            I'm a 3rd year CS student at the University of Toronto
            (also minoring in statistics and psychology). I'm
            interested in distributed systems and infrastructure. On
            the side I like to be involved in Canadian esports and
            try new food places.
          </p>
          <div className="hero-actions">
            <a
              href="https://github.com/Davidvu1"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--github"
            >
              <img src={github} alt="" className="hero-btn-icon" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vudavid2/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--linkedin"
            >
              <img src={linkedin} alt="" className="hero-btn-icon" />
              <span>LinkedIn</span>
            </a>
            <a href="#contact" className="hero-btn hero-btn--email">
              <img src={email} alt="" className="hero-btn-icon" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
