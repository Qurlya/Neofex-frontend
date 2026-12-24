import { Link, Outlet } from 'react-router-dom';

export const App = () => {
    return (
        <div>
            <nav style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/admin">Admin</Link>
            </nav>
            <Outlet />
        </div>
    );
};
