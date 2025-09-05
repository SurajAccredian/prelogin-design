import { Box, Modal } from "@mui/material";
import Drawer from "@mui/material/Drawer";

import { IoIosClose } from "react-icons/io";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { IoWarning } from "react-icons/io5";
import axios from "axios";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";
import { decodeToken, isExpired } from "react-jwt";
import toast, { Toaster } from "react-hot-toast";
import { ErrorRounded } from "@mui/icons-material";
import {
  masterVerifyEmail,
  masterVerifyOtp,
} from "../../../services/auth.service";
import {
  createApplicationStepTracker,
  getApplicationDetails,
} from "../../../services/program.service";
function MasterForm() {
  const steps = ["Step 1", "Step 2"];
  const [activeStep, setActiveStep] = useState(0);
  const [emailValue, setEmailValue] = useState("");
  const [nameValue, setNameValue] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [tokenExp, setTokenexp] = useState("");
  const [loading, setLoading] = useState(false); // Loading state for the buttons
  const [otpInvalid, setOtpInvalid] = useState(false);
  const [otpInvalidMessage, setOtpInvalidMessage] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [userIp, setUserIp] = useState("");

  const options = {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: { email: "", name: "" },
    mode: "onChange",
  });

  // For resending the otp and stoping the user to hit the api again and again
  useEffect(() => {
    let interval = null;

    if (isResending && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsResending(false);
    }

    return () => clearInterval(interval);
  }, [isResending, timer]);
  const handleResend = async () => {
    setTimer(30);
    setIsResending(true);
    if (emailValue) {
      await emailVerification(emailValue, nameValue);
    }
  };

  useEffect(() => {
    const fetchIp = async () => {
      try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        setUserIp(data.ip);
        console.log(data.ip);
      } catch (error) {
        console.error("Error fetching IP address:", error);
      }
    };
    fetchIp();
  }, []);

  // Setting the cookies so that the user can login from any portal of accredian.com
  function setCookie(name, value, hours, domain) {
    let expires = "";
    if (hours) {
      const date = new Date();
      date.setTime(date.getTime() + hours * 60 * 60 * 1000);
      expires = `; expires=${date.toUTCString()}`;
    }
    const cookieDomain = domain ? `; domain=${domain}` : "";
    document.cookie = `${name}=${value || ""}${expires}${cookieDomain}; path=/`;
  }

  // To update the auth status to OTP
  //   const handleEmailVerification = () => {
  //     dispatch(userActions.openLoginModal("otp"));
  //   };

  // Sending OTP to users email Id
  const emailVerification = async (email, name) => {
    try {
      const emailVerficationPayload = {
        email,
        name,
        ipaddress: userIp,
      };
      const response = await masterVerifyEmail(emailVerficationPayload);
      console.log(response);
      if (response) {
        console.log("Email is verified now");
        setEmailValue(email);
        setNameValue(name);
        // handleEmailVerification();
        toast.success(response.message, {
          position: "top-right",
        });

        return response;
      }
      // } else {
      //   console.log("Here");
      //   toast.error(
      //     "Apologies, we are currently experiencing some server issues. Please try again later.",
      //     { position: "top-right" }
      //   );
      //   console.log("Unexpected status code:", response.status);
      // }
    } catch (error) {
      console.log("Here");
      console.log(error.response.data.feedback);
      // const { status, data } = error.response;
      if (error.response.data.feedback) {
        toast.error(error.response.data.feedback, { position: "top-right" });
      } else {
        toast.error(
          "Apologies, we are currently experiencing some server issues. Please try again later.",
          { position: "top-right" }
        );
      }

      setTimeout(() => {
        // window.location.href = process.env.REACT_APP_BASE_URL;
        // dispatch(userActions.openLoginModal(null));
      }, 1000);
    }
  };

  // Once the otp is verfied the auth_type is checked if the user is a exisitng user then he is logged in or else the signup modal opens and his account is created
  //   const handleOTPVerification = (auth_type) => {
  //     if (auth_type == "existingUser") {
  //       //   dispatch(userActions.openLoginModal(auth_type));
  //       //   handleClose();
  //     } else {
  //       //   dispatch(userActions.openLoginModal(auth_type));
  //       //   setIsNewUser(true);
  //     }
  //     // console.log("Auth Type:", authType);
  //   };

  // All the states are reset while closing the modal
  //   const handleClose = () => {
  //     setActiveStep(0);
  //     setEmailValue("");
  //     setOtp(["", "", "", ""]);
  //     setTimer(0);
  //     setIsResending(false);
  //     setOtpVerified(false);
  //     setOtpInvalid(false);
  //     setOtpInvalidMessage("");
  //     setIsNewUser(false);
  //     reset();
  //     dispatch(userActions.openLoginModal("loginsuccess"));
  //   };

  // Logic of going to the next step of the form (email ---> otp)
  const handleNext = async (data) => {
    console.log(activeStep);
    setLoading(true); // Start loading

    if (activeStep === steps.length - 1) {
      const isOtpComplete = otp.every((digit) => digit.length > 0);

      if (!isOtpComplete) {
        setLoading(false);
        setOtpInvalid(true);
        setOtpInvalidMessage("OTP is required");
        // toast.error("OTP Incomplete");
        return;
      }
      // await handleSubmit(onSubmit, masterVerifyOtp)();
      await onSubmit(data)();
    } else {
      if (data.email) {
        const response = await emailVerification(data.email, data.name);

        if (response) {
          setActiveStep((prev) => prev + 1);
        }
      }
    }
    setLoading(false);
  };

  // Going back to the prev step of the form (if the user has to edit is email or wants to go back)
  const handleBack = () => {
    setOtp(["", "", "", ""]);
    setTimer(0);
    setIsResending(false);
    setOtpInvalid(false);
    setOtpInvalidMessage("");
    setOtpVerified(false);
    setActiveStep((prev) => prev - 1);
  };

  // Keeping the track of the otp the users has entered
  const handleOtpChange = (index, value) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpInvalidMessage("");

    if (value.length === 1 && index < otp.length - 1) {
      setOtpInvalid(false);
      document.getElementById(`otp-${index + 1}`).focus();
    } else if (value.length === 0 && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && otp[index].length === 0 && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  // The otp is verfied of the user
  const onSubmit = async (data) => {
    setLoading(true); // Start loading
    try {
      const email = emailValue;
      const stringOtp = otp.join("");
      const verifyOtpPayload = {
        email,
        otp: stringOtp,
      };
      const response = await masterVerifyOtp(verifyOtpPayload);
      console.log(response);

      if (response) {
        const auth_type = response.auth_type;
        // If existing user then token is set and he is logged in directlly
        if (auth_type === "existingUser") {
          setCookie("token", response.token, 12, "accredian.com");
          const myDecodedToken = decodeToken(response.token);
          const isMyTokenExpired = isExpired(response.token);
          console.log(myDecodedToken);
          setTokenexp(isMyTokenExpired);
          localStorage.setItem("name", myDecodedToken.data.firstname);
          localStorage.setItem("token", response.token);
          setOtpVerified(true);
          toast.success("OTP Verified", { position: "top-right" });
          const userId = myDecodedToken.data.user_id;

          setTimeout(() => {
            window.location.href = process.env.REACT_APP_BASE_URL;
          }, 1000);
          // If the user is logging from the program page then using his cateogry we find out that his steptacker details if his step tracker exists then we redirect him to that portal or else we create it and then redirect him to that portal
          //   if (category) {
          //     const payload = {
          //       id: userId,
          //       category: category,
          //     };
          //     console.log("The cateogry is " + category);
          //     getApplicationDetails(payload)
          //       .then((response) => {
          //         console.log(response);
          //         setTimeout(() => {
          //           window.open(redirectUrl, "_blank");
          //           handleOTPVerification(auth_type);
          //         }, 1000);
          //       })
          //       .catch((error) => {
          //         if (error.response.data.message === "warning") {
          //           console.log(error);
          //           createApplicationStepTracker(payload)
          //             .then((response) => {
          //               // Handle the successful response
          //               console.log(
          //                 "Step tracker created successfully:",
          //                 response.data
          //               );
          //               console.log(response);
          //               setTimeout(() => {
          //                 window.open(redirectUrl, "_blank");
          //                 handleOTPVerification(auth_type);
          //               }, 1000);
          //             })
          //             .catch((error) => {
          //               console.log(error);
          //               setTimeout(() => {
          //                 // window.location.href = process.env.REACT_APP_BASE_URL;
          //                 // window.open(redirectUrl, "_blank");
          //                 handleOTPVerification(auth_type);
          //               }, 1000);
          //             });
          //         }
          //       });
          //   } else {
          //     setTimeout(() => {
          //       //   window.location.href = process.env.REACT_APP_BASE_URL;
          //       // window.open(redirectUrl, "_blank");
          //       handleOTPVerification(auth_type);
          //     }, 1000);
          //   }

          // setTimeout(() => {
          //   window.location.href = "http://localhost:3000/";
          //   handleOTPVerification(auth_type);
          // }, 1000);

          // setTimeout(() => {
          //   console.log(response);
          //   if (response.data.applicationStatus) {
          //     console.log("This was from the program page ");
          //     window.open(redirectUrl, "_blank");
          //   } else {
          //     // window.location.href = "http://localhost:3000/";
          //   }
          //   handleOTPVerification(auth_type);
          // }, 1000);
          // toast.success("OTP Verfied");
        }
      }
    } catch (error) {
      console.log("Error occurred:", error);

      if (error.response) {
        const { status, data } = error.response;

        if (error.response.data.message) {
          // toast.error("Invalid OTP. Please try again.");
          setOtpInvalidMessage(error.response.data.message);
          setOtpInvalid(true);
          setLoading(false);
          setOtp(["", "", "", ""]);
          return;
        } else {
          console.error(`Error ${status}: ${data.message}`);
        }
      } else if (error.request) {
        console.error("No response received from the server.");
      } else {
        console.log("Error message:", error.message);
      }
    }

    // dispatch(userActions.setLoginType("user"));
    setLoading(false); // Stop loading
  };
  //   const toggleDrawer = (open) => (event) => {
  //     if (
  //       event.type === "keydown" &&
  //       (event.key === "Tab" || event.key === "Shift")
  //     ) {
  //       return;
  //     }
  //     setIsDrawerOpen(open);
  //   };
  return (
    <Box
      className="font-circular font-normal relative p-10"
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        borderRadius: 4,
        margin: "auto",
      }}
    >
      <div className=" relative  bg-white flex justify-center items-center h-[60%] rounded-lg max-w-[840px] w-[90%] outline-none border-none">
        {/* <div className=" absolute py-2 w-full text-center  flex items-center justify-end top-0 right-2 ">
        <button
          className=" w-8 h-8 rounded-lg bg-white flex items-center justify-center cursor-pointer"
          onClick={handleClose}
          disabled={loading}
        >
          <IoIosClose className="w-12 h-12 text-gray-600" />
        </button>
      </div> */}

        {/* Left Side: Image */}

        <Box
          sx={{
            width: "50%",
            display: {
              xs: "none", // Show on extra-small screens
              sm: "none", // Show on small screens
              md: "block", // Hide on medium screens and up
            },
          }}
        >
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/loginModalImage.svg"
            alt="Description"
            style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          />
        </Box>

        {/* Right Side: Form */}
        <Box
          sx={{
            width: {
              xs: "100%", // 100% width on extra-small screens
              md: "50%", // 50% width on medium screens and up
            },
            paddingLeft: 4,
            paddingRight: 4,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 2,
            }}
          >
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
              alt="Company Logo"
              style={{ width: "150px", height: "auto" }}
            />
          </Box>

          {activeStep === 0 ? (
            <>
              <div className="mb-4 text-2xl font-semibold text-paleBlack pb-3 pt-3">
                <h2>Admin Login</h2>
              </div>
              <div id="modal-description" className="mb-4 text-paleBlack ">
                <p className="">
                  {/* You can sign in or join with us if you're new to Accredian */}
                  {/* Admin Login Portal */}
                </p>
              </div>
              <form onSubmit={handleSubmit(handleNext)}>
                <div className="mb-4">
                  <input
                    className={`w-full px-4 py-3 font-normal text-sm bg-white border-b-2 outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-2 mt-2
${errors["name"] ? "border-rose-500" : "border-neutral-300"} 
${errors["name"] ? "focus:border-rose-500" : "focus:border-blue-500"}`}
                    {...register("name", {
                      required: {
                        value: true,
                        message: "Name is required",
                      },
                    })}
                    id="name"
                    type="text"
                    placeholder="Name (Required)"
                    disabled={loading}
                  />
                  {errors.name?.message && (
                    <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1 pl-2">
                      <span className="mt-[-1px]">
                        <IoWarning />
                      </span>
                      <p>{errors.name?.message}</p>
                    </div>
                  )}

                  <input
                    className={`w-full px-4 py-3 font-normal text-sm bg-white border-b-2 outline-none transition disabled:opacity-70 disabled:cursor-not-allowed pl-2 mt-2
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
                    type="text"
                    placeholder="Email (Required)"
                    disabled={loading}
                  />
                  {errors.email?.message && (
                    <div className="text-red-500 text-xs w-full font-medium flex items-center gap-1 mt-1 pl-2">
                      <span className="mt-[-1px]">
                        <IoWarning />
                      </span>
                      <p>{errors.email?.message}</p>
                    </div>
                  )}
                </div>
                <button
                  className={`hover:bg-darkBlue text-base relative mt-6 px-4 py-2 bg-universal font-medium text-white w-full flex justify-center rounded-lg drop-shadow-md`}
                  type="submit"
                  disabled={loading} // Disable button while loading
                >
                  {loading ? (
                    <CircularProgress
                      size={24}
                      sx={{ color: "white" }} // Set spinner color to white
                    />
                  ) : (
                    "Continue"
                  )}{" "}
                  {/* Show loader or text */}
                </button>
              </form>
            </>
          ) : activeStep === 1 ? (
            <>
              <button
                onClick={handleBack}
                className="text-universal pb-3 pt-3 cursor-pointer "
              >
                {" "}
                &lt; Back
              </button>

              <div className="mb-4  text-paleBlack">
                <h2 className="text-xl font-semibold">We've sent an OTP on </h2>
                <p className="text-[14px] text-gray-500 ">
                  {emailValue}
                  <span className="ml-2">
                    <button
                      onClick={handleBack}
                      disabled={otpVerified}
                      className="text-universal underline"
                    >
                      Edit
                    </button>
                  </span>{" "}
                </p>
              </div>
              <div
                id="modal-description"
                className="mb-4 text-paleBlack "
              ></div>

              <div className="flex">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    disabled={loading}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    maxLength="1"
                    className={` w-1/6 p-3  font-semibold text-md border-2 mr-2 rounded-lg text-center outline-none transition pl-2 mt-2 ${
                      digit.length === 0
                        ? "border-neutral-300"
                        : "border-blue-500"
                    } ${
                      otpInvalid === true
                        ? "border-rose-600 shake"
                        : "border-blue-500"
                    } ${
                      otpVerified === true
                        ? "border-green-600 shake"
                        : "border-blue-500"
                    } `}
                  />
                ))}
              </div>
              {otpInvalidMessage && (
                <>
                  <div className="text-red-500 text-[12px] w-full   flex items-center gap-1 mt-1 pl-2">
                    <span className="mt-[-1px]">
                      <IoWarning />
                    </span>
                    <p>{otpInvalidMessage}</p>
                  </div>
                </>
              )}
              <p className="text-[14px] mt-2">
                Didn't receive OTP?
                <button
                  className={`ml-1 text-universal ${
                    isResending
                      ? "cursor-not-allowed text-gray-400"
                      : "cursor-pointer"
                  }`}
                  onClick={!isResending ? handleResend : null}
                  disabled={isResending || otpVerified}
                >
                  {isResending ? `Resend in ${timer}s` : "Resend"}
                </button>
              </p>

              <button
                className={`hover:bg-darkBlue text-base relative mt-6 px-4 py-2 bg-universal font-medium text-white w-full flex justify-center rounded-lg drop-shadow-md`}
                type="button"
                onClick={handleNext}
                disabled={loading || otpVerified} // Disable button while loading
              >
                {loading ? (
                  <CircularProgress
                    size={24}
                    sx={{ color: "white" }} // Set spinner color to white
                  />
                ) : (
                  "Submit"
                )}{" "}
                {/* Show loader or text */}
              </button>
            </>
          ) : null}
        </Box>
      </div>
    </Box>
  );
}

export default MasterForm;
