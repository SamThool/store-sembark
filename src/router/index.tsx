import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Home } from '../pages/Home';
import { ProductDetail } from '../pages/ProductDetail';
import { Cart } from '../pages/Cart';

const authLoader = async () => {
  return null;
};

const publicLoader = () => {
  return null;
};

export const adminLoader = async () => {
  const authResult = await authLoader();
  if (authResult) return authResult;
  return null;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        index: true,
        loader: publicLoader,
        element: <Home />,
      },
      {
        path: 'product/:id',
        loader: publicLoader,
        element: <ProductDetail />,
      },
      {
        path: 'cart',
        loader: publicLoader,
        element: <Cart />,
      },
    ]
  },
  {
    path: '*',
    element: <div className="p-8 text-center"><h1 className="text-2xl font-bold">404 - Page Not Found</h1></div>,
  },
]);
