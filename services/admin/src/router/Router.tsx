import { createBrowserRouter, Navigate } from 'react-router-dom';

const routes = [
    {
        path: '/admin',
        element: (
            <div>
                <h1>ADMIN</h1>
                <div>Admin Page</div>
            </div>
        )
    }
];

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/admin" replace />
    },
    ...routes
]);

export default routes;
