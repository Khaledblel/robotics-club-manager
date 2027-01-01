import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <nav className="navbar">
      <span className="brand">Robotics Club</span>
      {user ? (
        <>
          <NavLink to="/">Robots</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button className="quiet" onClick={() => dispatch(logout())}>Log out ({user.name})</button>
        </>
      ) : (
        <>
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
