import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
     const navigate = useNavigate();

    const [formData, setFormData] = useState({
    email: "",
    pwd: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Login Submitted:", formData);

    navigate('/buyNow')
  }

  return (

    <div>
      <form onSubmit={handleSubmit}>

        <label htmlFor="email">Email Address*</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />

        <label htmlFor="pwd">Password*</label>
        <input
          type="password"
          id="pwd"
          name="pwd"
          value={formData.pwd}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>

  );
};


  


export default LoginPage
