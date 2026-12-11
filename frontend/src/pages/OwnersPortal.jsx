import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from '../components/homeComponent/Button';
import {
  faChevronDown,
  faCutlery,
  faImage,
  faUpload,
} from '@fortawesome/free-solid-svg-icons';
import { useRef } from 'react';
import { useState } from 'react';
import Footer from '../components/homeComponent/Footer';

import {
  Form,
  useActionData,
  useNavigate,
  useNavigation,
  useSubmit,
} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setOwnerSlots } from '../stores/productSlice';
import api from '../../axios/api';
import { useEffect } from 'react';
import { PortalHeader } from '../components/restaurant/PortalHeader';
import ToggleAdmin from '../components/homeComponent/ToggleAmin';

function OwnersPortal() {
  const { ownerSlots } = useSelector((state) => state.product);
  const submit = useSubmit();

  const [isSubmit, setIsSubmitting] = useState(false);

  const actionData = useActionData();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!actionData) return;
    setIsLoading(false);
    navigate('/owner/approved');
  }, [actionData]);
  function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);

    console.log('ready to submit');
    setIsSubmitting((prev) => prev);
    const formData = new FormData(e.target);
    // const response = Object.fromEntries(data.entries());

    formData.append('slots', JSON.stringify(ownerSlots));
    console.log('inputs', formData);

    submit(formData, { method: 'post', encType: 'multipart/form-data' });
    // console.log('form data + slots', { ...response, slots: ownerSlots });
  }
  return (
    <div className="px-6">
      <ToggleAdmin />
      <PortalHeader />
      <SetupRestaurant
        onSubmit={handleSubmit}
        isSubmit={isSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}

function AvailableSlots({ title, onSubmit, isSubmit, isLoading }) {
  const [slots, setSlots] = useState([]);
  const actionData = useActionData();

  const navigation = useNavigation();

  // const [isLoading, setIsLoading] = useState(false);

  const { ownerSlots } = useSelector((state) => state.product);

  const dispatch = useDispatch();

  function handleSelectSlots(slot) {
    dispatch(setOwnerSlots(slot));
  }

  useEffect(() => {
    if (!actionData) return;
    setIsLoading((prev) => !prev);
  }, [actionData]);
  return (
    <div className="w-full flex flex-col items-start gap-1" name={slots}>
      <p className="font-bold tracking-wider text-[.7rem] text-gray-800/80 uppercase ">
        {title}
      </p>
      <div className="flex flex-wrap w-full items-center justify-start gap-3">
        <SelectSlot
          time="12:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="13:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="14:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="17:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="17:30"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="18:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="18:30"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="19:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="19:30"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="20:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="20:30"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="21:00"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
        <SelectSlot
          time="21:30"
          slots={ownerSlots}
          onClick={handleSelectSlots}
        />
      </div>
      <div className="w-full mt-2">
        <Button
          style={'bg-black text-white h-10'}
          title={'register restaurant'}
          // onHandleOrder={onSubmit}
          type="submit"
          disable={isLoading}
        />
      </div>
    </div>
  );
}

function SelectSlot({ time, isActive = false, slots, onClick }) {
  return (
    <div
      className={`flex w-13 h-7 p-2 flex-col items-center justify-center shadow rounded-sm border border-black/20 cursor-pointer ${slots.includes(time) ? 'bg-black/90' : ''}`}
      onClick={() => onClick(time)}
    >
      <p
        className={`${slots.includes(time) ? 'text-white/90' : 'text-black/80'} text-[.7rem] font-semibold tracking-wide `}
      >
        {time}
      </p>
    </div>
  );
}

function SelectRange({ title }) {
  const priceRef = useRef(null);
  const [price, setPrice] = useState('moderate');

  function handleChangePrice(e) {
    setPrice(e.target.value);
  }
  return (
    <div className="w-full flex flex-col items-start gap-1">
      <p className="font-bold tracking-wider text-[.7rem] text-gray-800/80 uppercase ">
        {title}
      </p>
      <p
        className="w-full border-[.1rem] border-black/10 shadow bg-gray-800/10 px-4 py-[.4rem] rounded-sm outline-0 text-[.8rem] text-semibold text-gray-800 tracking-wide font-semibold h-8 relative cursor-pointer"
        onClick={() => priceRef.current?.showPicker()}
      >
        <FontAwesomeIcon
          icon={faChevronDown}
          className="absolute top-1/2 right-2 -translate-y-1/2 font-semibold text-gray-800/80 text-[.9rem] cursor-pointer"
        />
        {`$$ (${price}) `}
      </p>
      <select
        name="price"
        id=""
        className="absolute appearance-none pointer-events-none opacity-0"
        ref={priceRef}
        value={price}
        onChange={handleChangePrice}
      >
        <option value="low">low</option>
        <option value="moderate">moderate</option>
        <option value="high">high</option>
        <option value="expensive">expensive</option>
      </select>
    </div>
  );
}

function TextInput({ title, ...props }) {
  return (
    <div className="w-full flex flex-col items-start gap-1">
      <p className="font-bold tracking-wider text-[.7rem] text-gray-800/80 uppercase ">
        {title}
      </p>
      <input
        type="text"
        className="w-full border-[.1rem] border-black/10 shadow bg-gray-800/10 px-4 py-[.4rem] rounded-sm outline-0 text-[.8rem] text-semibold text-black tracking-wide font-normal"
        {...props}
      />
    </div>
  );
}

function RestaurantCoverImage({ title }) {
  const imageRef = useRef(null);
  const [image, setImage] = useState('');
  return (
    <div className="w-full flex flex-col items-start gap-1">
      <p className="font-bold tracking-wider text-[.7rem] text-gray-800/80 uppercase ">
        {title}
      </p>
      <div className="w-full border-[.1rem] border-black/10 shadow bg-gray-800/10 px-4 py-6 rounded-sm outline-0 text-[.8rem] text-semibold text-gray-800 tracking-wide font-semibold flex flex-col .items-center justify-center gap-5">
        <div className="w-40 h-30 rounded-md mx-auto border border-gray-900/20 shadow flex flex-col items-center justify-center ">
          {image ? (
            <img
              src={image}
              alt=""
              className="rounded-md border w-full object-center h-full"
            />
          ) : (
            <FontAwesomeIcon
              icon={faImage}
              className="text-[2rem] text-gray-800/40"
            />
          )}
          {/* <img
            src="/restaurant_1.png"
            alt=""
            className="rounded-md border w-full object-center h-full"
          /> */}
        </div>
        <p className="text-center text-[.6rem] font-semibold text-gray-800/90 w-[80%] mx-auto ">
          Upload a high-resolution banner photo for your restaurant page.
          Support JPG, PNG
        </p>
        <div
          className="w-40 h-10 bg-white flex items-center justify-center gap-2 mx-auto shadow cursor-pointer"
          onClick={() => imageRef.current.click()}
        >
          <FontAwesomeIcon icon={faUpload} />
          <span className="font-bold tracking-tight uppercase text-[.7rem]">
            upload image
          </span>
        </div>

        <input
          type="file"
          // accept="image/*"
          name="image"
          capture="environment"
          ref={imageRef}
          className="absolute pointer-none appearance-none opacity-0 "
          // value={image}
          onChange={(e) => {
            const file = e.target.files[0];

            if (!file) return;
            console.log(file);
            setImage(URL.createObjectURL(file));
          }}
        />
      </div>
    </div>
  );
}

function TextArea({ title, ...props }) {
  return (
    <div className="w-full flex flex-col items-start gap-1">
      <p className="font-bold tracking-wider text-[.7rem] text-gray-800/80 uppercase ">
        {title}
      </p>

      <textarea
        className="w-full border-[.1rem] border-black/10 shadow bg-gray-800/10 px-4 py-[.4rem] rounded-sm outline-0 text-[.8rem] text-semibold text-gray-800 tracking-wide font-semibold min-h-25"
        {...props}
      />
    </div>
  );
}

function SetupRestaurant({ onSubmit, isSubmit, isLoading }) {
  return (
    <Form
      method="post"
      className="w-full bg-white py-6 rounded-md shadow px-10 flex flex-col items-center justify-center gap-10 "
      onSubmit={onSubmit}
    >
      <div className="flex flex-col w-full gap-2 items-center justify-center ">
        <div className="w-20 h-20 rounded-full mx-auto bg-amber-200/50 flex flex-col items-center justify-center shadow">
          <FontAwesomeIcon
            icon={faCutlery}
            className="text-[2rem] text-orange-950"
          />
        </div>
        <h3 className="font-semibold text-[1.2rem] capitalize text-black/90 tracking-tight">
          setup restaurant profile
        </h3>
        <p className="text-small text-gray-800/80 text-center text-[.7rem] w-[80%] mx-auto font-semibold">
          Please create your restaurant details. Once submitted, it will be
          pending approval from the Admin
        </p>
      </div>

      <div className="flex flex-col gap-5 w-full">
        <TextInput
          placeholder="e.g L'Artiste"
          name="restaurantName"
          title="restaurant name"
        />
        <TextInput
          placeholder="e.g French, Omakase"
          name="cusineType"
          title="cusine type"
        />
        <TextArea
          placeholder="Describe the gastronomical experience, atmosphere, and  dining philosopgy..."
          name="description"
          title="description"
        />
        <RestaurantCoverImage title="restaurant cover image" />
        <SelectRange title="price range" />
        <TextInput
          placeholder="e.g Manhattan, NY"
          title="location (city)"
          name="location"
        />
        <TextInput
          title="total capacity (seats)"
          name="capacity"
          defaultValue={20}
        />
        <TextInput
          title="address"
          name="address"
          placeholder="123 Gastronomy Lane, New York"
        />
        <TextInput
          title="executive chef"
          name="chef"
          placeholder="Chef Jean-Luc"
        />
        <TextInput
          title="tags(comma sepreated)"
          name="tags"
          placeholder="Romantic , Rooftop, Michelin Star"
        />
        <AvailableSlots
          title={'available slots'}
          isSubmit={isSubmit}
          isLoading={isLoading}
        />
      </div>
    </Form>
  );
}

export async function action({ request, params }) {
  console.log('started', 'action hit');
  try {
    const response = await request.formData();
    const data = Object.fromEntries(response.entries());
    console.log('data from portal', data, 'parsed', {
      ...data,
      slots: JSON.parse(data.slots),
    });

    const restaurant = {
      ...data,
      slots: JSON.parse(data.slots),
    };

    const { data: apiData } = await api.post('/dinner', response, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    console.log('data from fetch', apiData?.data);
    return apiData;
  } catch (error) {
    console.log(error?.response?.data?.message);
    throw new Response(
      JSON.stringify({ message: error?.message || 'Something went wrong' }),
      { status: error?.status },
    );
  }
}

export default OwnersPortal;
