import './Header.css'
import background from '../assets/header.png'
import logo from '../assets/logo.png'

function Header() {

  const headerBackground = {
      backgroundImage: `url(${background})`,
      backgroundSize: 'auto 70px', //image height locked at 70px, width auto
      backgroundPosition: 'left',
      backgroundRepeat: 'repeat-x', //repeat only horizontally
    };

  return (
    <>
        <header style={headerBackground}>
            <img src={logo} alt="logo" className="logo" />
        </header>
    </>
  );
}

export default Header;