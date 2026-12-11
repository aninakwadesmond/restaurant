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
import { setOrders, setOrdersDetails } from '../stores/productSlice';
import { useState } from 'react';
import NoOrders from '../components/Books/NoOrders';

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

        console.log(',data', data);

        console.log('get ordered product', data?.data?.products, data?.data);
        dispatch(setOrders(data?.data?.products));
        dispatch(setOrdersDetails(data?.data?.ordersDetails));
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
        <OrdersTable />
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

function OrdersTable({ order }) {
  const { ordersDetails } = useSelector((state) => state.product);
  return (
    <div className="w-full mt-9">
      <p className="font-semibold tracking-wide mb-3 text-[1.3rem] text-gray-950/70 capitalize">
        Order history
      </p>
      <div className="max-w-full rounded-md shadow overflow-x-auto overflow-y-auto max-h-100  scroll-smooth table-scroll">
        <table className="min-w-max ">
          <thead className="">
            <tr className="[&>th]:px-2 [&>th]:py-2 [&>th]:text-center [&>th]:capitalize [&>th]:text-[.8rem] [&>th]:text-gray-950/60 [&>th]:tracking-wide">
              <th>order Image</th>
              <th>restaurant name</th>
              <th>bookingCode</th>
              <th>guests</th>
              <th>time</th>
              <th>date </th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
            {ordersDetails &&
              ordersDetails?.length > 0 &&
              ordersDetails.map((order, index) => (
                <OrderItem order={order} key={index} index={index} />
              ))}
            {/* <OrderItem />
            <OrderItem /> */}
            {/* <OrderItem />
            <OrderItem />
            <OrderItem />
            <OrderItem />
            <OrderItem />
            <OrderItem />
            <OrderItem /> */}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrderItem({ order, index }) {
  const { restaurantName, bookingCode, guests, time, date, status } = order;

  const { orders } = useSelector((state) => state.product);
  return (
    <tr className=" [&>td]:px-2 [&>td]:py-2 [&>td]:capitalize [&>td]:text-[.7rem] [&>td]:font-semibold [&>td]:text-black/60 [&>td]:text-center">
      <td className="">
        <div className="w-15 h-10 rounded-md shadow overflow-hidden ">
          <img
            src={`${SERVER_URL}/${orders[index]['image']}`}
            alt="image"
            className={`w-full h-full object-cover ${status === 'cancelled' ? 'contrast-50' : status === 'completed' ? 'contrast-125' : 'contrast-60'}`}
          />
        </div>
      </td>
      <td>{restaurantName} </td>
      <td>{bookingCode}</td>
      <td>{guests}</td>
      <td>{date.split('T')[1].split('.')[0]} </td>
      <td>{date.split('T')[0].split('-').reverse().join('/')}</td>
      <td>
        <button
          className={`text-center bg-green outline-0 border border-gray-900/10 py-1 shadow rounded-md px-3 text-[.6rem] tracking-tight text-gray-600/70 ${status === 'cancelled' ? 'bg-red-400 text-white' : status === 'completed' ? 'bg-green-400 text-white' : 'animate-pulse'}`}
        >
          {status}
        </button>
      </td>
    </tr>
  );
}
// function NoOrders() {
//   return (
//     <div className="h-60 w-full shadow-lg rounded-md flex flex-col items-center justify-center gap-2 bg-white">
//       <FontAwesomeIcon
//         icon={faCalendarAlt}
//         className="text-[3rem] text-black/20"
//       />
//       <p className="text-black/60 font-semibold italic text-[.8rem]">
//         No upcoming reservations scheduled
//       </p>
//       <div className="w-full cursor-pointer mx-auto flex  flex-col items-center justify-center">
//         <Link
//           to={'/search'}
//           className="bg-black h-8 px-6 rounded-sm  text-white uppercase text-[.8rem] shadow-lg flex flex-col items-center justify-center  font-semibold"
//         >
//           book a table
//         </Link>
//       </div>
//     </div>
//   );
// }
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
