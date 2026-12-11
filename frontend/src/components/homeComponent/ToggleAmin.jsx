import { faRobot } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function ToggleAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);

  function toggleAdmin() {
    setIsAdmin((prev) => !prev);
  }
  return (
    <div className=" top-15 right-2 fixed z-30 flex flex-col items-center justify-center  ">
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
              to="/owner"
              className="text-[.8rem] text-gray-950/80 font-semibold"
            >
              create a store
            </Link>
            <Link
              className="text-[.8rem] text-gray-950/80 font-semibold"
              to={'/owner/approved'}
            >
              Check orders
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ToggleAdmin;
