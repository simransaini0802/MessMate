import React, {
  useEffect,
  useState
} from "react";

import "../styles/Navbar.css";

const Navbar = () => {

  const userEmail =
  localStorage.getItem(
    "loggedInEmail"
  );



  const [profile,setProfile] =
  useState({

    name:"Student",

    image:
    "https://i.pravatar.cc/40"

  });



  useEffect(()=>{

    const savedProfile =
    localStorage.getItem(
      `profile_${userEmail}`
    );

    if(savedProfile){

      setProfile(
        JSON.parse(savedProfile)
      );
    }

  },[userEmail]);



  return (

    <div className="navbar">

      <div>

        <h2>
          Welcome,
          {" "}
          {profile.name || "Student"}
          👋
        </h2>

        <p>
          Smart Hostel Mess System
        </p>

      </div>



      <div className="navbar-profile">

        <img
          src={profile.image}
          alt="profile"
        />

      </div>

    </div>
  );
};

export default Navbar;