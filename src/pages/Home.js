
import React, { useState } from 'react'
import bmw1 from '../assets/500_542.jpg';
import bmw2 from '../assets/500x 542_0.png';
import bmw3 from '../assets/500x542 (1).jpg';
import bmw4 from '../assets/500x542-1.jpg';
import secondlast from '../assets/secondlast.png'
import { useNavigate } from 'react-router-dom';
import BmwLogo from '../assets/BmwLogo.svg';
import Header from '../components/Header';
import Navbar from '../components/Navbar';




const Home = () => {

  const navigate = useNavigate();

  function handleKnowMoreClick() {
    navigate('/know')
  }

  const carData = [{ title: "BMW 2 SERIES", img: bmw1 },
  { title: "BMW 3 SERIES", img: bmw2 },
  { title: "BMW 5 SERIES", img: bmw3 },
  { title: "BMW 6 SERIES", img: bmw4 },

  ];

  const bodyTypeData = [{ title: "COUPE", img: bmw3 },
  { title: "SEDAN", img: bmw4 },
  { title: "SPORTS ACTIVITY VEHICLE", img: bmw3 },]
  const [activeTab, setActiveTab] = useState("series");
  const dataToShow = activeTab === "series" ? carData : bodyTypeData;
  return (
    <div>
     {/* <Header />
     <Navbar />  */}
      <div className='bg-section'>
        <h1 className='wel'>Welcome</h1>
        <img src={BmwLogo} alt="logo" className='bmw-logo' />
      </div>

      <div className='model-section'>
        <h1>Next section</h1>

        <h2>OUR MODEL</h2>

        <div className='btn-class'>

          <button id='series'
            className={activeTab === "series" ? "active" : ""}
            onClick={() => setActiveTab("series")}
          >Series</button>

          <button id='body'
            className={activeTab === "body" ? "active" : ""}
            onClick={() => setActiveTab("body")}
          >Body Types</button>
        </div>



        <div className='container'>
          {dataToShow.map((item, index) => {
            return (<div key={index} className='car-card'>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
            </div>);



          })}



        </div>


        <div>
          <img src={secondlast} alt="" />

          <h1>BMW EXCELLENCE CLUB</h1>
          <h2>EXPERIENCE EXCELLENCE</h2>

          <p>The BMW Excellence Club marks a new era of luxury. A members only platform that curates tailored experiences from the world of luxury, travel, lifestyle and sports. Every experience is hand-picked to celebrate the pioneers of our culture and fulfil a desire for the extraordinary</p>

          <button onClick={handleKnowMoreClick}>
            KNOW MORE
          </button>

        </div>
      </div>

    </div>
  )
}

export default Home;
