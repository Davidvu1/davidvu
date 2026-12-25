import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile/profile_img.webp'
import me_img from '../../assets/profile/me_in_dist.webp'
import github from '../../assets/social-icons/Orion_github.svg'
import linkedin from '../../assets/social-icons/linkedin.svg'
import email from '../../assets/social-icons/envelope.svg'

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-label" aria-hidden="true">(ง •̀_•́)ง _______ (︶︹︶)</p>
          <h1 className="hero-heading">Hi!! I'm David.</h1>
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

        <div className="hero-stickers">
          <div className="hero-sticker hero-sticker--back">
            <img src={me_img} alt="" />
          </div>
          <div className="hero-sticker hero-sticker--front">
            <img src={profile_img} alt="David Vu" fetchPriority="high" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
