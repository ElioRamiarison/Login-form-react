import React, { useState } from "react";
import "./Login.css";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";

export const Login = () => {
  const [action, setAction] = useState("Sing Up");

  return (
    <div className="container">
      <div className="login">
        <div className="title">{action}</div>
        <form action="">
          <div className="inputs">
            {action === "Login" ? (
              <div></div>
            ) : (
              <div className="input bg-black-500">
                <FaUser />
                <input type="text" placeholder="name" />
              </div>
            )}

            <div className="input">
              <MdEmail />
              <input type="email" placeholder="email" />
            </div>
            <div className="input">
              <RiLockPasswordFill />
              <input type="password" placeholder="password" />
            </div>
          </div>
        </form>

        {action === "Sing Up" ? (
          <div></div>
        ) : (
          <div className="forgot-Password">
            Lost Password <span>Click here!</span>
          </div>
        )}

        <div className="submit-container">
          <div
            className={action === "Login" ? "submut gray" : "submut"}
            onClick={() => {
              setAction("Sing Up");
            }}
          >
            Sing-Up
          </div>

          <div
            className={action === "Sing Up" ? "submut gray" : "submut"}
            onClick={() => {
              setAction("Login");
            }}
          >
            Login
          </div>
        </div>
      </div>
    </div>
  );
};
