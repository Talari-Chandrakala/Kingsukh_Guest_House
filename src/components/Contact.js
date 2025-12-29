import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Footer from './Footer';

function Contact() {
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
            <li><Link to="/about" style={{color: '#333', textDecoration: 'none'}}>About</Link></li>
            <li><Link to="/services" style={{color: '#333', textDecoration: 'none'}}>Services</Link></li>
            <li><Link to="/rooms" style={{color: '#333', textDecoration: 'none'}}>Rooms</Link></li>
            <li><Link to="/gallery" style={{color: '#333', textDecoration: 'none'}}>Gallery</Link></li>
            <li><Link to="/contact" style={{color: '#e91e63', textDecoration: 'none', fontWeight: 'bold'}}>Contact</Link></li>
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

      {/* Contact Content */}
      <div style={{padding: '80px 50px', backgroundColor: '#f5f5f5', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh'}}>
        <div style={{display: 'flex', gap: '0', backgroundColor: 'white', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', overflow: 'hidden', maxWidth: '900px'}}>
          
          {/* Contact Info Card */}
          <div style={{
            backgroundColor: '#e91e63',
            color: 'white',
            padding: '40px',
            width: '300px',
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            <h3 style={{margin: 0, fontSize: '24px', fontWeight: 'bold'}}>Contact Info</h3>
            
            <div style={{display: 'flex', alignItems: 'flex-start', gap: '15px'}}>
              <i className="bi bi-geo-alt-fill" style={{fontSize: '20px', color: 'white', marginTop: '2px'}}></i>
              <div>
                <p style={{margin: 0, lineHeight: '1.5'}}>
                  Beside Barshal Water Tank,<br/>
                  Manpur, Barhanti,<br/>
                  West Bengal 723156
                </p>
              </div>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <i className="bi bi-envelope-fill" style={{fontSize: '20px', color: 'white'}}></i>
              <p style={{margin: 0}}>kkghosh0099@gmail.com</p>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <i className="bi bi-telephone-fill" style={{fontSize: '20px', color: 'white'}}></i>
              <p style={{margin: 0}}>+91 9007062180</p>
            </div>

            <div className="d-flex gap-3 mt-4">
              <a href="/" className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://www.instagram.com/kingsukhguesthouse/" target="_blank" rel="noopener noreferrer" className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
                <i className="bi bi-instagram"></i>
              </a>
              <a href="/" className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
                <i className="bi bi-twitter"></i>
              </a>
              <a href="/" className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{padding: '40px', width: '400px'}}>
            <h3 style={{margin: '0 0 30px 0', fontSize: '24px', color: '#e91e63'}}>Send a Message</h3>
            
            <form style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
              <div style={{display: 'flex', gap: '15px'}}>
                <input 
                  type="text" 
                  placeholder="First Name" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: 'none',
                    borderBottom: '2px solid #ddd',
                    outline: 'none',
                    fontSize: '16px'
                  }}
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: 'none',
                    borderBottom: '2px solid #ddd',
                    outline: 'none',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div style={{display: 'flex', gap: '15px'}}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: 'none',
                    borderBottom: '2px solid #ddd',
                    outline: 'none',
                    fontSize: '16px'
                  }}
                />
                <input 
                  type="tel" 
                  placeholder="Mobile Number" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: 'none',
                    borderBottom: '2px solid #ddd',
                    outline: 'none',
                    fontSize: '16px'
                  }}
                />
              </div>

              <textarea 
                placeholder="Write your message here..." 
                rows="5"
                style={{
                  padding: '12px',
                  border: 'none',
                  borderBottom: '2px solid #ddd',
                  outline: 'none',
                  fontSize: '16px',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              ></textarea>

              <button 
                type="submit"
                style={{
                  backgroundColor: '#e91e63',
                  color: 'white',
                  border: 'none',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: '10px'
                }}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Contact;