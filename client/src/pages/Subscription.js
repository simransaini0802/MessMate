import React,{
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import "../styles/Subscription.css";

const Subscription = () => {

  const [activePlan,setActivePlan] =
  useState("");



  useEffect(()=>{

    const savedPlan =
    localStorage.getItem(
      "subscriptionPlan"
    );

    if(savedPlan){

      setActivePlan(savedPlan);
    }

  },[]);




  const subscribePlan = (plan) => {

    localStorage.setItem(
      "subscriptionPlan",
      plan
    );

    setActivePlan(plan);

    alert(
      `${plan} Subscription Activated!`
    );
  };



  const plans = [

    {
      name:"Monthly Plan",
      price:"₹2500",
      duration:"30 Days"
    },

    {
      name:"Quarterly Plan",
      price:"₹7000",
      duration:"90 Days"
    },

    {
      name:"Yearly Plan",
      price:"₹25000",
      duration:"365 Days"
    }

  ];



  return (

    <div className="subscription-layout">

      <Sidebar />

      <div className="subscription-content">

        <Navbar />



        <h1>
          Subscription Plans 💳
        </h1>



        <div className="plans-grid">

          {
            plans.map((plan,index)=>(

              <div
                className={
                  activePlan === plan.name

                  ? "plan-card active-plan"

                  : "plan-card"
                }
                key={index}
              >

                <h2>
                  {plan.name}
                </h2>

                <h1>
                  {plan.price}
                </h1>

                <p>
                  {plan.duration}
                </p>



                {
                  activePlan === plan.name ? (

                    <button
                      className="active-btn"
                    >

                      Active Plan

                    </button>

                  ) : (

                    <button
                      onClick={()=>
                        subscribePlan(plan.name)
                      }
                    >

                      Subscribe

                    </button>

                  )
                }

              </div>

            ))
          }

        </div>

      </div>

    </div>
  );
};

export default Subscription;
