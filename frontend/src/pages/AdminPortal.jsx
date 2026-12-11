import {
  faBook,
  faBowlFood,
  faCheckCircle,
  faCheckDouble,
  faCutlery,
  faTable,
  faUserCheck,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from '../components/homeComponent/Button';
import NoOrders from '../components/Books/NoOrders';
import { faPatreon } from '@fortawesome/free-brands-svg-icons';
import { use, useEffect, useState } from 'react';
import api from '../../axios/api';
import Booking from '../components/Books/Booking';
// import { order } from '../../../server/routes/order';
// import { order } from '../../../server/routes/order';
// import { set } from 'mongoose';

function AdminPortal() {
  const [diners, setDiners] = useState([]);
  const [orders, setOrders] = useState([]);
  const [owners, setOwners] = useState([]);
  const [status, setStatus] = useState(false);
  useEffect(() => {
    async function fetchAllDinners() {
      try {
        const { data } = await api.get('/dinner');
        console.log('data from fetch', data?.data);
        setDiners(data?.data);
      } catch (error) {
        throw new Response(
          JSON.stringify(
            {
              message: error?.response?.data?.message || 'Something went wrong',
            },
            { status: 500 },
          ),
        );
      }
    }

    fetchAllDinners();
  }, []);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const { data } = await api.get('/orders/getAll');
        console.log('data from orders', 0);
        setOrders(data?.data);
      } catch (error) {
        throw new Response(
          JSON.stringify(
            { message: error?.resposne?.data?.message },
            { status: 500 },
          ),
        );
      }
    }
    fetchBookings();
  }, []);

  useEffect(() => {
    async function getAllWaitingOwners() {
      try {
        const { data } = await api.get('/dinner/owners');

        console.log('data from owners', data?.data);
        setOwners(data?.data);
      } catch (error) {
        throw new Response(
          JSON.stringify(
            { message: error?.response?.data.message },
            { status: 500 },
          ),
        );
      }
    }

    getAllWaitingOwners();
  }, [status]);

  // useEffect(()=> {
  //   async function  fetchAllDines(){
  //     try {
  //       const {data } = await api.get('/dinner')
  //     } catch (error) {

  //     }
  //   }
  // }, [])

  async function handleCancelOrder(id, action) {
    try {
      const { data } = await api.post(`/dinner/modify/${id}?state=${action}`);

      setStatus((prev) => !prev);

      return data;
    } catch (error) {
      console.error(error?.message);
    }
  }
  return (
    <MainAdminComponent>
      <AdminHeader />

      {owners.length > 0 ? (
        owners.map((owner) => (
          <Booking
            handleCancelOrder={handleCancelOrder}
            order={{
              productId: owner['_id'],
              restaurantName: owner.restaurantName,
              time: owner.createdAt.split('T')[1].split('.')[0],
              date: owner.createdAt
                .split('T')[0]
                .split('-')
                .reverse()
                .join('/'),
              bookingCode: `GHA-${Math.floor(Math.random() * 900000 + 100000)}`,
            }}
          />
        ))
      ) : (
        <NoOrders
          icon={faCheckCircle}
          title="All restaurant reservation have been processed"
          noButton={true}
          color="text-green-500"
          style="h-40"
        />
      )}

      <RegisteredEstablishment diners={diners} />
      {/* <AnalyticBoard diners={diners} orders={orders} />
      <BookingActivities orders={orders} /> */}
    </MainAdminComponent>
  );
}

