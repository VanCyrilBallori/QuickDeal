import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
    return(
        <footer className="bg-dark text-white mt-5 py-5" style={{ backgroundColor: '#1A5C2E' }}>
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-4 mb-md-0">
                        <h5>About QuickDeal</h5>
                        <p>Your premier destination for quality products and services.</p>
                    </div>
                    <div className="col-md-4 mb-4 mb-md-0">
                        <h5>Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="footer-link">Home</Link></li>
                            <li><Link to="/about" className="footer-link">About</Link></li>
                            <li><Link to="/login" className="footer-link">Login</Link></li>
                            <li><Link to="/register" className="footer-link">Register</Link></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h5>Contact</h5>
                        <p>Email: info@QuickDeal.com</p>
                        <p>Phone: (123) 456-7890</p>
                    </div>
                </div>
                <hr className="bg-light" />
                <div className="text-center">
                    <p className="mb-0">&copy; 2026 QuickDeal. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer