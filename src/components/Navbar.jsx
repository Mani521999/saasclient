import { Link, useNavigate } from 'react-router-dom';
const Navbar = () => {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };
    return (
        <div className="nav">
            <Link to="/">Dashboard</Link>
            <Link to="/settings">Settings</Link>
            <button onClick={logout} style={{float: 'right', background:'red', color:'white', border:'none', cursor:'pointer'}}>Logout</button>
        </div>
    );
};
export default Navbar;