import { faCalendarAlt, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

function NoOrders({
  query = false,
  onSearch,
  icon = '',
  title = '',
  noButton = false,
  style = '',
  color = '',
}) {
  return (
    <div
      className={`${style ? style : 'h-60'}    w-full shadow-lg rounded-md flex flex-col items-center justify-center gap-2 bg-white`}
    >
      <FontAwesomeIcon
        icon={icon ? icon : query ? faSearch : faCalendarAlt}
        className={`text-[3rem] ${color ? color : 'text-black/20'}`}
      />
      <p className="text-black/60 font-semibold italic text-[.8rem]">
        {title
          ? title
          : query
            ? 'No search found'
            : 'No upcoming reservations scheduled'}
      </p>
      {!noButton && (
        <div className="w-full cursor-pointer mx-auto flex  flex-col items-center justify-center">
          {query ? (
            <div
              className="bg-black h-8 px-6 rounded-sm  text-white uppercase text-[.8rem] shadow-lg flex flex-col items-center justify-center  font-semibold"
              onClick={onSearch}
            >
              find a table
            </div>
          ) : (
            <Link
              className="bg-black h-8 px-6 rounded-sm  text-white uppercase text-[.8rem] shadow-lg flex flex-col items-center justify-center  font-semibold"
              to={'/search'}
            >
              book a table
            </Link>
          )}
          {/* <Link
          to={'/search'}
          className="bg-black h-8 px-6 rounded-sm  text-white uppercase text-[.8rem] shadow-lg flex flex-col items-center justify-center  font-semibold"
        >
          book a table
        </Link> */}
        </div>
      )}
    </div>
  );
}

export default NoOrders;
