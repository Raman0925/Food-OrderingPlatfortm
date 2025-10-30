import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="Zesty logo" />
          <p>
            Zesty project is your one-stop destination for delicious food
            delivery. We bring your favorite local restaurants right to your
            doorstep, ensuring fresh, hot meals and a seamless ordering
            experience.
          </p>
          <div className="footer-social-icons">
            <a
              href="https://facebook.com/zesty"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
            >
              <img src={assets.facebook_icon} alt="" />
            </a>
            <a
              href="https://twitter.com/zesty"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Twitter"
            >
              <img src={assets.twitter_icon} alt="" />
            </a>
            <a
              href="https://instagram.com/zesty"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
            >
              <img src={assets.instagram_icon} alt="" />
            </a>
          </div>
        </div>
        <div className="footer-content-center">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/explore">Menu</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <span className="icon" role="img" aria-label="Address">
                <img src={assets.parcel_icon} alt="" />
              </span>
              123 Food Street, Cityville
            </li>
            <li>
              <span className="icon" role="img" aria-label="Phone">
                <img src={assets.profile_icon} alt="" />
              </span>
              <a href="tel:+12345678900" className="contact-link">
                +1 234 567 8900
              </a>
            </li>
            <li>
              <span className="icon" role="img" aria-label="Email">
                <img src={assets.bag_icon} alt="" />
              </span>
              <a href="mailto:contact@zesty.com" className="contact-link">
                contact@zesty.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
