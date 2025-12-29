import React from 'react';
import { Link } from 'react-router-dom';

function Rooms() {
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
      <div style={{padding: '50px', textAlign: 'center'}}>
        <h1 style={{color: '#333', marginBottom: '20px'}}>Our Rooms</h1>
        <div style={{display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <div style={{backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', maxWidth: '300px'}}>
            <h3 style={{color: '#e91e63'}}>Cozy Haven Room</h3>
            <p>Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation.</p>
            <p style={{fontWeight: 'bold'}}>Starting from Rs. 1000/night</p>
            <button style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px'}}>BOOK NOW</button>
          </div>
          <div style={{backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', maxWidth: '300px'}}>
            <h3 style={{color: '#e91e63'}}>Spacious Serenity Suite</h3>
            <p>Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance.</p>
            <p style={{fontWeight: 'bold'}}>Starting from Rs. 1500/night</p>
            <button style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px'}}>BOOK NOW</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Rooms;