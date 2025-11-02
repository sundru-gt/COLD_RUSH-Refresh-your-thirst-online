import React from "react";
import {
  FaFacebook,
  FaGoogle,
  FaInstagram,
  FaPhone,
  FaTelegram,
} from "react-icons/fa";
import { FaMapLocation } from "react-icons/fa6";
import CardsImg from "../../assets/credit-cards.webp";
import Logo from "../../assets/logo.png";
import { motion } from "framer-motion";

const Footer = () => {
  const socialLinks = {
    instagram: "https://instagram.com/sundru_bot",
    telegram: "https://t.me/SunDRUxD",
    google: "mailto:shivendrupaul@gmail.com",
  };
  const handleClick = (platform) => {
    const url = socialLinks[platform];
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      console.warn("No URL found for", platform);
    }
  };
  return (
    <footer className="bg-primary pt-12 pb-8 text-white">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* company details section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.6,
            }}
            className="space-y-6"
          >
            <img src={Logo} alt="" className="max-w-[100px] invert" />
            <div>
              <p className="flex items-center gap-2">
                <FaPhone />
                +91 6394184353
              </p>
              <p className="flex items-center gap-2 mt-2">
                {" "}
                <FaMapLocation /> Kanpur, Uttar Pradesh
              </p>
            </div>
          </motion.div>
          {/* Footer Links section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.6,
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold">Quick Links</h1>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <ul className="space-y-2">
                <li><a href="/" target="_blank" rel="noopener noreferrer">Home</a></li>
                <li><a href="/about" target="_blank" rel="noopener noreferrer">About</a></li>
                <li><a href="/contact" target="_blank" rel="noopener noreferrer">Contact us</a></li>
                <li><a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
              </ul>
              </div>
              <div>
                <ul className="space-y-2">
                  <li>Fanta</li>
                  <li>Sprite</li>
                  <li>Fanta Zero</li>
                  <li>Coca Cola</li>
                </ul>
              </div>
            </div>
          </motion.div>
          {/* Social Links section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.6,
              duration: 0.6,
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold">Follow us</h1>
            <div className="flex items-center gap-3">
            <FaInstagram
              onClick={() => handleClick("instagram")}
              className="text-3xl hover:scale-105 duration-300 cursor-pointer"
            />
            <FaTelegram
              onClick={() => handleClick("telegram")}
              className="text-3xl hover:scale-105 duration-300 cursor-pointer"
            />
            <FaGoogle
              onClick={() => handleClick("google")}
              className="text-3xl hover:scale-105 duration-300 cursor-pointer"
            />
            </div>
            <div className="space-y-2">
              <p>Payment Methods</p>
              <img src={CardsImg} alt="" />
            </div>
          </motion.div>
        </div>
        {/* copyright section */}
        <p className="text-center mt-8 border-t-2 border-white/40 pt-8">
          Copyright &copy; 2025. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
