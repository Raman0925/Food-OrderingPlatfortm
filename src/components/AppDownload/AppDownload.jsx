import React from "react";
import "./AppDownload.css";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <div className="app-download-content">
        <h2>Get the Zesty App</h2>
        <p>
          Download our mobile app for faster ordering, <br />
          exclusive deals, and real-time delivery tracking
        </p>
        <div className="app-download-platforms">
          <a
            href="https://play.google.com/store/apps/details?id=com.zesty.app"
            target="_blank"
            rel="noopener noreferrer"
            className="platform-button"
            aria-label="Download Zesty on Google Play Store"
          >
            <img
              src={assets.play_store}
              alt="Get it on Google Play"
              className="store-badge"
            />
          </a>
          <a
            href="https://apps.apple.com/app/zesty-food/id000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="platform-button"
            aria-label="Download Zesty on the App Store"
          >
            <img
              src={assets.app_store}
              alt="Download on the App Store"
              className="store-badge"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AppDownload;
