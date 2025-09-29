import React from 'react'
import heroImage from '../../assets/assets/hero.png'
import './hero.css'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-content">
        <div className="hero-left">
          <h1>Our Elegant Collections Just For You.</h1>
          <p>Discover timeless elegance with our exclusive wristwatch collection. Crafted with precision and style</p>
        </div>
        <div className="hero-right">
          <img src={heroImage} alt={heroImage} className='hero-img' />
        </div>
      </div>
    </div>
  )
}

export default Hero