function BookingActivities({ orders }) {
  return (
    <div className="w-full flex flex-col gap-y-4 my-6">
      <h4 className="tracking-tight capitalize text-gray-700 font-bold  text-[1.1rem]">
        recent bookings activity
      </h4>
      <div className="w-full overflow-auto table-scroll">
        <table className="min-w-max">
          <thead className="bg-gray-400/20 rounded-t-[4rem]">
            <tr className="[&>th]:px-6 [&>th]:py-2 [&>th]:text-gray-700/70 [&>th]:uppercase [&>th]:text-[.7rem] [&>th]:tracking-tight rounded-t-md ">
              <th>ref code</th>
              <th>dinner</th>
              <th>restaurant</th>
              <th>details</th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
            {/* <tr className="[&>td]:px-6 [&>td]:py-2 [&>td]:text-gray-700/70 [&>td]:uppercase [&>td]:text-[.7rem] [&>td]:tracking-tight rounded-t-md">
              <td className="font-bold text-gray-950">GR-1W12345</td>
              <td>
                <p className="font-semibold tracking-tight">GreekStack</p>
                <p className="font-semibold tracking-tight text-[.4rem] text-gray-500/50">
                  dessybar.com
                </p>
              </td>
              <td className="font-bold text-gray-900">Flora Garden</td>
              <td className="font-semibold text-gray-400  tracking-tight text-[.6rem]">
                7/12/2026 at 19:00PM. 4 Guests
              </td>
              <td>
                <Status
                  title={'completed'}
                  style={'bg-blue-200 text-blue-700'}
                />
              </td>
            </tr> */}
            {orders
              .map((order) => order.ordersDetails)
              .flat()
              .map((order) => (
                <TableData order={order} />
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableData({ order }) {
  const { bookingCode, restaurantName, guest, time, slots, date, status } =
    order;
  return (
    <tr className="[&>td]:px-6 [&>td]:py-2 [&>td]:text-gray-700/70 [&>td]:uppercase [&>td]:text-[.7rem] [&>td]:tracking-tight rounded-t-md">
      <td className="font-bold text-gray-950">{bookingCode}</td>
      <td>
        <p className="font-semibold tracking-tight">GreekStack</p>
        <p className="font-semibold tracking-tight text-[.4rem] text-gray-500/50">
          dessybar.com
        </p>
      </td>
      <td className="font-bold text-gray-900">{restaurantName}</td>
      <td className="font-semibold text-gray-400  tracking-tight text-[.6rem]">
        {`${date.split('T')[0].split('-').reverse().join('/')} at ${date.split('T')[1].split('.')[0]}, ${guest} GUESTS`}
      </td>
      <td>
        <Status
          title={status}
          style={
            status === 'processing'
              ? 'bg-blue-200 text-blue-700 animate-pulse'
              : status === 'completed'
                ? 'bg-green-200 text-green-700'
                : 'bg-red-200 text-red-700'
          }
        />
      </td>
    </tr>
  );
}

function AnalyticBoard({ diners, orders }) {
  return (
    <div className="w-full grid grid-cols-2 gap-x-8 gap-y-4">
      <Analytics
        icon={faBowlFood}
        title={'active dinner'}
        number={
          diners?.filter((dine) => dine.status === 'confirmed').length || 0
        }
      />
      <Analytics
        icon={faUserGroup}
        title={'partners'}
        number={
          diners?.filter((dine) => dine.status === 'confirmed').length || 0
        }
      />
      <Analytics
        icon={faCutlery}
        title={'total venues'}
        number={diners.length || 10}
      />
      <Analytics
        icon={faBook}
        title={'bookings'}
        number={orders.map((order) => order.ordersDetails).flat().length}
      />
    </div>
  );
}

function Analytics({ icon, title, number }) {
  return (
    <div className="w-full shadow bg-white py-4 rounded-md flex flex-col gap-2 px-4">
      <div className="flex items-center gap-2  text-gray-800/50">
        <FontAwesomeIcon icon={icon} />
        <p className="font-bold tracking-wider uppercase text-[.6rem]">
          {title}
        </p>
      </div>
      <p className="font-semibold text-gray-900 text-[1.2rem]">{number} </p>
    </div>
  );
}

function RegisteredEstablishment({ diners }) {
  return (
    <div className="w-full flex flex-col items-start gap-2 my-10">
      <h3 className="font-semibold tracking-tight text-gray-950/60 text-[.9rem]">
        Registered Establishment (6)
      </h3>
      <div className="w-full overflow-auto table-scroll">
        <table className="min-w-max ">
          <thead>
            <tr className="[&>th]:uppercase [&>th]:text-gray-700/60 [&>th]:tracking-wide [&>th]:text-[.7rem] [&>th]:px-6 [&>th]:py-1">
              <th>establishment</th>
              <th>cusine & city </th>
              <th>owners account </th>
              <th>status / action</th>
            </tr>
          </thead>
          <tbody className="space-y-40">
            {diners.map((dine) => (
              <StoreEstablish dine={dine} />
            ))}

            {/* <StoreEstablish /> */}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StoreEstablish({ dine }) {
  const { restaurantName, cusineType, location, status, chef } = dine;
  return (
    <tr className="[&>td]:uppercase [&>td]:text-gray-900/90 [&>td]:tracking-wide [&>td]:text-[.7rem] [&>td]:px-6 [&>td]:pt-2 [&>td]:pb-4 [&>td]:font-semibold">
      <td>{restaurantName} </td>
      <td>
        {cusineType} - {location}
      </td>
      <td>{chef} </td>
      <td className="flex gap-3">
        {/* <span className="px-4 py-1 rounded-md shadow uppercase font-semibold tracking-tight ">
                  approved
                </span> */}
        <Status title="approved" style="bg-green-300/50 text-green-700" />
        <Status title="suspend" style="bg-red-300/50 text-red-700" />
      </td>
    </tr>
  );
}

function Status({ title, style }) {
  return (
    <span
      className={`${style} px-4 py-1 rounded-md shadow uppercase font-semibold tracking-tight text-[.6rem]`}
    >
      {title}
    </span>
  );
}

function MainAdminComponent({ children }) {
  return (
    <div className="w-full flex flex-col gap-4 mt-25 px-6">{children}</div>
  );
}

function AdminHeader() {
  return (
    <div className="flex flex-col items-start  w-full">
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={faUserCheck} />
        <div className="h3 tracking-tight font-semibold text-[1.4rem] text-black capitalize">
          admin console
        </div>
      </div>
      <div className="text-[.6rem] text-gray-600/80 font-semibold tracking-wide ">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis
      </div>
      <div className="max-w-60 mt-4">
        <Button style="bg-red-300/50 text-red-800 h-10" title="sign out" />
      </div>
    </div>
  );
}

export default AdminPortal;
