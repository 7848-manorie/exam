import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice"; 

export default function Navbar() {
  const user = useSelector((state) => state.auth.user); 
  const dispatch = useDispatch();

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-lg">
      <Link to="/" className="text-xl font-bold">Hotel Management System</Link>
      <div className="flex gap-4 items-center">
        <Link to="/rooms" className="hover:text-yellow-400">Rooms</Link>
        <Link to="/reservations" className="hover:text-yellow-400">Reservations</Link>
        <Link to="/reserve" className="hover:text-yellow-400">Book</Link>
        {user ? (
          <>
            <span className="font-medium">Hello, {user}</span>
            <button
              onClick={() => dispatch(logout())} 
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
