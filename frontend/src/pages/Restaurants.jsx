import {
  faChevronDown,
  faFilter,
  faSearch,
} from '@fortawesome/free-solid-svg-icons';
import { faHamburger } from '@fortawesome/free-solid-svg-icons/faHamburger';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons/faLocationDot';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useRef } from 'react';
import DiningItem from '../components/homeComponent/DiningItem';
import Footer from '../components/homeComponent/Footer';
import { useDispatch, useSelector } from 'react-redux';
import Signin from '../components/logins/Signin';
import { setDropdown, setSearch } from '../stores/HomeSlice';
import api from '../../axios/api';
import { useState } from 'react';
import { useDebounse } from '../components/useHooks/useDebounce';
import NoOrders from '../components/Books/NoOrders';

// className="w-full flex flex-col gap-y-20 bg-amber-800  min-w-0 px-0 "
function Restaurants() {
  const { dropdown } = useSelector((state) => state.home);
  const { showModal } = useSelector((state) => state.home);

  const [dinner, setDinner] = useState(null);

  // const dispatch = useDispatch();
  // useEffect(() => {
  //   dispatch(setDropdown('false'));
  // }, []);

  const { search } = useSelector((state) => state.home);
  const dispatch = useDispatch();

  function handleSearchValue(value) {
    dispatch(setSearch(value));
  }

  // const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dine, setDine] = useState(400);

  function handleSetDine(delay) {
    setDine(delay);
  }

  function handleSetProducts(products) {
    console.log('products set', products);
    setProducts(products);
    setDinner(products);
  }

  const debounceValue = useDebounse(search, dine);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDinnerQuery() {
      try {
        const query = debounceValue.trim();

        if (!query) return;

        const { data } = await api.get('/dinner', {
          params: { search: query },
          signal: controller.signal,
        });

        setProducts(data?.data);
        setDinner(data?.data);
      } catch (error) {
        if (error.code !== 'ERR_CANCELLED') {
          setError('Unable to fetch data');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }

        setDine(400);
      }
    }

    fetchDinnerQuery();

    return () => controller.abort();
  }, [debounceValue]);

  useEffect(() => {
    async function loadSearchData() {
      if (search !== '') return;
      const limit = 10;
      try {
        const { data } = await api.get(`/dinner?limit=${limit}`);
        setDinner(data?.data);
        setProducts(data?.data);
      } catch (error) {
        throw new Response(
          JSON.stringify({
            message: error?.response?.data?.message || 'Something went wrong',
          }),
        );
      }
    }

    loadSearchData();
  }, [search]);

  function handleSetSearch(value) {
    // setSearch(value);
    handleSearchValue(value);
  }

  function resetSearch() {
    handleSearchValue('');
  }
  return (
    <>
      <div
        className={`w-full flex flex-col items-start gap-y-12 no-scrollbar smooth-scroll relative ${showModal ? 'blur-xs' : ''}`}
      >
        {!dropdown && (
          <div className=" mt-14  flex flex-col gap-y-4 shadow-md pb-5  px-6  fixed w-full z-10   pt-6 bg-white">
            <div className="flex items-center justify-between w-full gap-6 ">
              <SearchBar
                icon={faSearch}
                placeholder="Search cuisine , location, name..."
                setSearch={handleSetSearch}
                search={search}
              />
              <ButtonUpdate
                name="search"
                style="text-amber-50 bg-black"
                onResetDine={handleSetDine}
              />
            </div>
            {/* <div className="flex items-center gap-8 w-full">
              <ButtonUpdate
                name="search"
                style="text-amber-50 bg-black"
                onResetDine={handleSetDine}
              />
            </div> */}
            {/* <div className="flex items-center justify-end w-full ">
              <ButtonUpdate name="Filters" icon={faFilter} />
            </div> */}
          </div>
        )}
        <RestaurantHeader
          products={products}
          onHandleSort={handleSetProducts}
        />

        <div className="grid grid-cols-1 items-start gap-6  px-6 w-full justify-self-center min-w-0 ">
          {dinner &&
            dinner.length > 0 &&
            dinner.map((dinner, index) => (
              <DiningItem key={index} dinner={dinner} />
            ))}

          {dinner && dinner.length === 0 && (
            <NoOrders query={true} onSearch={resetSearch} />
          )}

          {/* <DiningItem
            image="/restaurant_1.png"
            title="french , chinese"
            heading="Maize & Malt"
            location="Bangalore"
          />
          <DiningItem
            image="/restaurant_6.png"
            title="vegetarain"
            heading="FLora Garden"
            location="Manhattan, NY"
          />
          <DiningItem
            image="/restaurant_5.png"
            title="japanese"
            heading="Kuro Omakase"
            location="Manhattan, NY"
          />
          <DiningItem
            image="/restaurant_4.png"
            title="steakhouse"
            heading="Ember Grille"
            location="Manhattan, NY"
          />
          <DiningItem
            image="/restaurant_3.jpg"
            title="french"
            heading="L'Artiste"
            location="Manhattan, NY"
          />
          <DiningItem
            image="/restaurant_2.jpg"
            title="italian"
            heading="Terraza Ciclo"
            location="Manhattan, NY"
          />
          <DiningItem
            image="/restaurant_1.png"
            title="french"
            heading="L'Essence"
            location="Manhattan, NY"
          /> */}
        </div>

        <Footer />
      </div>
      {/* {showModal && <Signin />} */}
    </>
  );
}

