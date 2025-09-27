
const Navbar = () => {

  return (
  
      <div className="bg-white">
          <div className=" navbar cursor-pointer container mx-auto">
              <div className="flex-1">
                <a className="text-xl font-bold">
                <h3>CS— Ticket System</h3>
                </a>
              </div>

              <div className="flex items-center font-medium">
                <ul className="flex gap-4">
                  <li><a href="#">Home</a></li>
                  <li><a href="#"></a>FAQ</li>
                  <li><a href="#"></a>Changelog</li>
                  <li><a href="#"></a>Blog</li>
                  <li><a href="#"></a>Download</li>
                  <li><a href="#"></a>Contact</li>
                </ul>
              </div>

              <div className="ml-5">
                <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] drop-shadow-sm transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(79,108,153,0.18)] focus:outline-none focus:ring-4 focus:ring-[#91b0d8]/30 text-white rounded-[5px]"><span>+</span>New Ticket</button>
              </div>

          </div>
      </div>

  );
};

export default Navbar;