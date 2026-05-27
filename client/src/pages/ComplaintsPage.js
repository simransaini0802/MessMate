import React,{
  useState
} from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import "../styles/Complaint.css";

const ComplaintsPage = () => {

  const [formData,setFormData] =
  useState({

    subject:"",
    message:""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });
  };



  const submitComplaint =
  async (e) => {

    e.preventDefault();

    try {

      const user =
      JSON.parse(
        localStorage.getItem("userInfo")
      );

      await api.post(
        "/complaints",
        {

          ...formData,

          user:user._id

        }
      );

      alert("Complaint Submitted");

      setFormData({

        subject:"",
        message:""

      });

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="complaint-layout">

      <Sidebar />

      <div className="complaint-content">

        <Navbar />

        <h1>
          Submit Complaint
        </h1>

        <form
          className="complaint-form"
          onSubmit={submitComplaint}
        >

          <input
            type="text"
            name="subject"
            placeholder="Complaint Subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Write complaint..."
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">
            Submit Complaint
          </button>

        </form>

      </div>

    </div>
  );
};

export default ComplaintsPage;