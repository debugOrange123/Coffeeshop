import './App.css';
import React from 'react';
// import Login from './components/Login';
// import Profile from './components/Profile';
import Navbar from './components/Navbar';
import background from './assets/background.jpg'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import KnowMore from './pages/KnowMore';
import NewCars from './pages/NewCars';
import PreOwnedCars from './pages/PreOwnedCars';
import Services from './pages/Services';
import Finance from './pages/Finance';
import Contact from './pages/Contact';
import Explore from './pages/Explore';
import BuyNow from './pages/BuyNow';
import LoginPage from './pages/LoginPage';
import Header from './components/Header'
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from "./context/AuthContext";


function App() {


  return (
    <>
      
        

        <AuthProvider>

        <Header />
        <Navbar />

          <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/newCars' element={<NewCars />}></Route>
        <Route path='/preOwnedCars' element={<PreOwnedCars />}></Route>
        <Route path='/explore' element={<Explore />}></Route>
        <Route path='/contactUs' element={<Contact />}></Route>
        <Route path='/finance' element={<Finance />}></Route>
        <Route path='/services' element={<Services />}></Route>
        <Route path='/buyNow' element={<BuyNow />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>

        
        <Route path='/register' element={<RegisterPage />}></Route>
        <Route path='/know' element={<KnowMore />}></Route>
      </Routes>


        </AuthProvider>
      
      




    </>


  );
}

export default App;
