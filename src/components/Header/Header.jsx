import { useState, useEffect, useCallback } from 'react';
import { debounce } from '../../utils/performance';
import { navigationMenu } from '../../config/homeData';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = debounce(() => {
      setIsMobile(window.innerWidth <= 991);
    }, 200);
    
    setIsMobile(window.innerWidth <= 991);
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuHover = (menuId) => {
    if (!isMobile) {
      setActiveMenu(menuId);
    }
  };

  const handleMenuLeave = () => {
    if (!isMobile) {
      setActiveMenu(null);
    }
  };

  const toggleMobileSubmenu = (menuId) => {
    if (isMobile) {
      setActiveMenu(activeMenu === menuId ? null : menuId);
    }
  };

  return (
    <div className="header">
      <div className="head flex theme_white">
        <a href="/" className="logo">
          <span className="white" style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>武汉爱敲科技有限公司</span>
          <span className="default" style={{ color: '#2b5db3', fontSize: '18px', fontWeight: 'bold' }}>武汉爱敲科技有限公司</span>
        </a>
        
        <div className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            {navigationMenu.map((item) => (
              <li
                key={item.id}
                className={item.hasSubmenu ? 'xl' : ''}
                onMouseEnter={() => handleMenuHover(item.id)}
                onMouseLeave={handleMenuLeave}
              >
                <a
                  href={item.link}
                  className={activeMenu === item.id ? 'on' : ''}
                  onClick={(e) => {
                    if (item.hasSubmenu && isMobile) {
                      e.preventDefault();
                      toggleMobileSubmenu(item.id);
                    }
                  }}
                >
                  {item.name}
                  {item.hasSubmenu && isMobile && <i className="triangle"></i>}
                </a>
                {item.hasSubmenu && (
                  <div className={`menu ${activeMenu === item.id ? 'menu-active' : ''}`}>
                    <div className="container">
                      {item.submenu.map((category, index) => (
                        <dl key={index}>
                          <dt><a href="#">{category.category}</a></dt>
                          {category.items.map((subItem, subIndex) => (
                            <dd key={subIndex}>
                              <a href={subItem.link}>{subItem.name}</a>
                            </dd>
                          ))}
                        </dl>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex right">

        
        </div>
      </div>
    </div>
  );
};

export default Header;
