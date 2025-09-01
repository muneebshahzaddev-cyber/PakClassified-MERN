import { useState } from 'react'

import './App.css'

import Home from './Componets/Home';
import { Route, Routes } from 'react-router-dom';
import About from './Componets/About.JSx'
import Contact from './Componets/Contact'
import FinalNavbar from './Componets/FinalNavbar';
import Footer from './Componets/Footer';
import LuxuryCar from './Componets/LuxuryCar';
import SubCategoryList from './Componets/SubCategoryList ';
import Chatbot from './Componets/Chatbot'
import CarDetail from './Componets/CarDetail';
import { adertismentContext } from './context/context';
import ViewProfile from './Componets/ViewProfile';
import Otp from './Componets/Otp';
import CategoryDetails from './Componets/CategoryDetails';
import { latestContext } from './context/LatestContext';

import LatestCarDetail from './Componets/LatestCarDetail';
import { profileContext } from './context/ProfileContext';
import LatestProfileAd from './Componets/LatestProfileAd';
import SearchCarDetail from './Componets/SearchCarDetail';
import { SearchContext } from './context/SearchContext';
function App() {
  const [selectedAd, setSelectedAd] = useState(null)
  const [latestpost, setLatestpost] = useState(null)
  const [profilead, setProfilead] = useState(null)
  const [searchAd, setSearchAd] = useState(null);
  return (
    <>

      <adertismentContext.Provider value={{ selectedAd, setSelectedAd }}>
        <latestContext.Provider value={{ latestpost, setLatestpost }}>
          <profileContext.Provider value={{ profilead, setProfilead }}>
            <SearchContext.Provider value={{ searchAd, setSearchAd }}>

              <div className="main-layout">
                <FinalNavbar />

                <div className="content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/carhighlight" element={<LuxuryCar />} />
                    {/* <Route path="/chatbot" element={<Chatbot />} /> */}
                    <Route path="/contact" element={<Contact />} />
                    <Route path='/car-detail' element={<CarDetail />} />
                    <Route path='/profile' element={<ViewProfile />} />

                    <Route path="/category/:id" element={<CategoryDetails />} />
                    <Route path='/latestPost' element={<LatestCarDetail />} />

                    {/* <Route path="/otpPage" element={<Otp />} /> */}
                    <Route path='/profileAdvertisment' element={<LatestProfileAd />} />
                    <Route path='/searchDetail' element={<SearchCarDetail />} />
                  </Routes>
                </div>

                <Footer />
              </div>
            </SearchContext.Provider>
          </profileContext.Provider>
        </latestContext.Provider>
      </adertismentContext.Provider>
    </>

  );
}

export default App
