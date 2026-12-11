import { faCalendar, faMap, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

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
              onClick={() => handleCancelOrder(productId, 'canceled')}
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

export default Booking;
