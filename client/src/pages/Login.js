import React, {
  useState,
  useContext,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import api from "../services/api";

import { AuthContext } from "../context/AuthContext";

import "../styles/Auth.css";

const Login = () => {

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({

    email: "",
    password: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    console.log(formData);

    try {

      const res = await api.post(
        "/auth/login",
        formData
      );

      console.log(res.data);

      // SAVE USER + TOKEN

      login(
        res.data,
        res.data.token
      );

      localStorage.setItem(
  "loggedInEmail",
  formData.email
);

      // REDIRECT

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h1>
          MessMate Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Login
        </button>

        <p>

          Don't have account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Login;