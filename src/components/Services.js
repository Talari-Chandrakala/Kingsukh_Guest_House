import React from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

function Services() {
  return (
    <div style={{minHeight: '100vh'}}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        backgroundColor: "rgba(255,255,255,0.9)",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000
      }}>
        <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{margin: 0, color: "#333", fontSize: '24px', textDecoration: 'none'}}>Kingsukh Guest House</a>
        <div style={{display: 'flex', alignItems: 'center', gap: '30px'}}>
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
          <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{
            backgroundColor: '#e91e63',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            textDecoration: 'none',
            display: 'inline-block'
          }}>BOOK NOW</a>
        </div>
      </div>

      {/* Services Section */}
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        padding: '100px 50px 50px 50px'
      }}>
        {/* Left Image */}
        <div style={{
          flex: '1',
          backgroundImage: 'url("palash.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '500px',
          borderRadius: '10px',
          marginRight: '30px'
        }}></div>

        {/* Center Content */}
        <div style={{
          flex: '1',
          padding: '0 40px',
          textAlign: 'left'
        }}>
          <div style={{
            color: '#e91e63',
            fontSize: '14px',
            fontWeight: 'bold',
            marginBottom: '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            SERVICES
          </div>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: '#333',
            marginBottom: '40px',
            lineHeight: '1.2'
          }}>
            Strive Only For The Best.
          </h1>

          {/* Service Items */}
          <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#e3f2fd',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{fontSize: '24px', color: '#2196f3'}}>🛡️</span>
              </div>
              <div>
                <h3 style={{margin: 0, fontSize: '18px', color: '#333'}}>High Class Security</h3>
              </div>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#fce4ec',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{fontSize: '24px', color: '#e91e63'}}>🏨</span>
              </div>
              <div>
                <h3 style={{margin: 0, fontSize: '18px', color: '#333'}}>24 Hours Room Service</h3>
              </div>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#f3e5f5',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{fontSize: '24px', color: '#9c27b0'}}>🍽️</span>
              </div>
              <div>
                <h3 style={{margin: 0, fontSize: '18px', color: '#333'}}>Restaurant</h3>
              </div>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#fce4ec',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{fontSize: '24px', color: '#e91e63'}}>🗺️</span>
              </div>
              <div>
                <h3 style={{margin: 0, fontSize: '18px', color: '#333'}}>Tourist Guide Support</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div style={{
          flex: '1',
          backgroundImage: 'url("palash.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '500px',
          borderRadius: '10px',
          marginLeft: '30px'
        }}></div>
      </div>

      {/* Statistics Section */}
      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '80px 50px',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-around',
          gap: '50px'
        }}>
          <div>
            <h2 style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              color: '#333',
              margin: '0 0 10px 0'
            }}>100+</h2>
            <p style={{
              color: '#666',
              fontSize: '18px',
              margin: 0
            }}>Bookings Completed</p>
          </div>
          <div>
            <h2 style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              color: '#333',
              margin: '0 0 10px 0'
            }}>150+</h2>
            <p style={{
              color: '#666',
              fontSize: '18px',
              margin: 0
            }}>Happy Customers</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Services;