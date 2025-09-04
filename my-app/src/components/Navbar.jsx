import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const toggleMenu = () => {
    if (isMenuOpen) {
      // Start fade-out
      setIsVisible(false);
      setTimeout(() => setIsMenuOpen(false), 700); // matches duration-700
    } else {
      // Mount & fade-in
      setIsMenuOpen(true);
      setTimeout(() => setIsVisible(true), 10); // slight delay to trigger transition
    }
  };

  return (

    <header className="fixed top-0 w-full py-4 z-[999]">

      <div className="max-w-[1920px] mx-auto flex items-center relative justify-between px-4 md:px-20" style={{ zIndex: 999999 }}>
        {/* Logo */}
        <NavLink to="/">
          <img
            src="/images/logo.svg"
            alt="Logo"
            className="min-h-16 max-w-20"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 font-medium" style={{ color: '#969695', fontSize: '16px' }}>
          <NavLink
            to="/about_us"
            className="hover:text-[#d3202e] transition-colors duration-200"
          >
            About Us
          </NavLink>
          <NavLink
            to="/services"
            className="hover:text-[#d3202e] transition-colors duration-200"
          >
            Services
          </NavLink>
          <a
            href="https://geeksroot.com/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d3202e] transition-colors duration-200"
          >
            Blogs
          </a>
          <NavLink
            to="/case-study"
            className="hover:text-[#d3202e] transition-colors duration-200"
          >
            Case Studies
          </NavLink>

          {/* Red Dot */}
          <span className="w-2 h-2 bg-[#d4202f] rounded-full inline-block"></span>

          {/* Desktop Menu Icon */}

          <button
            onClick={toggleMenu}
            title="Menu"
            className="flex items-center justify-center h-8 w-8 ml-2 transition-transform duration-200 hover:scale-110"
          >
            <img
              src={isMenuOpen ? "/images/closeicon.png" : "/images/menubtn.png"}
              alt={isMenuOpen ? "Close menu" : "Open menu"}
              className="h-7 w-7"
            />
          </button>
        </nav>

        {/* Mobile Menu Button */}

        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="flex items-center justify-center h-8 w-8 transition-transform duration-200 hover:scale-110"
          >
            <img
              src={isMenuOpen ? "/images/closeicon.png" : "/images/menubtn.png"}
              alt={isMenuOpen ? "Close menu" : "Open menu"}
              className="h-7 w-7"
            />
          </button>
        </div>

      </div>

  

      {isMenuOpen && (

        <div
          className={`fixed top-0 left-0 w-full h-screen bg-[#262626] z-[888] 
          transition-all duration-700 ease-in-out
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        >

          <div className="max-w-[1920px] flex justify-center items-center mx-auto px-4 md:px-20 py-8 h-full overflow-y-auto max-[1024px]:block max-[1024px]:!pt-[100px]" style={{ paddingTop: '200px' }}>
            <div className="flex justify-between items-start gap-8 max-[1024px]:flex-col ">

              {/* Left side - 70% width with 3 rows */}

              <div className="w-[70%] flex flex-col space-y-8  max-[1024px]:w-[100%]">

                {/* Row 1: About Us, Services, Quick Access Links, Case Studies */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                  {/* About Us Section */}

                  <div>
                    <h3 className="mb-4" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '23px' }}>About Us</h3>
                    <p style={{ color: '#90908f', fontSize: '14px', lineHeight: '1.6' }}>
                      At GEEKS ROOT, we develop innovative, creative products and services that provide significant communication and information solutions.
                    </p>
                  </div>

                  {/* Services Section */}

                  <div>
                    <h3 className="mb-4" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '23px' }}>Services</h3>
                    <ul>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Graphics Designing</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>2D-3D Animation</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Web Development</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Digital Marketing</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>App Development</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Blockchain Development</NavLink></li>
                      <li><NavLink to="/services" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>DevOps</NavLink></li>
                    </ul>
                  </div>

                  {/* Quick Access Links */}

                  <div>
                    <h3 className="mb-4" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '23px' }}>Quick Access Links</h3>
                    <ul>
                      <li><NavLink to="/" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Home</NavLink></li>
                      <li><NavLink to="/about_us" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>About Us</NavLink></li>
                      <li><a href="https://geeksroot.com/blog/" target="_blank" rel="noopener noreferrer" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Blogs</a></li>
                      <li><a href="#" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Careers</a></li>
                      <li><a href="#" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Contact</a></li>
                      <li><a href="#" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Privacy Policy</a></li>
                      <li><a href="#" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Terms & Conditions</a></li>
                      <li><a href="#" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>Refund Policy</a></li>
                    </ul>
                  </div>

                  {/* Case Studies */}

                  <div>
                    <h3 className="mb-4" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '23px' }}>Case Studies</h3>
                    <ul>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Fitmama</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Hats</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Tycoon</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Universe Queen</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Truck And Fins</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Play On</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Professional Scopists</NavLink></li>
                      <li><NavLink to="/case-study" onClick={toggleMenu} style={{ color: '#90908f', fontSize: '14px' }} className="transition-colors hover:!text-red-500">Washup</NavLink></li>
                    </ul>
                  </div>

                </div>

                {/* Horizontal Line */}

                <div className="border-t" style={{ borderColor: '#404040' }}></div>

                {/* Row 2: Locations and Connect With Us */}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* United States */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '18px' }}>United States</h4>
                    <div style={{ color: '#90908f', fontSize: '14px' }}>
                      <p className="font-semibold mb-1">Registered Office</p>
                      <p className="mb-2">450 South Orange Avenue, 3rd Floor, Orlando, FL 32801</p>
                      <p className="mb-1">sales@geeksroot.com</p>
                      <p className="mb-1">support@geeksroot.com</p>
                      <p>407-890-0019</p>
                    </div>
                  </div>

                  {/* United Kingdom */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '18px' }}>United Kingdom</h4>
                    <div style={{ color: '#90908f', fontSize: '14px' }}>
                      <p className="font-semibold mb-1">Registered Office</p>
                      <p className="mb-2">Sanderson House Salter St, Preston PR1 1NT, UK</p>
                      <p className="mb-1">sales@geeksroot.com</p>
                      <p className="mb-1">support@geeksroot.com</p>
                      <p>151-528-8588</p>
                    </div>
                  </div>

                  {/* United Arab Emirates */}

                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '18px' }}>United Arab Emirates</h4>
                    <div style={{ color: '#90908f', fontSize: '14px' }}>
                      <p className="font-semibold mb-1">Registered Office</p>
                      <p className="mb-2">Office No. 2908, BB1, Mazaya Business Ave, JLT, Dubai, UAE</p>
                      <p className="mb-1">dubai@geeksroot.com</p>
                      <p className="mb-1">support@geeksroot.com</p>
                      <p>407-890-0019</p>
                    </div>
                  </div>

                  {/* Connect With Us */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '18px' }}>Connect With Us</h4>
                    <div className="flex flex-wrap justify-start space-x-4">
                      <a href="https://www.behance.net/geeksroot" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-behance"></i>
                      </a>
                      <a href="https://www.instagram.com/geeksroot/" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-instagram"></i>
                      </a>
                      <a href="https://twitter.com/geeksroot" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-twitter"></i>
                      </a>
                      <a href="https://www.facebook.com/geeksroot.tar/" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-facebook-f"></i>
                      </a>
                      <a href="https://www.linkedin.com/company/geeks-root/" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-linkedin-in"></i>
                      </a>
                      <a href="https://www.youtube.com/channel/UC6Oi4llpkW3NkQucipZXWtg" target="_blank" style={{ color: '#90908f', fontSize: '18px' }} className="transition-colors" onMouseEnter={(e) => e.target.style.color = 'rgb(211, 32, 46)'} onMouseLeave={(e) => e.target.style.color = '#90908f'}>
                        <i className="fa-brands fa-youtube"></i>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Row 3: Reviews */}

                <div>
                  <h4 className="mb-3" style={{ fontFamily: 'Acumin Pro', color: '#e3e3e2', fontSize: '18px' }}>Reviews</h4>
                  <div className="flex" style={{ gap: '15px' }}>
                    <div style={{ backgroundColor: 'white', padding: '10px', width: '100px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src="https://geeksroot.com/images/trustpilot-cropped.svg"
                        alt="Trustpilot"
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '10px', width: '100px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src="https://geeksroot.com/images/google.svg"
                        alt="Google Reviews"
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '10px', width: '100px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src="https://geeksroot.com/images/bark_elite_pro.svg"
                        alt="Bark Elite Pro"
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '10px', width: '100px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src="https://geeksroot.com/images/clutch.svg"
                        alt="Clutch"
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{ backgroundColor: 'white', padding: '10px', width: '100px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src="https://geeksroot.com/images/designrush.svg"
                        alt="DesignRush"
                        style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Right side - 30% width with form */}
              <div className="w-[30%] flex items-center justify-end max-[1024px]:w-[100%] max-[1024px]:justify-start">
                <div className="w-full max-w-sm">
                  <h3 style={{ color: '#e3e3e2', display: 'block', fontSize: '34px', margin: '0 0 10px 0', fontFamily: 'Athene' }}>Get a quote</h3>
                  <form className="space-y-3">
                    <div>
                      <label style={{ color: '#e3e3e2b8', fontSize: '16px', display: 'block', margin: '20px 0 12px 0' }}>Choose your Subject</label>
                      <select style={{ background: '#181818', border: 'none', color: '#90908f', width: '100%', height: '45px', borderRadius: '0', marginBottom: '10px', padding: '0px 10px', fontSize: '16px' }}>
                        <option>Graphics Designing</option>
                        <option>2D-3D Animation</option>
                        <option>Web Development</option>
                        <option>Digital Marketing</option>
                        <option>App Development</option>
                        <option>Blockchain Development</option>
                        <option>DevOps</option>
                      </select>
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Name"
                        style={{ background: '#181818', border: 'none', color: '#90908f', width: '100%', height: '45px', borderRadius: '0', marginBottom: '10px', padding: '0px 10px', fontSize: '16px' }}
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email"
                        style={{ background: '#181818', border: 'none', color: '#90908f', width: '100%', height: '45px', borderRadius: '0', marginBottom: '10px', padding: '0px 10px', fontSize: '16px' }}
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Contact Information"
                        style={{ background: '#181818', border: 'none', color: '#90908f', width: '100%', height: '45px', borderRadius: '0', marginBottom: '10px', padding: '0px 10px', fontSize: '16px' }}
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Message"
                        rows="3"
                        style={{ background: '#181818', border: 'none', color: '#90908f', width: '100%', height: '45px', borderRadius: '0', marginBottom: '10px', padding: '0px 10px', fontSize: '16px' }}
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 px-4 rounded font-semibold transition-colors"
                      style={{ backgroundColor: '#d3202e', color: 'white', fontSize: '16px' }}
                    >
                      Submit
                    </button>
                  </form>
                </div>
              </div>
            </div>


          </div>
        </div>
      )}




    </header>

  );
};

export default Navbar;