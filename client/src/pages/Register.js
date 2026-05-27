import React,{
  useState,
  useContext
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import api from "../services/api";

import { AuthContext } from "../context/AuthContext";

import "../styles/Auth.css";

const Register = () => {

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [formData,setFormData] = useState({

    name:"",
    email:"",
    hostelName:"",
    roomNumber:"",
    password:""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try{

      const res = await api.post(
        "/auth/register",
        formData
      );

      login(
        res.data.user,
        res.data.token
      );

      navigate("/dashboard");

    }catch(error){

      alert("Registration Failed");
    }
  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h1>
          Create Account
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="text"
          name="hostelName"
          placeholder="Hostel Name"
          onChange={handleChange}
        />

        <input
          type="text"
          name="roomNumber"
          placeholder="Room Number"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>

        <p>

          Already have account?

          <Link to="/">
            Login
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Register;