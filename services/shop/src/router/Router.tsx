import { createBrowserRouter, Navigate } from 'react-router-dom';
import { sum } from '@packages/shared';

const routes = [
    {
        path: '/shop',
        element: (
            <div>
                <h1>SHOP</h1>
                <div>{sum(2, 4)}</div>
            </div>
        )
    }
];

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/shop" replace />
    },
    ...routes
]);

export default routes;
