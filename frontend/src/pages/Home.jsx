import { useEffect, useState } from 'react';
import About from '../components/homeComponent/About';
import Footer from '../components/homeComponent/Footer';
import Hero from '../components/homeComponent/Hero';

import Selections from '../components/homeComponent/Selections';
import Subscirbe from '../components/homeComponent/Subscirbe';
import Trending from '../components/homeComponent/Trending';
import { useDispatch } from 'react-redux';
import { setDropdown } from '../stores/HomeSlice';
import api from '../../axios/api';
import { useLoaderData } from 'react-router-dom';

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

function Home() {
  // const dispatch = useDispatch();
  // useEffect(() => {
  //   dispatch(setDropdown('false'));
  // }, []);

  const data = useLoaderData();
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!data) return;
    console.log('data from useEfffect', data?.data);
    setImages(data?.data);
  }, [data]);

  return (
    <div className="w-full flex flex-col items-start gap-y-32 no-scrollbar smooth-scroll min-w-0">
      <div className="w-full h-screen py-4 px-6 relative flex flex-col items-center justify-center min-w-0">
        <HeroImage images={images} />

        <Hero />
      </div>
      {/* {images.length > 0 &&
        images.map((el) => (
          <div>
            <img
              src={`${SERVER_URL}/${el.image}`}
              alt="bgImage"
              className="w-screen min-h-screen object-cover"
            />
            <p>{el.heading}</p>
          </div>
        ))} */}
      <Selections />
      <Trending images={images} />
      <About />
      <Subscirbe />
      <Footer />
    </div>
  );
}

function HeroImage({ images }) {
  console.log('images to heroImage', images);
  return (
    <div className="flex w-screen min-h-screen -z-10 absolute top-0 bottom-0 left-0 right-0">
      <div className="absolute top-0 bottom-0 left-0 right-0 bg-black/60"></div>
      <img
        src="hero_bg_img.png"
        alt="bgImage"
        className="w-screen min-h-screen object-cover"
      />
    </div>
  );
}

export async function loader() {
  try {
    const { data } = await api.get('/dinner');

    console.log('dinnner data', data);
    return data;
  } catch (error) {
    throw new Response(
      JSON.stringify(
        { message: error?.response.data.message },
        { status: 500 },
      ),
    );
  }
}
export default Home;
