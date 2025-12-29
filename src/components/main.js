import React from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

function Main(){
    return(
        <div style={{
            backgroundImage:"url('/ayodhya.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "100vh",
            height: "100vh",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            color: "white"
        }}>

            {/* Navbar */}
            <nav style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 50px",
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000
            }}>
                <a href="https://api.whatsapp.com/send?phone=919007062180" target="_blank" rel="noopener noreferrer" style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "white",
                    textDecoration: "none"
                }}>
                    Kingsukh Guest House
                </a>
                <div style={{
                    display: "flex",
                    gap: "30px",
                    alignItems: "center"
                }}>
                    <Link to="/" style={{color: "white", textDecoration: "none"}}>Home</Link>
                    <Link to="/about" style={{color: "white", textDecoration: "none"}}>About</Link>
                    <Link to="/services" style={{color: "white", textDecoration: "none"}}>Services</Link>
                    <Link to="/rooms" style={{color: "white", textDecoration: "none"}}>Rooms</Link>
                    <Link to="/gallery" style={{color: "white", textDecoration: "none"}}>Gallery</Link>
                    <Link to="/contact" style={{color: "white", textDecoration: "none"}}>Contact</Link>
                    <button style={{
                        backgroundColor: "#e91e63",
                        color: "white",
                        border: "none",
                        padding: "12px 24px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}>
                        BOOK NOW
                    </button>
                </div>
            </nav>
            {/* Main Content */}
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: "0 50px"
            }}>
                {/* <p style={{fontSize: "18px", margin: "20px 0"}}>Simple - Unique - Friendly</p> */}
                <h1 style={{
                    fontSize: "4rem",
                    margin: "140px 0",
                    fontWeight: "bold"
                }}>
                    Make Yourself At Home<br/>
                    In Our <span style={{color: "#e91e63"}}>Guest House</span>.
                </h1>

              
            </div>
            
            <Footer />
        </div>
    )
}
export default Main;