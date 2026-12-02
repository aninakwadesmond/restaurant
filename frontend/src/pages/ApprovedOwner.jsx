import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { PortalHeader } from '../components/restaurant/PortalHeader';
import { faCalendar, faMap, faUser } from '@fortawesome/free-regular-svg-icons';
import { faMapLocation } from '@fortawesome/free-solid-svg-icons';
import BookingSwiper from '../components/swiper/BookingSwiper';
import { SwiperSlide } from 'swiper/react';
import { width } from '@fortawesome/free-solid-svg-icons/faLocationDot';

function ApprovedOwner() {
  return (
    <div className="w-full mt-25 px-6">
      <PortalHeader />
      <ActiveReservation />
    </div>
  );
}

function ActiveReservation() {
  return (
    <div className="w-full flex flex-col gap-1 items-start">
      <h3 className="font-semibold text-gray-800 tracking-wide capitalize">
        active reservation
      </h3>

      <div className="max-h-70  w-full overflow-hidden">
        <BookingSwiper
          className="max-h-70"
          slidePerview={5}
          // style={{ height: '100%', width: '100%' }}
        >
          <SwiperSlide
            className="h-100 max-h-100 overflow-hidden"
            style={{ height: '130px', width: '100%' }}
          >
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
      </div>
    </div>
  );
}

function Booking({ name, bookingCode, guest, time, date }) {
  return (
    <div className="w-full my-1 bg-white shadow gap-2 rounded-md border border-black/10 max-h-100">
      <div className="bg-white shadow rounded md px-6 py-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold text-gray-800 tracking-wide">
                {name}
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
            <p className="text-sm uppercase tracking-tight text-white font-semibold bg-green-600 px-4 py-1 rounded-sm shadow text-[.5rem] cursor-pointer">
              complete
            </p>
            <p className="text-sm uppercase tracking-tight text-white font-semibold bg-red-600 px-4 py-1 rounded-sm shadow text-[.5rem] cursor-pointer">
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
