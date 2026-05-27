import React, {
  useEffect,
  useState
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Attendance.css";

const Attendance = () => {

  const [attendance, setAttendance] =
  useState([]);




  // LOAD ATTENDANCE

  useEffect(() => {

    const savedAttendance =
    JSON.parse(
      localStorage.getItem("attendance")
    );



    if(savedAttendance){

      setAttendance(savedAttendance);

    } else {

      const bookings =
      JSON.parse(
        localStorage.getItem("bookings")
      ) || [];



      const attendanceData =
      bookings.map((booking) => ({

        ...booking,

        attendanceStatus:"Absent",

        time:"Not Marked"

      }));



      setAttendance(attendanceData);



      localStorage.setItem(

        "attendance",

        JSON.stringify(attendanceData)

      );
    }

  }, []);




  // MARK PRESENT

  const markPresent = (id) => {

    const currentTime =
    new Date().toLocaleTimeString();



    const updatedAttendance =
    attendance.map((item) => {

      if(item.id === id){

        return {

          ...item,

          attendanceStatus:"Present",

          time:currentTime

        };
      }

      return item;
    });



    setAttendance(updatedAttendance);



    localStorage.setItem(

      "attendance",

      JSON.stringify(updatedAttendance)

    );



    alert("Attendance Marked Present!");
  };




  // MARK ABSENT

  const markAbsent = (id) => {

    const updatedAttendance =
    attendance.map((item) => {

      if(item.id === id){

        return {

          ...item,

          attendanceStatus:"Absent",

          time:"Not Marked"

        };
      }

      return item;
    });



    setAttendance(updatedAttendance);



    localStorage.setItem(

      "attendance",

      JSON.stringify(updatedAttendance)

    );



    alert("Attendance Marked Absent!");
  };




  return (

    <div className="attendance-layout">

      <Sidebar />

      <div className="attendance-content">

        <Navbar />



        <h1>
          Meal Attendance 📋
        </h1>



        {
          attendance.length === 0 ? (

            <div className="empty-box">

              <h2>
                No Meal Bookings Found
              </h2>

              <p>
                Please book meals first.
              </p>

            </div>

          ) : (

            attendance.map((item) => (

              <div
                className="attendance-card"
                key={item.id}
              >

                <div>

                  <h2>
                    {item.day}
                  </h2>

                  <p>

                    <strong>
                      Meal:
                    </strong>

                    {" "}
                    {item.meal}

                  </p>

                  <p>

                    <strong>
                      Lunch:
                    </strong>

                    {" "}
                    {item.lunch}

                  </p>

                  <p>

                    <strong>
                      Dinner:
                    </strong>

                    {" "}
                    {item.dinner}

                  </p>

                  <p>

                    <strong>
                      Time:
                    </strong>

                    {" "}
                    {item.time}

                  </p>

                </div>



                <div className="attendance-right">

                  <span
                    className={
                      item.attendanceStatus === "Present"

                      ? "present"

                      : "absent"
                    }
                  >

                    {item.attendanceStatus}

                  </span>



                  <div className="attendance-buttons">

                    {
                      item.attendanceStatus === "Absent" ? (

                        <button
                          onClick={() =>
                            markPresent(item.id)
                          }
                        >

                          Mark Present

                        </button>

                      ) : (

                        <button
                          className="absent-btn"
                          onClick={() =>
                            markAbsent(item.id)
                          }
                        >

                          Mark Absent

                        </button>

                      )
                    }

                  </div>

                </div>

              </div>

            ))

          )
        }

      </div>

    </div>
  );
};

export default Attendance;