function RestaurantHeader({ products, onHandleSort }) {
  const [sortBy, setSortBy] = useState('new');
  const sortRef = useRef();

  // let sortedProduct;
  useEffect(() => {
    if (sortBy === 'asc') {
      onHandleSort([...products].sort((a, b) => a.price - b.price));
      // sortedProduct = [...products].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'des') {
      onHandleSort([...products].sort((a, b) => b.price - a.price));
    } else if (sortBy === 'new') {
      onHandleSort(
        [...products].sort((a, b) => {
          console.log(
            'b',
            b.createdAt,
            Date.now(b.createdAt),
            'a',
            a.createdAt,
            Date.now(a.createdA),
          );
          return Date.now(b.createdAt) - Date.now(a.createdAt);
        }),
      );
    }
  }, [sortBy]);
  return (
    <div className="flex items-center justify-between  px-6 gap-8 pt-50">
      <p className="font-semibold tracking-tight capitalize text-black/70 text-[.7rem]">
        {` ${products.length} Restaurants Available`}
      </p>
      <div className="flex items-center gap-4">
        <p className="font-semibold tracking-tight  text-black/70 uppercase text-[.7rem]">
          sorted by:
        </p>
        <div className="relative  w-50 cursor-pointer">
          <FontAwesomeIcon
            icon={faChevronDown}
            className="absolute right-2  top-1/2 -translate-y-1/2 text-[.8rem] cursor-pointer"
            onClick={() => sortRef.current?.showPicker()}
          />
          <select
            name=""
            id=""
            className="border-[.05rem] border-black/10 px-4 py-1 rounded-md text-sm font-semibold text-black/70 tracking-wider outline-0 w-full appearance-none cursor-pointer "
            ref={sortRef}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="new">Default(Newest)</option>
            <option value="asc">Price:Low to High</option>
            <option value="des">Price:High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
function ButtonUpdate({ name, style = '', icon = '', onResetDine = () => {} }) {
  return (
    <button
      className={`h-10 px-4  border-0 ${style} rounded-sm shadow-md text-[.6rem] w-40 font-semibold tracking-widest flex gap-2 items-center justify-center`}
      onClick={onResetDine(0)}
    >
      {icon && <FontAwesomeIcon icon={icon} className="text-[.8rem]" />}
      {name}
    </button>
  );
}

function SearchBar({ icon, placeholder, setSearch = () => {}, search = '' }) {
  return (
    <div className="w-full h-10 rounded-md overflow-hidden  flex items-center  px-4 gap-x-4 border-[.01rem] border-black/10 bg-amber-100/10">
      <FontAwesomeIcon icon={icon} className="text-black/80" />
      <input
        type="text"
        className="w-full h-full outline-none font-semibold text-[.8rem] text-black/70 tracking-widest"
        placeholder={placeholder}
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
    </div>
  );
}
export default Restaurants;
