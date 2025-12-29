import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Footer() {
  return (
    <footer style={{backgroundColor: '#1a1a1a', color: 'white', padding: '50px 0 20px 0'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 50px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', gap: '30px', marginBottom: '40px', flexWrap: 'nowrap', minHeight: 'auto'}}>
          
          {/* Company Info */}
          <div style={{flex: '1', maxWidth: '280px'}}>
            <h3 style={{color: 'white', marginBottom: '20px', fontSize: '24px'}}>Kingsukh Guest House</h3>
            <p style={{color: '#ccc', lineHeight: '1.6', marginBottom: '20px'}}>
              Discover a world of comfort, luxury, and adventure as you explore our curated selection of hotels, making every moment of your getaway truly extraordinary.
            </p>
            <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{
              backgroundColor: '#e91e63',
              color: 'white',
              border: 'none',
              padding: '12px 25px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px',
              textDecoration: 'none',
              display: 'inline-block'
            }}>
              BOOK NOW
            </a>
          </div>

          {/* Quick Links */}
          <div style={{flex: '0 0 200px'}}>
            <h4 style={{color: 'white', marginBottom: '20px', fontSize: '18px'}}>QUICK LINKS</h4>
            <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Browse Destinations</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Special Offers & Packages</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/rooms" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Room Types & Amenities</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Customer Reviews & Ratings</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Travel Tips & Guides</Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div style={{flex: '0 0 200px'}}>
            <h4 style={{color: 'white', marginBottom: '20px', fontSize: '18px'}}>OUR SERVICES</h4>
            <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Concierge Assistance</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Flexible Booking Options</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Airport Transfers</Link>
              </li>
              <li style={{marginBottom: '10px'}}>
                <Link to="/" style={{color: '#ccc', textDecoration: 'none', fontSize: '14px'}}>Wellness & Recreation</Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div style={{flex: '0 0 250px'}}>
            <h4 style={{color: 'white', marginBottom: '20px', fontSize: '18px'}}>CONTACT US</h4>
            <div style={{marginBottom: '15px'}}>
              <p style={{color: '#ccc', margin: 0, fontSize: '14px', lineHeight: '1.5'}}>
                Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156
              </p>
            </div>
            <div style={{marginBottom: '15px'}}>
              <p style={{color: '#ccc', margin: 0, fontSize: '14px'}}>kkghosh0099@gmail.com</p>
            </div>
            <div style={{marginBottom: '20px'}}>
              <p style={{color: '#ccc', margin: 0, fontSize: '14px'}}>+91 9007062180</p>
            </div>
            
            {/* Social Media Icons */}
            <div style={{display: 'flex', gap: '10px'}}>
              <a href="/" style={{
                width: '35px', 
                height: '35px', 
                backgroundColor: '#3b5998', 
                borderRadius: '5px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                textDecoration: 'none'
              }}>
                <i className="bi bi-facebook" style={{color: 'white', fontSize: '16px'}}></i>
              </a>
              <a href="https://www.instagram.com/kingsukhguesthouse/" target="_blank" rel="noopener noreferrer" style={{
                width: '35px', 
                height: '35px', 
                backgroundColor: '#e4405f', 
                borderRadius: '5px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                textDecoration: 'none'
              }}>
                <i className="bi bi-instagram" style={{color: 'white', fontSize: '16px'}}></i>
              </a>
              <a href="/" style={{
                width: '35px', 
                height: '35px', 
                backgroundColor: '#ff0000', 
                borderRadius: '5px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                textDecoration: 'none'
              }}>
                <i className="bi bi-youtube" style={{color: 'white', fontSize: '16px'}}></i>
              </a>
              <a href="/" style={{
                width: '35px', 
                height: '35px', 
                backgroundColor: '#1da1f2', 
                borderRadius: '5px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                textDecoration: 'none'
              }}>
                <i className="bi bi-twitter" style={{color: 'white', fontSize: '16px'}}></i>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          borderTop: '1px solid #333', 
          paddingTop: '20px', 
          textAlign: 'center'
        }}>
          <p style={{color: '#888', margin: 0, fontSize: '14px'}}>
            Copyright © 2024 Kingsukh Guest House. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;