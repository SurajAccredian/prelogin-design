import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form"
import { IoWarning } from "react-icons/io5"
// import BlackoutLoader from "../Loaders/BlackoutLoader"

import "../styles.css"
import Wrapper from "../../Wrappers/Wrapper";
import { decodeToken, isExpired } from "react-jwt";
import { Backdrop, CircularProgress } from "@mui/material";
import { dashboard_url } from "../../../helpers/url.helper";

export default function Login2() {
  const [open, setOpen] = useState(false);
  const [tokenExp, setTokenexp] = useState("")
  function clearConsole() {
    if (window.console || window.console.firebug) {
      console.clear();
    }
  }
  var CryptoJS = require("crypto-js");
  let navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };
  const options = {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  };

  function setCookie(name, value, hours, domain) {
    let expires = '';
    if (hours) {
      const date = new Date();
      date.setTime(date.getTime() + (hours * 60 * 60 * 1000));
      expires = `; expires=${date.toUTCString()}`;
    }
    const cookieDomain = domain ? `; domain=${domain}` : '';
    document.cookie = `${name}=${value || ''}${expires}${cookieDomain}; path=/`;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange"
  });

  const submitForm = (data) => {
    LoaderOpen();
    const { email, password } = data
    const sendData = {
      email: email,
      password: CryptoJS.AES.encrypt(
        password,
        "ACCREDIAN@login$2022@$newweb$@"
      ).toString(),
    };
    axios
      .post(`${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/login/prelogin`, JSON.stringify(sendData), options, {
        withCredentials: true,
      })
      .then((result) => {
        // //console.log(result.data.status);
        // if (result.data.count == "2"  || result.data.count == "3") {
        //   window.localStorage.setItem("user_id", result.data.user_id);
        //   window.localStorage.setItem("count", result.data.count);
        //   window.localStorage.setItem("username", result.data.firstname);
        //   window.localStorage.setItem("lastname", result.data.userlastname);
        //   window.localStorage.setItem("email", result.data.email);
        //   window.localStorage.setItem("mobile", result.data.mobile);
        //   window.localStorage.setItem("dob", result.data.dob);
        //   window.localStorage.setItem("batch_id", result.data.batch_id);
        //   window.localStorage.setItem("term", result.data.term);
        //   navigate(`/Myaccount`);

        // } else if (result.data.count == "1") {
        //   window.localStorage.setItem("user_id", result.data.user_id);
        //   window.localStorage.setItem("enrol_id", result.data.enrol_id);
        //   window.localStorage.setItem("category", result.data.category);
        //   window.localStorage.setItem("count", result.data.count);
        //   window.localStorage.setItem("username", result.data.firstname);
        //   window.localStorage.setItem("lastname", result.data.userlastname);
        //   window.localStorage.setItem("email", result.data.email);
        //   window.localStorage.setItem("mobile", result.data.mobile);
        //   window.localStorage.setItem("user_role", result.data.user_role);
        //   window.localStorage.setItem("program_id", result.data.program_id);
        //   window.localStorage.setItem("dob", result.data.dob);
        //   window.localStorage.setItem("batch_id", result.data.batch_id);
        //   window.localStorage.setItem("term", result.data.term);
        //   navigate(`/Dashboard`);
        // } 
        LoaderClose();
        if (result.data.status == 200) {
          setCookie('token', result.data.token, 12, 'accredian.com');
          const myDecodedToken = decodeToken(result.data.token);
          const isMyTokenExpired = isExpired(result.data.token);
          setTokenexp(isMyTokenExpired)
          localStorage.setItem("name", myDecodedToken.data.firstname)
          localStorage.setItem("token", result.data.token)
          window.location.href = `${dashboard_url}`;
        }
        else if (result.data.status === 401) {
          toast.error("The password entered is incorrect. Please double-check your password or use the 'Lost Your Password' option to reset it.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          LoaderClose();
        }
        else if (result.data.status === 404) {
          toast.error("Please check the email or sign up to create a new account.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          LoaderClose();
        }
      });
  };

  const LoaderOpen = () => {
    setOpen(true);
  };
  const LoaderClose = () => {
    setOpen(false);
  };

  return (
    <Wrapper>
      <ToastContainer />
      <div className="w-full flex justify-center lg:px-12 px-4 py-8 font-circular">
        <div className="w-full max-w-[85rem] flex justify-center">
          <div className="flex max-w-4xl w-full min-h-[32rem] bg-white drop-shadow rounded-xl overflow-hidden">
            <div className="flex-1 md:flex-[0.85] px-12 py-8">
              <div className="w-full">
                <h1 className="text-2xl font-bold">Login</h1>
                <h3 className="text-sm font-normal mt-2">Welcome back to you</h3>
              </div>
              <form className="w-full mt-6" onSubmit={handleSubmit(submitForm)}>
                {/* email */}
                <div className="relative">
                  <h1 className="text-base font-medium">Email</h1>
                  <input className={`w-full px-4 py-3 font-normal bg-white border-2 rounded-full outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-4 mt-2
        ${errors["email"] ? "border-rose-500" : "border-neutral-300"} 
        ${errors["email"] ? "focus:border-rose-500" : "focus:border-blue-500"}`}
                    {...register("email", {
                      required: {
                        value: true,
                        message: "Email is required",
                      },
                      pattern: {
                        value:
                          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                        message: "Please enter a valid email",
                      },
                    })}
                    id="email"
                    type="email"
                    placeholder="Enter your Email"
                  />
                  {errors.email?.message && (
                    <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1">
                      <span className="mt-[-1px]">
                        <IoWarning />
                      </span>
                      <p>{errors.email?.message}</p>
                    </div>
                  )}
                </div>
                {/* password */}
                <div className="relative mt-4">
                  <h1 className="text-base font-medium">Password</h1>
                  <div className="w-full relative mt-2">
                    <input
                      type="password"
                      id="password"
                      {...register("password", {
                        required: {
                          value: true,
                          message: "Password is required",
                        },
                      })}
                      placeholder="Enter your Password"
                      className={`w-full px-4 py-3 font-normal bg-white border-2 rounded-full outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-4
        ${errors["password"] ? "border-rose-500" : "border-neutral-300"} 
        ${errors["password"] ? "focus:border-rose-500" : "focus:border-blue-500"}`}
                    />
                  </div>
                  {errors.password?.message && (
                    <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1">
                      <span className="mt-[-1px]">
                        <IoWarning />
                      </span>
                      <p>{errors.password?.message}</p>
                    </div>
                  )}
                </div>
                {/* forget password */}
                <div className="w-full flex justify-end items-center mt-4">
                  <Link to="/Lost-password" className="text-universal font-medium hover:underline text-sm">Forget Password?</Link>
                </div>
                {/* submit button */}
                <div className="w-full mt-6">
                  <button className="px-4 py-3 bg-universal hover:bg-darkBlue text-white font-semibold text-base drop-shadow-md rounded-full w-full" type="submit">
                    Submit
                  </button>
                </div>
                <div className="w-full flex justify-center gap-2 items-center mt-6">
                  <h1>New on Accredian?</h1>
                  <Link to="/signup/new" className="text-universal font-medium hover:underline text-sm">SignUp Here</Link>
                </div>
              </form>
            </div>
            <div className="flex-1 h-full relative max-h-[33rem] md:block hidden">
              <div className="blur-filter w-full h-full absolute top-0 bottom-0 right-0 left-0" />
              <img className="w-full" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="login_img" />
            </div>
          </div>
        </div>
      </div>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={open}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </Wrapper>
  );
}
