import { faCalendarAlt, faClock } from '@fortawesome/free-regular-svg-icons';
import {
  faCalendar,
  faLocationDot,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from '../components/homeComponent/Button';
import DiningItem from '../components/homeComponent/DiningItem';
import Trending from '../components/homeComponent/Trending';
import Footer from '../components/homeComponent/Footer';
import { Link, redirect, useLoaderData, useNavigate } from 'react-router-dom';
import Reference from '../components/Books/Reference';
import BookingSwiper from '../components/swiper/BookingSwiper';
import { SwiperSlide } from 'swiper/react';
import api from '../../axios/api';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setShowModal } from '../stores/HomeSlice';
import axios from 'axios';
import { setOrders } from '../stores/productSlice';
import { useState } from 'react';

const SERVER_URL = import.meta.env.VITE_SERVER_URL;
function Reservation() {
  // const bookingArray = []
  const data = useLoaderData();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { orders } = useSelector((state) => state.product);

  const [trendingDInner, setTrendingDInner] = useState([]);

  useEffect(() => {
    if (!data) {
      dispatch(setShowModal());
      // navigate('/');
    }
  }, [data]);

  useEffect(() => {
    async function loadOrders() {
      try {
        const { data } = await api.get('/orders');

        console.log('get ordered product', data?.data?.products);
        dispatch(setOrders(data?.data?.products));
      } catch (error) {
        console.log('error49 ', error);
        throw new Response(
          JSON.stringify({ message: error?.response?.data?.message }),
          { status: 500 },
        );
      }
    }

    loadOrders();
  }, []);

  useEffect(() => {
    async function loadDinner() {
      try {
        const { data } = await api.get('/dinner');

        console.log('data form dinner', data?.data);
        setTrendingDInner(data?.data);
      } catch (error) {
        throw new Response(
          JSON.stringify({ message: error?.response?.data?.message }),
          { status: 500 },
        );
      }
    }

    loadDinner();
  }, []);
  return (
    <div className="flex flex-col items-start mt-25 gap-8 w-full px-6  no-scrollbar scroll-smooth">
      <div className="flex flex-col gap-[.1rem]">
        <h1 className="font-semibold trackijng-wide text-black/80 text-[1.8rem]">
          Welcome back, DESMOND
        </h1>
        <p className="text-black/50 text-[.7rem] font-semibold tracking-wide">
          Manage your opening dining experience
        </p>
      </div>
      <div className="flex flex-col gap-6 w-full">
        <h4 className="font-semibold text-[1.3rem] text-black/70">
          Upcoming Bookings
        </h4>
        {/* no items order */}
        {/* */}
        {/* <div className="flex flex-col items-center justify-center gap-6 max-h-100 w-full overflow-y-auto bg-amber-500 no-scrollbar smooth-scroll"> */}
        {orders?.length > 0 ? (
          <BookingSwiper>
            {orders.map((book, index) => (
              <SwiperSlide key={`${book?._id}-${index}`}>
                <Booking book={book} />
              </SwiperSlide>
            ))}
          </BookingSwiper>
        ) : (
          <NoOrders />
        )}
        {/* <BookingSwiper>
          {Array.from({ length: 50 }, (_, i) => i + 1).map((book) => (
            <SwiperSlide key={book}>
              <Booking />
            </SwiperSlide>
          ))}
        </BookingSwiper> */}

        {/* </div> */}
      </div>
      <div className="flex flex-col gap-4 w-full mt-10 ">
        <h4 className="w-full font-semibold text-black/80 text-[1.4rem] tracking-tight ">
          Recommended for You
        </h4>
        <div className="w-full">
          <Trending noHeader={true} images={trendingDInner} />
        </div>
        <div className="w-full mt-20">
          <Footer />
        </div>
      </div>
    </div>
  );
}

function NoOrders() {
  return (
    <div className="h-60 w-full shadow-lg rounded-md flex flex-col items-center justify-center gap-2 bg-white">
      <FontAwesomeIcon
        icon={faCalendarAlt}
        className="text-[3rem] text-black/20"
      />
      <p className="text-black/60 font-semibold italic text-[.8rem]">
        No upcoming reservations scheduled
      </p>
      <div className="w-full cursor-pointer mx-auto flex  flex-col items-center justify-center">
        <Link
          to={'/search'}
          className="bg-black h-8 px-6 rounded-sm  text-white uppercase text-[.8rem] shadow-lg flex flex-col items-center justify-center  font-semibold"
        >
          book a table
        </Link>
      </div>
    </div>
  );
}
function Booking({ book }) {
  const dispatch = useDispatch();

  const [isDeleteing, setIsDeleting] = useState(false);
  // console.log('ready to book', book);

  // useEffect(()=> {}, [])

  async function handleCancelOrder() {
    try {
      setIsDeleting(false);
      const { data } = await api.delete(`/orders/${book._id}`);

      dispatch(setOrders(data?.data?.products));
      setIsDeleting((prev) => !prev);
    } catch (error) {
      throw new Response(
        JSON.stringify({
          message: error?.response?.data?.message || 'Something went wrong',
        }),
      );
    }
  }
  const { image, title, heading, slots, location } = book;
  return (
    <div className="flex flex-col items-start gap-3 p-4 rounded-md bg-white shadow">
      <div className="flex items-start gap-4">
        <div className="w-18 h-18 rounded-md overflow-hidden">
          <img
            src={`${SERVER_URL}/${image}`}
            alt="image"
            className="w-full h-full overflow-hidden object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-1">
          <h3 className="font-semibold text-black">{title}</h3>
          <div className="flex items-center gap-1 text-[.6rem">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-[.8rem] text-gray-700"
            />
            <span className="text-[.7rem] font-semibold text-gray-800/80">
              {location}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center w-full bg-gray-400/10 px-6 py-4 flex-wrap gap-x-8 gap-y-6 rounded-md">
        <Reference icon={faCalendar} value="24/11/2026" />
        <Reference icon={faClock} value="22:00 PM" />
        <Reference icon={faUserGroup} value="2 Guests" />
      </div>
      <div className="flex w-full items-center justify-end">
        <div className="w-25 ">
          <Button
            title={'cancel'}
            style="bg-white text-red-600 h-10 "
            textSize="text-[.6rem]"
            onHandleOrder={handleCancelOrder}
          />
        </div>
      </div>
    </div>
  );
}

export async function loader() {
  try {
    const { data } = await api.get('/users/verifyToken');
    console.log('data from loader', data);
    toast.success(data?.success);
    return data;
  } catch (error) {
    console.error(error?.response);
    console.log('error', error?.response.data, error?.response.status);
    // toast.error(error?.response?.data?.message);
  }
}

export default Reservation;
