import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form"
import { IoWarning } from "react-icons/io5"
// import BlackoutLoader from "../Loaders/BlackoutLoader"

import "../styles.css"
import Wrapper from "../../Wrappers/Wrapper";
import { Backdrop, CircularProgress } from "@mui/material";

export default function Login2() {

  const [user, setUser] = useState({ fristname: "", lastname: "", email: "", password: "" });
  let navigate = useNavigate();
  const [open, setOpen] = useState(false);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
    },
    mode: "onChange"
  });

  const LoaderClose = () => {
    setOpen(false);
  };
  const LoaderOpen = () => {
    setOpen(true);
  };

  const submitForm = async (e) => {
    // e.preventDefault();
    LoaderOpen();
    const sandData = {
      firstname: user.fristname,
      lastname: user.lastname,
      email: user.email,
      // password: CryptoJS.AES.encrypt(
      //   user.password,
      //   "ACCREDIAN@login$2022@$newweb$@"
      // ).toString(),
    };
    await axios
      .post(
        `${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/signup/`,
        sandData,

      )
      .then((result) => {
        if (result.data.status == "200") {
          toast.success("your account has been registered successfully ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          setUser({ fristname: "", lastname: "", email: "", password: "" });

          // Update the component's state or perform any desired action

          LoaderClose();
          const timeoutId = setTimeout(() => {
            // Perform the action you want after the delay
            navigate(`/Login`);
          }, 3000); // Delay in milliseconds (e.g., 2000 ms = 2 seconds)

          // Clear the timeout when the component unmounts to avoid memory leaks
          return () => {
            clearTimeout(timeoutId);
          };

        } else if (result.data.status == "300") {
          toast.warn("This email id already registered ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          setUser({ fristname: "", lastname: "", email: "", password: "" });
        } else {
          toast.error("check once again email and password", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          setUser({ fristname: "", lastname: "", email: "", password: "" });
        }
        LoaderClose();
        setUser({ fristname: "", lastname: "", email: "", password: "" });
      });
  };

  return (
    <>
      <ToastContainer />
      <div className="flex max-w-4xl w-full min-h-[32rem] bg-white drop-shadow rounded-xl overflow-hidden">
        <div className="w-full">
          <h1 className="text-2xl font-bold">Sign Up</h1>
          <h3 className="text-sm font-normal mt-2">New on Accredian? Start Learning</h3>
        </div>
        <form className="w-full mt-6" onSubmit={handleSubmit(submitForm)}>
          {/* first name */}
          <div className="relative">
            <h1 className="text-base font-medium">First Name</h1>
            <input className={`w-full px-4 py-3 font-normal bg-white border-2 rounded-full outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-4 mt-2
        ${errors["firstname"] ? "border-rose-500" : "border-neutral-300"} 
        ${errors["firstname"] ? "focus:border-rose-500" : "focus:border-blue-500"}`}
              {...register("firstname", {
                required: {
                  value: true,
                  message: "First Name is required",
                },
              })}
              id="firstname"
              type="firstname"
              placeholder="Enter your First Name"
            />
            {errors.firstname?.message && (
              <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1">
                <span className="mt-[-1px]">
                  <IoWarning />
                </span>
                <p>{errors.firstname?.message}</p>
              </div>
            )}
          </div>
          {/* last name */}
          <div className="relative mt-2">
            <h1 className="text-base font-medium">Last Name</h1>
            <input className={`w-full px-4 py-3 font-normal bg-white border-2 rounded-full outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-4 mt-2
        ${errors["lastname"] ? "border-rose-500" : "border-neutral-300"} 
        ${errors["lastname"] ? "focus:border-rose-500" : "focus:border-blue-500"}`}
              {...register("lastname", {
                required: {
                  value: true,
                  message: "Last Name is required",
                },
              })}
              id="lastname"
              type="lastname"
              placeholder="Enter your Last Name"
            />
            {errors.lastname?.message && (
              <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1">
                <span className="mt-[-1px]">
                  <IoWarning />
                </span>
                <p>{errors.lastname?.message}</p>
              </div>
            )}
          </div>
          {/* email */}
          <div className="relative mt-2">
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
          {/* help text */}
          <div className="w-full flex justify-end items-center mt-4">
            <Link to="/help" className="text-universal font-medium hover:underline text-sm">Ask Help?</Link>
          </div>
          {/* submit button */}
          <div className="w-full mt-6">
            <button className="px-4 py-3 bg-universal hover:bg-darkBlue text-white font-semibold text-base drop-shadow-md rounded-full w-full" type="submit">
              Submit
            </button>
          </div>
          <div className="w-full flex justify-center gap-2 items-center mt-6">
            <h1>Already on Accredian?</h1>
            <Link to="/login/new" className="text-universal font-medium hover:underline text-sm">Login Here</Link>
          </div>
        </form>
      </div>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={open}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
}
