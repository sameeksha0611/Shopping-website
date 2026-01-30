import React, { useState } from 'react';
import './Footer.css';
import footer_logo from '../Assets/logo_big.png';
import Modal from '../Modal' // Import the modal component

const Footer = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', content: '' });

  const openModal = (title, content) => {
    setModalContent({ title, content });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt='' />
        <p>FASHION NEST</p>
      </div>
      <ul className="footer-links">
        <li onClick={() => openModal('Our Products', "Our website offers a diverse selection of clothing items designed to cater to every fashion enthusiast. From trendy apparel to classic pieces, we have something for everyone. Our collection includes casual wear, formal attire, activewear, and seasonal clothing. We source our materials from trusted suppliers to ensure the highest quality, and we are committed to keeping our prices affordable without compromising style. Explore our latest arrivals and find the perfect outfit to express your individuality.")}>Product</li>
        <li onClick={() => openModal('Our Offices', "We operate from multiple offices located in key cities around the country. Each office is dedicated to different aspects of our operations, including design, marketing, and customer service. Our main headquarters is situated in Banglore, where our creative team curates our clothing lines. Additionally, we have regional offices in Manglore, Hydrabhad, and Tamilnadu to better serve our customers and collaborate with local suppliers. Our teams are passionate about fashion and are always ready to assist you with your shopping needs.")}>Offices</li>
        <li onClick={() => openModal('About Us', "Fashion Nest is dedicated to providing an exceptional shopping experience for clothing lovers. Founded in 2023, we began our journey with a vision to create a platform where fashion meets affordability. Our mission is to empower individuals to express their unique style through our carefully curated collections. We believe that everyone deserves access to quality fashion, and we are committed to sustainability by using eco-friendly practices in our operations. Join us on this exciting journey of style, creativity, and self-expression.")}>About</li>
        <li onClick={() => openModal('Contact Us', "We value your feedback and inquiries! You can reach us through various channels to get in touch with our customer service team. For immediate assistance, please send us an email at support@fashionnest.com. Our customer service representatives are available Monday to Friday from 9 AM to 5 PM. You can also connect with us on our social media platforms for the latest updates and promotions. Follow us on Instagram, Facebook, and Twitter to stay connected!")}>Contact</li>
      </ul>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2023 - All Right Reserved.</p>
      </div>
      <Modal isOpen={modalOpen} onClose={closeModal} title={modalContent.title} content={modalContent.content} />
    </div>
  );
};

export default Footer;
