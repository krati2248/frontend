import { useEffect } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Header = () => {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchData = async () => {

      await axios.get('https://summarizer-backend-93cg.onrender.com/me', { withCredentials: true })
        .then((resp) => setUser(resp.data))
        .catch(() => setUser(null));

    };
    fetchData();
  }, []);
  const hndl = async () => {
    try {

      navigate('/login');
    }
    catch (error) {
      console.log(error);
    }
  }
  const handleLogout = async () => {
    try {
      const resp = await axios.get('https://summarizer-backend-93cg.onrender.com/logout', { withCredentials: true });
      setUser(null);
      navigate('/login');
    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <>


      <>
        <nav className="bg-white shadow sticky top-0 z-50 mb-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
            {/* Brand */}
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Summarizer</h1>
            </Link>

            {/* Desktop menu */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Home
              </Link>

              <Link to="/getAll" className="text-gray-700 hover:text-blue-600 font-medium">
                History
              </Link>
                {user ? (
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    Register
                  </Link>
                </>
              )}
               
              {user && (
                <>
                   
                  <Link to='/profile' className="text-gray-700 hover:text-blue-600 font-medium">
                    Profile
                  </Link>
                  <img
            src={user?.image?.url}
            alt="Profile"
            className="w-11 h-11 rounded-full border-4  object-cover shadow-md"
          /> 
                </>
                
                 
              )}

              {/* Conditional Buttons */}
               
            </div>
          </div>
        </nav>
      </>

    </>



  )
}

export default Header
