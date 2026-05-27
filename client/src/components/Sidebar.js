import React from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  FaHome,
  FaUtensils,
  FaClipboardList,
  FaUser,
  FaChartPie,
  FaMoneyBill,
  FaCommentDots,
  FaQrcode,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

import "../styles/Sidebar.css";

const Sidebar = () => {

  const location = useLocation();

  const menuItems = [

    {
      name:"Dashboard",
      icon:<FaHome />,
      path:"/dashboard"
    },

    {
      name:"Weekly Menu",
      icon:<FaUtensils />,
      path:"/menu"
    },

    {
      name:"My Bookings",
      icon:<FaClipboardList />,
      path:"/bookings"
    },

    {
      name:"Attendance",
      icon:<FaQrcode />,
      path:"/attendance"
    },

    {
      name:"Analytics",
      icon:<FaChartPie />,
      path:"/analytics"
    },

    {
      name:"Subscription",
      icon:<FaMoneyBill />,
      path:"/subscription"
    },

    {
      name:"Complaints",
      icon:<FaCommentDots />,
      path:"/complaints"
    },

    {
      name:"Profile",
      icon:<FaUser />,
      path:"/profile"
    },

    {
      name:"Admin Panel",
      icon:<FaUserShield />,
      path:"/admin"
    }

  ];



  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "/";
  };



  return (

    <div className="sidebar">

      <div>

        <div className="logo">

          <h1>
            MessMate
          </h1>

        </div>

        <ul>

          {
            menuItems.map((item,index)=>(

              <Link
                to={item.path}
                key={index}
                className={
                  location.pathname === item.path
                  ? "active-link"
                  : ""
                }
              >

                <li>

                  {item.icon}

                  <span>
                    {item.name}
                  </span>

                </li>

              </Link>

            ))
          }

        </ul>

      </div>



      <button
        className="logout-btn"
        onClick={logout}
      >

        <FaSignOutAlt />

        Logout

      </button>

    </div>
  );
};

export default Sidebar;