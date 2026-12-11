import {
  faClose,
  faHamburger,
  faNavicon,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';
import {
  Outlet,
  useLocation,
  Link,
  useActionData,
  useRouteLoaderData,
} from 'react-router-dom';
import Dropdown from './Dropdown';
import { useDispatch, useSelector } from 'react-redux';
import { setDropdown, setShowModal, setUser } from '../../stores/HomeSlice';
import Signin from '../logins/Signin';
import Footer from './Footer';
import { useRef } from 'react';

function RootNavigation() {
  const location = useLocation();
  console.log('the location path', location);
  const isSearchLocation = location?.pathname === '/search';
  const [isScrolled, setIsScrolled] = useState(false);

  const dispatch = useDispatch();
  const { dropdown, showModal } = useSelector((state) => state.home);

  const data = useActionData();
  const token = useRouteLoaderData('verify-token');

  useEffect(() => {
    if (!data) return;
    console.log('submit data', data);
    dispatch(setShowModal());
    dispatch(setDropdown('false'));
    console.log('data to set ', data);
    dispatch(setUser(data?.data));
  }, [data]);

  useEffect(() => {
    if (token) {
      console.log('token', token);
      dispatch(setUser(token.data));
    }
  }, [token]);

  function handleToggleDropdown() {
    dispatch(setDropdown());
  }

  useEffect(() => {
    function handleScroll() {
      // console.log('window scroll', window.scrollY);
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    // dispatch(setDropdown('false'));
  }, [pathname]);

  const screenRef = useRef(null);
  useEffect(() => {
    function handleClose(event) {
      if (!event) return;
      if (screenRef.current && screenRef.current.contains(event.target)) {
        dispatch(setDropdown());
      }
    }

    window.addEventListener('mousedown', handleClose);

    return () => {
      window.removeEventListener('mousedown', handleClose);
    };
  }, []);

  return (
    <div
      className={`relative  no-scrollbar smooth-scroll w-full  container overflow-x-hidden  `}
    >
      {dropdown && (
        <div
          className="absolute w-full h-full bg-black/80 top-0 left-0 right-0 bottom-0 z-10 "
          ref={screenRef}
        ></div>
      )}

      <div
        className={`flex flex-col  top-0 left-0 z-30  fixed ${showModal ? 'blur-xs' : ''} ${isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'} transition-all duration-300 ease-in-out shadow-sm`}
      >
        <div className="flex items-center justify-between w-full container  py-4 px-6  ">
          <Link className=" max-w-1/2" to={'/'}>
            <img
              src="/logo.svg"
              alt="logo image"
              className={`object-center w-[65%]
              
               
              brightness-0 `}
            />
          </Link>
          <div className="cursor-pointer" onClick={handleToggleDropdown}>
            <FontAwesomeIcon
              icon={dropdown ? faClose : faNavicon}
              className={`text-lg `}
            />
          </div>
        </div>
        {dropdown && <Dropdown />}
      </div>

      <Outlet />
      {showModal && <Signin />}

      <div className="w-full my-30">
        <Footer />
      </div>
    </div>
  );
}

export default RootNavigation;
