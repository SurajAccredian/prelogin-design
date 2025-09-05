import React, { useEffect, useRef, useState } from "react";
import {
  Grid,
  Typography,
  Button,
  Box,
  TextField,
  FormGroup,
  Container,
  CardMedia,
  Card,
  CardContent,
  Backdrop,
} from "@mui/material";
import { withStyles } from "@mui/styles";
import Swal from "sweetalert2";
import axios from "axios";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/material.css';
import './phone-input.css'
import { useParams, useSearchParams, useLocation, useNavigate } from "react-router-dom";

const StyledButton = withStyles({
  root: {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    background:
      "linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(0, 41, 255, 1) 0%, rgba(0, 145, 255, 1) 100%)",
    height: "56px!important",
    width: "250px!important",
    padding: "13px!important",
    fontSize: "24px!important",
    "@media (max-width: 700px)": {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
      background:
        "linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(0, 41, 255, 1) 0%, rgba(0, 145, 255, 1) 100%)",
      height: "56px!important",
      width: "295px!important",
      padding: "13px!important",
      fontSize: "24px!important",
    },
  },
})(Button);
const Schedule_Call = (props) => {
  const location = useLocation();
  const [sc_mobile, setscMobile] = useState("");
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate()
  const handleChangescmob = (e) => {
    setscMobile(e.target.value);
  };
  const LoaderClose = () => {
    setLoader(false);
  };
  const LoaderOpen = () => {
    setLoader(true);
  };
  const options = {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  };
  var ctapage = location.pathname.replace("/", "");
  const handleScheduleCall = () => {
    if (
      sc_mobile.toString().length >= 10 &&
      sc_mobile.toString().length <= 15
    ) {
      LoaderOpen();
      const sendRcbctaData = {
        phone: sc_mobile,
        page: ctapage,
      };
      axios
        .post(
          `${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/schedule/schedulecall`,
          JSON.stringify(sendRcbctaData),
          options
        )
        .then((result) => {
          // //console.log(result.data.status);
          LoaderClose();

          if (result.data.status == "200") {
            setscMobile("");
            if (window) {
              window.open("https://accredian.com/cta-thank-you", "_blank")
            }
                          // Swal.fire({
            //   title: "Thank You",
            //   text: "Your call has been scheduled successfully. Our executive will contact you soon.",
            //   icon: "success",
            //   confirmButtonText: "OK",
            // });
          } else {
            setscMobile("");
            Swal.fire({
              title: "Oops!",
              text: "We are facing server issue, please try again in sometime.",
              icon: "Warning",
              confirmButtonText: "OK",
            });
          }
        });
    } else {
      Swal.fire({
        title: "Warning",
        text: "Please enter your valid mobile number",
        icon: "Warning",
        confirmButtonText: "OK",
      });
    }
  };
  return (
    <>
      <Box
        sx={{ mr: { lg: 6, sm: 0, md: 0, xs: 0 }, pb: 6 }}

      >
        <Grid
          lg={12}
          xs={12}
          sm={12}
          md={12}
          container
          sx={{ boxShadow: "0 0 15px 0 rgb(0 0 0 / 10%)" }}
        >
          <Grid lg={12} xs={12} sm={12} md={12}>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: "34px",
                marginBottom: "0px !important",
                mx: 3,
                pt: 4,
              }}
            >
              Have more queries
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: "34px",
                display: { lg: "flex", sm: "flex", md: "flex" },
                mx: 3,
                marginBottom: "0px !important",
                pb: 4,
              }}
            >
              related to{" "}
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "34px",
                  color: "#002aff",
                  ml: { lg: 1, sm: 1, md: 1, xs: 0 },
                  display: "flex",
                  marginBottom: "0px !important",
                }}
              >
                career
              </Typography>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "34px",
                  ml: { lg: 1, sm: 1, md: 1, xs: 0 },
                  display: "flex",
                  marginBottom: "0px !important",
                }}
              >
                or
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: "34px",
                    color: "#002aff",
                    ml: { lg: 1, sm: 1, md: 1, xs: 1 },
                    marginBottom: "0px !important",
                  }}
                >
                  program?
                </Typography>
              </Typography>
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: {
                  lg: "34px",
                  sm: "34px",
                  md: "34px",
                  xs: "25px",
                },
                marginBottom: "0px !important",
                display: { lg: "flex", md: "flex", sm: "flex" },
                mx: { lg: 3, sm: 2, md: 2, xs: 2 },
              }}
            >
              Call us +91 {props.number}{" "}
              <Typography
                sx={{
                  fontSize: "34px",
                  marginBottom: "0px !important",
                  ml: 1,
                }}
              >
                (or)
              </Typography>
            </Typography>
            <Grid
              lg={12}
              xs={12}
              sm={12}
              md={12}
              container
              sx={{ mx: 3, pb: 3, pt: 4 }}
            >
              <Grid lg={6} xs={12} sm={12} md={12}>
                <Typography
                  sx={{
                    fontSize: {
                      lg: "25px",
                      md: "25px",
                      sm: "25px",
                      xs: "22px",
                    },

                    ml: { lg: 1, sm: 0, md: 0, xs: 0 },
                    mb: { lg: 0, sm: 3, md: 3, xs: 2 },
                  }}
                >
                  Schedule chat with our experts
                </Typography>
              </Grid>
              <Grid
                lg={6}
                xs={12}
                sm={12}
                md={12}
                sx={{ ml: { lg: -5, xs: 0, sm: 0, md: 0 } }}
              >
                <FormGroup row>
                  <TextField
                    variant="outlined"
                    type="number"
                    // height={60}
                    onChange={handleChangescmob}
                    value={sc_mobile}
                    placeholder="+91  enter your number"
                    sx={{
                      mb: { xs: 2 },
                      border: "1px solid #007bff",
                      // borderTopRightRadius: 0,
                      // borderBottomRightRadius: 0,
                      // borderTopLeftRadius: 1,
                      // borderBottomLeftRadius: 1,
                      borderRadius: 2,
                      width: "250px",
                      // height:"60px"
                      // borderTopRightRadius: 1,
                      // borderBottomRightRadius: 1,
                    }}
                  />
                  {/* <Box sx={{display:{lg:"flex",xs:"block",sm:"block",md:"flex"}}}>
                            <PhoneInput
                        //  containerStyle={{
                        
                        // width:"85%"
                         
                        //  }}
                         inputStyle={{
                            width:"95%",
                         }}
                        
                         enableSearch={true}
          country={'in'}
          inputProps={{
            name:"mobile",
            required: true,
            autoFocus: true
          }}
          // defaultCountry=""
         size="small"
        
  placeholder="Enter phone number"
  value={sc_mobile}
  onChange={setscMobile}
 
  /> */}
                  <StyledButton
                    variant="contained"
                    disableElevation
                    onClick={handleScheduleCall}
                  // sx={{ ml:{lg:5,sm:5,md:5,xs:0} }}
                  >
                    SCHEDULE CALL
                  </StyledButton>
                  {/* <Button
                            variant="contained"
                            onClick={handleScheduleCall}
                            sx={{
                                // borderTopLeftRadius: 0,
                                // borderBottomLeftRadius: 0,
                                borderRadius: 2,
                                mt:{lg:0,xs:2,sm:2,md:0},
                                background:
                                "linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(0, 41, 255, 1) 0%, rgba(0, 145, 255, 1) 100%)",
                              height: "56px",
                              width: "250px",
                              padding: "13px",
                              fontSize: "15px",
                            }}
                            >
                            SCHEDULE CALL
                            </Button> */}
                  {/* </Box> */}

                </FormGroup>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  )
}
export default Schedule_Call