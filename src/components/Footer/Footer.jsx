import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
   <div className="footer">
    <div className="footer-content">
      <h2>M$hop</h2>
     <div className="social-icons">
      <FaFacebook/>
      <FaInstagram/>
      <FaTwitter/>
     </div>
     </div>
      <p>Copyright @ M$hop 2025. All right reserved</p>
   </div>
  )
}

export default Footer
