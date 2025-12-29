import React from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

function About() {
  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f5f5f5'}}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        backgroundColor: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>
        <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{margin: 0, color: "#333", textDecoration: 'none'}}>Kingsukh Guest House</a>
        <ul style={{
          display: "flex",
          listStyle: "none",
          gap: "30px",
          padding: 0,
          margin: 0
        }}>
          <li><Link to="/" style={{color: '#333', textDecoration: 'none'}}>Home</Link></li>
          <li><Link to="/gallery" style={{color: '#333', textDecoration: 'none'}}>Gallery</Link></li>
          <li><Link to="/contact" style={{color: '#333', textDecoration: 'none'}}>Contact</Link></li>
        </ul>
      </div>

      {/* Content */}
      <div style={{padding: '50px', maxWidth: '1200px', margin: '0 auto'}}>
        <div style={{display: 'flex', gap: '50px', alignItems: 'center'}}>
          <div style={{flex: 1}}>
            <div style={{height: '400px', backgroundColor: '#ddd', borderRadius: '10px', overflow: 'hidden'}}>
              <img src="/out.jpg" alt="Guest House" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          </div>
          <div style={{flex: 1}}>
            <h3 style={{color: '#e91e63', marginBottom: '10px'}}>ABOUT US</h3>
            <h1 style={{color: '#333', marginBottom: '20px'}}>The Best Holidays Start Here!</h1>
            <p style={{color: '#666', lineHeight: '1.6', marginBottom: '20px'}}>
              Embark on a tranquil journey at our Kingsukh Guest House, enveloped by the scenic allure of Biharinath Hill, Baranti Hill, Susunia Hill, Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon Dam, and the captivating Panchet Dam. Revel in the embrace of comfort, relish delightful meals, and unwind in our verdant garden oasis. Your ideal retreat beckons, promising a harmonious blend of nature's beauty and heartfelt hospitality. Explore the hidden gems of Purulia, creating memories that linger long after your stay.
            </p>
            <div style={{color: '#333', marginBottom: '20px'}}>
              <p><strong>Address:</strong> Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</p>
              <p><strong>Contact us:</strong> +91 9007062180</p>
            </div>
            <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block'}}>BOOK NOW</a>
          </div>
        </div>
        
        {/* Our Living Room Section */}
        <div style={{marginTop: '80px'}}>
          <h3 style={{color: '#e91e63', marginBottom: '10px', textAlign: 'center'}}>OUR LIVING ROOM</h3>
          <h2 style={{color: '#333', marginBottom: '40px', textAlign: 'center'}}>The Most Memorable Rest Time Starts Here.</h2>
          
          <div style={{display: 'flex', gap: '30px', justifyContent: 'center'}}>
            <div style={{backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '300px'}}>
              <div style={{height: '200px', overflow: 'hidden'}}>
                <img src="/small.jpg" alt="Cozy Haven Room" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              <div style={{padding: '20px'}}>
                <h4 style={{margin: '0 0 10px 0', color: '#333'}}>Cozy Haven Room</h4>
                <p style={{color: '#666', fontSize: '14px', margin: '0 0 15px 0'}}>Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation.</p>
                <p style={{color: '#333', fontWeight: 'bold', margin: '0 0 15px 0'}}>Starting from Rs. 1000/night</p>
                <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block'}}>BOOK NOW</a>
              </div>
            </div>
            
            <div style={{backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '300px'}}>
              <div style={{height: '200px', overflow: 'hidden'}}>
                <img src="/large.jpg" alt="Spacious Serenity Suite" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              <div style={{padding: '20px'}}>
                <h4 style={{margin: '0 0 10px 0', color: '#333'}}>Spacious Serenity Suite</h4>
                <p style={{color: '#666', fontSize: '14px', margin: '0 0 15px 0'}}>Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance.</p>
                <p style={{color: '#333', fontWeight: 'bold', margin: '0 0 15px 0'}}>Starting from Rs. 1500/night</p>
                <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block'}}>BOOK NOW</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default About;