import React from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import '../App.css';

function Gallery() {
  return (
    <div className="min-height">
      {/* Header */}
      <div className="header">
        <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" className="logo-link">Kingsukh Guest House</a>
        <div className="nav-container">
          <ul className="nav-list">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/services" className="nav-link">Services</Link></li>
            <li><Link to="/rooms" className="nav-link">Rooms</Link></li>
            <li><Link to="/gallery" className="nav-link active">Gallery</Link></li>
            <li><Link to="/contact" className="nav-link">Contact</Link></li>
          </ul>
          <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" className="book-btn">BOOK NOW</a>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Gallery</h1>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="gallery-container">
        <div className="gallery-wrapper">
          <div className="gallery-grid">
          <div className="gallery-item">
            <img src="/1.jpg" alt="Room Interior" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/ayodhya.webp" alt="Ayodhya View" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/large.jpg" alt="Spacious Room" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/flower.jpg" alt="Garden Flowers" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/baranti.webp" alt="Baranti Dam" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/header.jpg" alt="Guest House View" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/mithonDam.webp" alt="Mithon Dam" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/palash.webp" alt="Palash Flowers" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/out.jpg" alt="Exterior View" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/recep.jpg" alt="Reception Area" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/service.jpg" alt="Service" className="gallery-image" />
          </div>
          <div className="gallery-item">
            <img src="/mithonDam.webp" alt="Service" className="gallery-image" />
          </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Gallery;