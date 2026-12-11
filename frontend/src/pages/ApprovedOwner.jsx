import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { PortalHeader } from '../components/restaurant/PortalHeader';
import { faCalendar, faMap, faUser } from '@fortawesome/free-regular-svg-icons';
import {
  faCarBurst,
  faMapLocation,
  faNavicon,
  faRobot,
} from '@fortawesome/free-solid-svg-icons';
import BookingSwiper from '../components/swiper/BookingSwiper';
import { SwiperSlide } from 'swiper/react';
import { width } from '@fortawesome/free-solid-svg-icons/faLocationDot';
import { useEffect } from 'react';
import api from '../../axios/api';
import { useState } from 'react';
import NoOrders from '../components/Books/NoOrders';
import ToggleAdmin from '../components/homeComponent/ToggleAmin';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function ApprovedOwner() {
  const [orders, setOrders] = useState([]);
  const [recall, setRecall] = useState(false);
  const { user } = useSelector((state) => state.home);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const { data } = await api.get(`/orders/${user?._id}`);
        setOrders(data?.data['ordersDetails']);

        console.log(
          'data from fetchOrders',
          data?.data['ordersDetails'],
          data?.data['ordersDetails'],
        );
      } catch (error) {
        console.log('error from get orders', error?.response.data);
        throw new Response(
          JSON.stringify({
            message: error?.response.data || 'Something went wrong',
          }),
        );
      } finally {
        setRecall(false);
      }
    }

    fetchOrders();
  }, [recall]);

  async function handleCancelOrder(id, status) {
    console.log('id', id);
    try {
      console.log('start deleting', id);
      const { data } = await api.delete(
        `/orders/owner/${id}?${status ? `status=${status}` : ''}`,
      );

      toast.success(`${data?.message}`);
      setRecall(true);

      // console.log('data recieved', data);
      // const { data } = await api.get(`/orders`);

      // setOrders(data?.data['ordersDetails']);
      // console.log('not cancelled', data?.data['ordersDetails']);
    } catch (error) {
      throw new Response(
        JSON.stringify({
          message: error?.response.data || 'Something went wrong',
        }),
      );
    }
  }

  // const [isAdmin, setIsAdmin] = useState(false);

  // function toggleAdmin() {
  //   setIsAdmin((prev) => !prev);
  // }
  return (
    <div className="w-full mt-25 px-6">
      {/* <div className=" top-15 right-2 fixed z-30 flex flex-col items-center justify-center  ">
        <div className="flex flex-col items-center justify-center    rounded-full gap-y-2 mt-4 ">
          <div
            className="w-12 h-12 rounded-full shadow flex flex-col items-center justify-center  bg-white animate-pulse "
            onClick={toggleAdmin}
          >
            <FontAwesomeIcon
              icon={faRobot}
              className="text-[.9rem]  font-semibold text-amber-800/70 "
            />
          </div>
          {isAdmin && (
            <div className="flex flex-col items-center justify-center  gap-2  min-w-50 py-2 shadow bg-white  w-full divide-y divide-black/40 ">
              <Link
                to="/owner/approved"
                className="text-[.8rem] text-gray-950/80 font-semibold"
              >
                create a store
              </Link>
              <Link
                className="text-[.8rem] text-gray-950/80 font-semibold"
                to={'/owner/admin'}
              >
                Check orders
              </Link>
            </div>
          )}
        </div>
      </div> */}
      <ToggleAdmin />

      <PortalHeader />
      {orders && orders.length > 0 ? (
        <ActiveReservation
          orders={orders}
          handleCancelOrder={handleCancelOrder}
        />
      ) : (
        <NoOrders
          icon={faCarBurst}
          title="No pending order"
          noButton={true}
          style="h-30"
        />
      )}
    </div>
  );
}

function ActiveReservation({ orders, handleCancelOrder }) {
  return (
    <div className="w-full flex flex-col gap-1 items-start">
      <h3 className="font-semibold text-gray-800 tracking-wide capitalize">
        active reservation
      </h3>

      <div className="h-70  w-full overflow-hidden">
        {orders?.length > 0 ? (
          <BookingSwiper
            // className="max-h-70"
            slidePerview={5}
            // style={{ height: '100%', width: '100%' }}
          >
            {orders.map((order, index) => (
              <SwiperSlide
                className="h-100 max-h-100 overflow-hidden"
                style={{ height: '130px', width: '100%' }}
                key={index}
              >
                <Booking order={order} handleCancelOrder={handleCancelOrder} />
              </SwiperSlide>
            ))}

            {/* <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide>
            <SwiperSlide style={{ height: '130px' }}>
              <Booking
                bookingCode="gh-123445"
                name="Dessy"
                guest="6 Guest"
                time="22:00 PM"
                date="6/26/2026"
              />
            </SwiperSlide> */}
            {/* <Booking
            bookingCode="gh-224565"
            name="Dessy"
            guest="2 Guest"
            time="20:00 PM"
            date="6/25/2026"
          />
          <Booking
            bookingCode="gh-224565"
            name="Dessy"
            guest="2 Guest"
            time="20:00 PM"
            date="6/25/2026"
          />
          <Booking
            bookingCode="gh-224565"
            name="Dessy"
            guest="2 Guest"
            time="20:00 PM"
            date="6/25/2026"
          />
          <Booking
            bookingCode="gh-224565"
            name="Dessy"
            guest="2 Guest"
            time="20:00 PM"
            date="6/25/2026"
          />
          <Booking
            bookingCode="gh-224565"
            name="Dessy"
            guest="2 Guest"
            time="20:00 PM"
            date="6/25/2026"
          /> */}
          </BookingSwiper>
        ) : (
          <NoOrders />
        )}
      </div>
    </div>
  );
}

function Booking({ order, handleCancelOrder = () => {} }) {
  const {
    productId,
    restaurantName,
    bookingCode = 'gh-1234',
    guest = 3,
    time,
    date,
  } = order;
  console.log('ids', productId);
  return (
    <div className="w-full my-1 bg-white shadow gap-2 rounded-md border border-black/10 max-h-100">
      <div className="bg-white shadow rounded md px-6 py-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-gray-800 tracking-wide capitalize">
                {restaurantName}
              </h3>
              <p className="w-20 truncate text-center py-1 px-2 border border-black/10 rounded-md  shadow uppercase text-[.6rem] font-semibold tracking-tight text-gray-800/60 ">
                {bookingCode}
              </p>
            </div>
            <div className="flex items-center w-full gap-2">
              <MoreCount icon={faUser} title={guest} />
              <MoreCount icon={faMap} title={time} />
              <MoreCount icon={faCalendar} title={date} />
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p
              className="text-sm uppercase tracking-tight text-white font-semibold bg-green-600 px-4 py-1 rounded-sm shadow text-[.5rem] cursor-pointer"
              onClick={() => handleCancelOrder(productId, 'completed')}
            >
              complete
            </p>
            <p
              className="text-sm uppercase tracking-tight text-white font-semibold bg-red-600 px-4 py-1 rounded-sm shadow text-[.5rem] cursor-pointer"
              onClick={() => handleCancelOrder(productId)}
            >
              cancel
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoreCount({ icon, title }) {
  return (
    <div className="flex items-center justify-start gap-1 text-[.6rem] font-semibold text-gray-900/50">
      <div className="flex items-center gap-1">
        <FontAwesomeIcon icon={icon} />
        <span>{title}</span>
      </div>
    </div>
  );
}

export default ApprovedOwner;
