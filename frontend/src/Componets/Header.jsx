import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import './styles/Header.css';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Header = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    function handleLogout() {
        localStorage.removeItem('user');
        setUser(null); // ✅ user state clear
        toast.info("Logout successful!", {
            position: "top-left",
            autoClose: 2000,
        });
    }

    return (
        <>
            {user ? (
                <div className="dropdown text-end pe-4 header-bg">
                    <img
                         src={user.User_img} alt="Profile"
                       
                        className="rounded-circle"
                        style={{ width: "40px", height: "40px", cursor: "pointer" }}
                        data-bs-toggle="dropdown"
                    />
                    <ul className="dropdown-menu dropdown-menu-end">
                        <li><span className="dropdown-item-text">{user.Name}</span></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><Link to={'/profile'} className="dropdown-item-text nav-link ps-3"> View Profile</Link></li>
                        <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
                    </ul>
                </div>
            ) : (
                <div className='header-bg p-2 d-flex justify-content-end gap-3 me-1  '>
                    {/* ✅ pass setUser to LoginForm */}
                    <LoginForm  setUser={setUser} />   
                    <SignupForm />
                </div>
            )}

            {/* ✅ Toast container once in Header (global) */}
            <ToastContainer />
        </>
    )
}

export default Header;
