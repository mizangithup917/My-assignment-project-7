import xImg from"../assets/fi_145807.png"
import linImg from"../assets/fi_5969020.png"
import fecImg from"../assets/fi_6244710.png"
import emaImg from"../assets/Group (1).png"



const Footer = () => {
  return (

    <footer className="w-full  bg-[#2b2a2a] " >
 
      <div className="container mx-auto w-auto h-auto footer justify-center sm:footer-horizontal mt-10">
        <aside>
        <a className="text-xl font-bold text-white pt-10">
              <h3>CS— Ticket System</h3>
              </a>
        <p className="w-[350px] h-auto text-white">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
      </aside>

      <nav className="text-white p-10 md:w-auto h-auto mx-auto">
        <h6 className="footer-title ">Company</h6>
        <a className="link link-hover">About Us</a>
        <a className="link link-hover">Our Mission</a>
        <a className="link link-hover">Contact Saled</a>
       
      </nav>
      <nav className="text-white p-10 md:w-auto h-auto mx-auto">
        <h6 className="footer-title">Services</h6>
        <a className="link link-hover">Products & Services</a>
        <a className="link link-hover">Customer Stories</a>
        <a className="link link-hover">Download Apps</a>
        
      </nav>
      <nav className="text-white p-10 md:w-auto h-auto mx-auto">
        <h6 className="footer-title">Information</h6>
        <a className="link link-hover">Privacy Policy</a>
        <a className="link link-hover">Terms & Conditions</a>
        <a className="link link-hover">Join Us</a>
      </nav>
      <nav className="text-white md:w-auto h-auto mx-auto p-10">
        <h6 className="footer-title">Social Links</h6>
       
        <ul className="flex">
          <img className="w-5 h-5 mr-2" src={xImg} alt=""/>
          <li><a href="#">@CS — Ticket System</a></li>
        </ul>
        <ul className="flex">
          <img className="w-5 h-5 mr-2" src={linImg} alt=""/>
          <li><a href="#">@CS — Ticket System</a></li>
        </ul>
        <ul className="flex">
          <img className="w-5 h-5 mr-2" src={fecImg} alt=""/>
          <li><a href="#">@CS — Ticket System</a></li>
        </ul>
        <ul className="flex">
          <img className="w-5 h-5 mr-2" src={emaImg} alt=""/>
          <li><a href="#">@CS — Ticket System</a></li>
        </ul>
      </nav>
      </div>

      <div className="text-white p-10 text-center">
        © 2025 CS — Ticket System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;