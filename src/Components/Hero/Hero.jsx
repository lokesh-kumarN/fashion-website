import React from 'react'
import './Hero.css'
import home from '..//Assets/home.png'
import arrow_icon from '../Assets/arrow.png'


export const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
            <h1>Biggest Fashion Festival</h1>
            <div>
                <div className="hero-hand-icon">
                    <p>Upto</p>
                    
                </div>
                <p>50% Off</p>
                <p>for everyone</p>
            </div>
            <div className="hero-latest-btn">
                <div>Latest Collection</div>
                <img src={arrow_icon} alt="" />
                </div>
            </div>
        <div className="hero-right">
            <img src={home} alt="" />
            
        </div>

    </div>
  )
}
