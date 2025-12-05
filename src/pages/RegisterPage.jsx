import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RegisterPage = () => {
  const { registerUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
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
    registerUser(formData); // <--- save in localStorage
  }

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <label>First Name*</label>
        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
        <br />

        <label>Last Name*</label>
        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
        <br />

        <label>Email*</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        <br />

        <label>Password*</label>
        <input type="password" name="pwd" value={formData.pwd} onChange={handleChange} />
        <br />

        <button type="submit">Register now</button>
      </form>
    </div>
  );
};

export default RegisterPage;
