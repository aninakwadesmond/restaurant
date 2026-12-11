import { Swiper } from 'swiper/react';
import { FreeMode, Mousewheel, Navigation, Pagination } from 'swiper/modules';

function BookingSwiper({ children, slidePerview = 2 }) {
  return (
    <div className=" w-full h-150 overflow-hidden">
      {/* w-full h-150 overflow-hidden shadow-md  */}
      <Swiper
        direction="vertical"
        spacebetween={10}
        slidesPerView={slidePerview}
        freeMode={{ enabled: true, sticky: false }}
        grabCursor={true}
        simulateTouch={true}
        allowTouchMove={true}
        breakpoints={{
          480: { slidesPerview: 2 },
          768: { slidesPerview: 3 },
          1024: { slidePerview: 4 },
        }}
        modules={[Navigation, Pagination, FreeMode, Mousewheel]}
        mousewheel={{ forceToAxis: true, sensitivity: 1 }}
        // navigation
        pagination={{ clickable: true }}
        className="w-full mx-auto h-full  "
      >
        {children}
      </Swiper>
    </div>
  );
}

export default BookingSwiper;
