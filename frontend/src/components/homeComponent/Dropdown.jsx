import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';
import { useDispatch, useSelector } from 'react-redux';
import { setDropdown, setShowModal, setUser } from '../../stores/HomeSlice';
import api from '../../../axios/api';
import { toast } from 'react-toastify';

function Dropdown() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.home);
  const navigate = useNavigate();
  function handleShowModal() {
    if (user) {
      navigate('/dashboard');
      handleDropModal();
      return;
    }
    dispatch(setShowModal());
    handleDropModal();
  }

  function handleDropModal() {
    dispatch(setDropdown('false'));
  }

  async function handleLogout() {
    // clear the token and set user to nulll
    try {
      const { data } = await api.post('/users/logout');
      dispatch(setUser(null));
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.message);
    }
  }

  // const { user } = useSelector((state) => state.home);
  return (
    <div className="w-full h-auto  flex flex-col gap-8   px-6 py-5 shadow-md z-40 bg-white  ">
      <div className="flex flex-col items-start  gap-4">
        <Link
          className="font-semibold text-black/80 tracking-wide"
          to={'/'}
          onClick={handleDropModal}
        >
          Discover
        </Link>
        <Link
          className="font-semibold text-black/80 tracking-wide"
          to={'/search'}
          onClick={handleDropModal}
        >
          Restaurant
        </Link>
        <div
          className="font-semibold text-black/80 tracking-wide cursor-pointer"
          onClick={handleShowModal}
        >
          Reservation
        </div>
      </div>

      {user ? <LoginUi user={user} onClick={handleLogout} /> : <SignUp />}
    </div>
  );
}

function SignUp() {
  return (
    <div className="flex flex-col w-full">
      <Button style="text-black/80" title="Sign in" />
      <Button style="bg-black text-white" title="Sign up" />
    </div>
  );
}

function LoginUi({ user, onClick }) {
  const { fullName: name, email, role } = user;
  console.log('name', name, 'user', user);
  return (
    <div className="flex flex-col w-fulll gap-2">
      <div className="flex items-center justify-start  gap-4">
        <div className="w-14 h-14 rounded-full bg-amber-100/90 flex flex-col items-center justify-center shadow">
          <p className="uppercase font-semibold text-black/90 text-[1.2rem]">
            {name.split('')[0]}
          </p>
        </div>
        <div className="flex flex-col ">
          <p className="font-semibold uppercase tracking-tight text-black/80">
            {name}
          </p>
          <p className="text-black/60 text-[.7rem] tracking-wide font-semibold">
            {email}
          </p>
        </div>
      </div>
      <div className="my-2 flex flex-col gap-1 w-full">
        <h3 className="font-semibold  text-black/70 text-[.9rem] tracking-wide">
          My Bookings
        </h3>
        {role === 'admin' && (
          <Link
            className="font-semibold  text-black/70 text-[.9rem] tracking-wide"
            to="/admin"
          >
            admin page
          </Link>
        )}
        {role === 'customer' && (
          <Link
            className="font-semibold  text-black/70 text-[.9rem] tracking-wide"
            to="/owner/approved"
          >
            owner page
          </Link>
        )}

        <div className="w-40 ">
          <Button
            style=" h-10 text-red-900"
            title={'Sign out'}
            onHandleOrder={onClick}
          />
        </div>
      </div>
    </div>
  );
}
export default Dropdown;
