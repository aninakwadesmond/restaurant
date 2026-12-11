import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home, { loader as dinnerLoader } from './pages/Home';
import RootNavigation from './components/homeComponent/RootNavigation';
import Restaurants from './pages/Restaurants';
import { Provider } from 'react-redux';
import store from './stores/store';
import Details from './pages/Details';
import Reservation, { loader as verifyToken } from './pages/Reservation';
import Bookings, { loader as userLoader } from './pages/Bookings';
import Booked from './pages/Booked';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { action as LoginAction } from './components/logins/Signin';
import OwnersPortal, { action as RestaurantAction } from './pages/OwnersPortal';
import ApprovedOwner from './pages/ApprovedOwner';
import AdminPortal from './pages/AdminPortal';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootNavigation />,
    action: LoginAction,
    loader: verifyToken,
    id: 'verify-token',
    children: [
      { index: true, element: <Home />, loader: dinnerLoader },
      { path: 'search', element: <Restaurants />, action: LoginAction },
      { path: 'details/:id', element: <Details /> },
      { path: 'dashboard', element: <Reservation /> },
      { path: 'booking/:id', element: <Bookings />, loader: userLoader },
      { path: 'booked/:id', element: <Booked /> },
      {
        path: 'owner',

        children: [
          { index: true, element: <OwnersPortal />, action: RestaurantAction },
          { path: 'approved', element: <ApprovedOwner /> },
        ],
      },
      { path: 'admin', element: <AdminPortal /> },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
        className={'text-[.8rem] '}
      />
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
