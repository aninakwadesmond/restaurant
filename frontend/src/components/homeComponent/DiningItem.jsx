import { faLocationDot, faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setCurrentData } from '../../stores/productSlice';

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

function DiningItem({ dinner }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleNavigateDetails(data) {
    dispatch(setCurrentData(data));
    navigate(`/details/${data._id}`);
  }
  const { image, title, heading, location, slots, price } = dinner;
  return (
    <div
      // to={`/details/${slots[Math.ceil(Math.random() * Number(slots.length))]}`}

      className="w-full rounded-md shadow-lg bg-white "
      onClick={() => handleNavigateDetails(dinner)}
    >
      <div className="w-full h-80 rounded-t-sm overflow-hidden relative">
        <img
          src={`${SERVER_URL}/${image}`}
          alt="dining table"
          className="w-full h-full object-center rounded-t-sm overflow-hidden contrast-125"
        />
        <div className="absolute bottom-5 left-5 bg-black text-white uppercase  px-4 py-2 text-[.6rem] tracking-[.15rem] ">
          recommended
        </div>
      </div>
      <div className="flex flex-col items-start justify-center gap-3 p-6">
        <div className="flex w-full items-center justify-between">
          <p className="uppercase tracking-[.2rem] font-semibold text-[.7rem] text-orange-950">
            {title}
          </p>
          <div className="flex items-center gap-2">
            <p className="  text-orange-950 flex items-center gap-1  font-bold text-[.9rem]">
              <FontAwesomeIcon
                icon={faStar}
                className="font-bold text-[.7rem]"
              />
              4.8
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-2">
            <h4 className="font-bold tracking-tight text-xl text-gray-900 capitalize">
              {heading}
            </h4>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faLocationDot} />
              <p className="font-semibold text-[.8rem] tracking-widest text-gray-700">
                {location}
              </p>
            </div>
          </div>
          <p className="p font-semibold  text-orange-950/70 text-[1.2rem] tracking-wide ">
            {`$${price || price?.toFixed(2)}`}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-2 items-start justify-center overflow-x-auto w-full table-scroll">
          <p className="uppercase text-[.6rem] tracking-[.2rem] font-semibold text-orange-950">
            quick reservation
          </p>
          <div className="flex gap-2 items-center rounded-sm min-w-max ">
            {slots.map((time, index) => (
              <TimeReservation timer={time} key={index} />
            ))}
            <TimeReservation timer="all slots" bg="bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeReservation({ timer, bg = 'bg-gray-100' }) {
  return (
    <p
      className={`py-2 px-5 ${bg} cursor-pointer shadow  text-[.6rem] tracking-[.1rem] border border-black/10 font-semibold text-amber-950 uppercase truncate overflow-hidden min-w-0 `}
    >
      {timer}
    </p>
  );
}

export default DiningItem;
