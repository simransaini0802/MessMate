import React,{
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Profile.css";

const Profile = () => {

  const userEmail =
  localStorage.getItem(
    "loggedInEmail"
  );



  const [editMode,setEditMode] =
  useState(false);



  const [profile,setProfile] =
  useState({

    name:"",

    email:userEmail || "",

    hostel:"",

    room:"",

    image:
    "https://i.pravatar.cc/150"

  });



  // LOAD SAVED PROFILE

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



  // HANDLE INPUT

  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]:
      e.target.value

    });
  };



  // HANDLE IMAGE

  const handleImage = (e) => {

    const file =
    e.target.files[0];

    if(file){

      const reader =
      new FileReader();

      reader.onloadend = () => {

        setProfile({

          ...profile,

          image:reader.result

        });
      };

      reader.readAsDataURL(file);
    }
  };



  // SAVE PROFILE

  const saveProfile = () => {

    localStorage.setItem(

      `profile_${userEmail}`,

      JSON.stringify(profile)

    );

    alert(
      "Profile Saved Successfully"
    );

    setEditMode(false);
  };



  return (

    <div className="profile-layout">

      <Sidebar />

      <div className="profile-content">

        <Navbar />



        <div className="profile-card">

          {/* IMAGE */}

          <div className="profile-image-section">

            <img
              src={profile.image}
              alt="profile"
            />

            {
              editMode && (

                <input
                  type="file"
                  onChange={handleImage}
                />

              )
            }

          </div>



          {/* DETAILS */}

          <div className="profile-details">

            <h1>
              Student Profile
            </h1>



            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={profile.name}
              onChange={handleChange}
              disabled={!editMode}
            />

            <input
              type="email"
              name="email"
              value={profile.email}
              disabled
            />

            <input
              type="text"
              name="hostel"
              placeholder="Hostel Name"
              value={profile.hostel}
              onChange={handleChange}
              disabled={!editMode}
            />

            <input
              type="text"
              name="room"
              placeholder="Room Number"
              value={profile.room}
              onChange={handleChange}
              disabled={!editMode}
            />



            {
              editMode ? (

                <button
                  onClick={saveProfile}
                >

                  Save Changes

                </button>

              ) : (

                <button
                  onClick={()=>
                    setEditMode(true)
                  }
                >

                  Edit Profile

                </button>

              )
            }

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;