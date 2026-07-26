import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../App';
import { useUser } from '../context/UserContext';

export default function NavbarComponent() {
  const navigator = useNavigate();
  const { clearCart } = useContext(CartContext);
  const { username, setUsername } = useUser();

  // const logoutHandler = () => {
  //   localStorage.clear();
  //   sessionStorage.clear();
  //   setUsername(null); // ← logout နဲ့အတူ username ကို clear
  //   navigator("/");
  //   window.location.reload(); // optional
  // };

  const logoutHandlerv2 = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  clearCart();
  setUsername(null);
  navigator("/");
  window.location.reload();
};

  return (
    <nav className="bg-white shadow-md px-4 py-3 font-serif fixed w-full z-40 top-0 left-0">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link to="/" className="flex items-center">
            <img src="/images/perfumelogo2.jpg" alt="Logo" className="h-15 w-auto" />
            <span className='font-bold text-2xl text-rose-600 ml-2'>ScentHaven</span>
          </Link>
        </div>

        <ul className='flex items-center space-x-4 text-black'>
          <Link to="/"
             className="relative text-gray-800 font-medium hover:text-rose-500 px-3 py-4 group">Home
              <span className="absolute left-0 bottom-0.5 h-0.5 w-0 bg-rose-400
              group-hover:w-full transition-all duration-200"></span>
             </Link>
          
          <Link to="/"
             className="relative text-gray-800 font-medium hover:text-rose-500 px-3 py-4 group">About
              <span className="absolute left-0 bottom-0.5 h-0.5 w-0 bg-rose-400
              group-hover:w-full transition-all duration-200"></span>
             </Link>

            <Link to="/contact"
             className="relative text-gray-800 font-medium hover:text-rose-500 px-3 py-4 group">Contact
              <span className="absolute left-0 bottom-0.5 h-0.5 w-0 bg-rose-400
              group-hover:w-full transition-all duration-200"></span>
             </Link>
            
         
          
          {!username && (
            <Link to="/login" className="hover:text-rose-500 font-medium px-3 py-4">Login</Link>
          )}

          {username && (
            <div className="flex items-center gap-3 px-3">
              <span className="px-2 py-2 border border-pink-400 rounded-full text-black font-semibold">
                👤 {username}
              </span>
              <button
                onClick={logoutHandlerv2}
                className="hover:text-rose-500 font-medium px-3 py-4"
              >
                Logout
              </button>
            </div>
          )}
        </ul>
      </div>
    </nav>
  );
}

