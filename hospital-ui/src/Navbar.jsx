import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {
  const [user, setUser] = useState(() => localStorage.getItem('userinfo'));
  const navigate = useNavigate();

  useEffect(() => {
    function syncUser() {
      setUser(localStorage.getItem('userinfo'));
    }

    window.addEventListener('userinfo-changed', syncUser);

    return () => {
      window.removeEventListener('userinfo-changed', syncUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem('userinfo');
    setUser(null);
    window.dispatchEvent(new Event('userinfo-changed'));
    navigate('/login', { replace: true });
  }

  const navStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '40px',
    padding: '20px',
    margin: '15px',
    backgroundColor: '#d17717',
    borderRadius: '10px',
    border: '2px solid #d7da19',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '20px',
    fontWeight: 'bold',
  };

  const buttonStyle = {
    padding: '8px 14px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
  };

  return (
    <nav style={navStyle}>
      <NavLink to="/" style={linkStyle}>Home</NavLink>

      {user ? (
        <>
          <NavLink to="/patients" style={linkStyle}>Patients</NavLink>
          <NavLink to="/doctors" style={linkStyle}>Doctors</NavLink>
          <button
            type="button"
            style={buttonStyle}
            onClick={handleLogout}
          >
            Log out
          </button>
        </>
      ) : (
        <NavLink to="/login" style={linkStyle}>Log in</NavLink>
      )}
    </nav>
  );
}

export default Navbar;