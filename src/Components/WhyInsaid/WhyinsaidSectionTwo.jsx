import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Typography,
  Button,
  Box,
  Container,
  CardMedia,
  TextField,
} from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "../../Assets/css/Whyinsaid/insaidtable.css";
import useStyles from "../../Assets/js/Whyinsaid/Whyinsaid";
import { useLocation, useSearchParams } from "react-router-dom";
import axios from "axios";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import Swal from "sweetalert2";
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { Swiper, SwiperSlide } from "swiper/react";
import Transition from "../Programs/Transition/Transition";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Navigation, Autoplay, Pagination } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/swiper-bundle.css";

import "./Testimonials.css";
import { TESTIMONIALS } from "../../Assets/constants/constants";

SwiperCore.use([Navigation, Autoplay]);

const currencies = [
  {
    value: "---- Select Program ----",
    label: "---- Select Program ----",
  },
  {
    value: "Data Science",
    label: "Data Science",
  },
  {
    value: "Product Management",
    label: "Product Management",
  },
  {
    value: "General Management",
    label: "General Management",
  },
  // {
  //   value: "HR Analytics",
  //   label: "HR Analytics",
  // },
  // {
  //   value: "Sales and Marketing",
  //   label: "Sales and Marketing",
  // },
  {
    value: "Digital Transformation",
    label: "Digital Transformation",
  },
  {
    value: "Business Management",
    label: "Business Management",
  },
  // {
  //   value: "Operations & Supply Chain Management",
  //   label: "Operations & Supply Chain Management",
  // },
];
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
  "& .MuiDialog-paper": {
    maxWidth: "733px",
  },
}));

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};
function RcbDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

RcbDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};
export default function WhyinsaidSectionTwo() {
  const classes = useStyles();
  const sliderRef = useRef();
  const sliderRef2 = useRef();
  const gotoNext = () => {
    sliderRef.current.slickNext();
  };
  const gotoPrev = () => {
    sliderRef.current.slickPrev();
  };
  const gotoNext2 = () => {
    sliderRef2.current.slickNext();
  };
  const gotoPrev2 = () => {
    sliderRef2.current.slickPrev();
  };
  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,

    autoplay: true,
    autoplaySpeed: 6000,

    responsive: [
      {
        breakpoint: 1124,
        settings: {
          infinite: true,
          slidesToShow: 2,
          // dots:true,
          slidesToScroll: 2,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 900,
        settings: {
          infinite: true,
          slidesToShow: 1,
          // dots:true,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 600,
        settings: {
          infinite: true,
          slidesToShow: 1,
          // dots:true,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 480,
        settings: {
          infinite: true,
          slidesToShow: 1,
          slidesToScroll: 1,
          // dots:true,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
    ],
  };
  const settings2 = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,

    autoplay: true,
    autoplaySpeed: 6000,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          infinite: true,
          slidesToShow: 2,
          // dots:true,
          slidesToScroll: 2,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 900,
        settings: {
          infinite: true,
          slidesToShow: 2,
          // dots:true,
          slidesToScroll: 2,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 600,
        settings: {
          infinite: true,
          slidesToShow: 1,
          // dots:true,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
      {
        breakpoint: 480,
        settings: {
          infinite: true,
          slidesToShow: 1,
          slidesToScroll: 1,
          // dots:true,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
    ],
  };
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [program, setProgram] = useState("---- Select Program ----");
  const [Rcbopen, RcbsetOpen] = useState(false);
  const handleChange = (event) => {
    setProgram(event.target.value);
  };
  const handleClickOpenRcb = () => {
    RcbsetOpen(true);
  };
  const RcbhandleClose = () => {
    RcbsetOpen(false);
  };

  const [rcb, setRcb] = useState({
    mobile: "",
    name: "",
    newemail: "",
    program: "",
    ctaname: "",
    ctapage: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });
  const rcbhandleChange = (e) => {
    setRcb({ ...rcb, [e.target.name]: e.target.value });
  };
  const options = {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  };
  var ctapage = location.pathname.replace("/", "");
  var utm_source =
    searchParams.get("utm_source") == undefined
      ? "null"
      : searchParams.get("utm_source");
  var utm_medium =
    searchParams.get("utm_medium") == undefined
      ? "null"
      : searchParams.get("utm_medium");
  var utm_campaign =
    searchParams.get("utm_campaign") == undefined
      ? "null"
      : searchParams.get("utm_campaign");
  const submitForm = (e) => {
    e.preventDefault();
    LoaderOpen();
    const sendRcbctaData = {
      phone: rcb.mobile,
      name: rcb.name,
      email: rcb.newemail,
      program: program,
      source: "Request Callback",
      page: ctapage,
      utm_source: utm_source,
      utm_medium: utm_medium,
      utm_campaign: utm_campaign,
      form_id: "request_callback",
      type: "CTA",
    };

    axios
      .post(
        `${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/common_publish/commonPublish`,
        JSON.stringify(sendRcbctaData),
        options
      )
      .then((result) => {
        // //console.log(result.data.status);
        LoaderClose();
        RcbhandleClose();

        if (result.data.status == "200") {
          Swal.fire({
            title: "Success",
            text: "Your request submitted successfully. Our expert will call you soon.",
            icon: "success",
            confirmButtonText: "OK",
          });

          setRcb("");
        } else {
          Swal.fire({
            title: "Warning",
            text: "Something went wrong. Please try again!",
            icon: "Warning",
            confirmButtonText: "OK",
          });
        }
      });
  };

  const [open, setOpen] = useState(false);
  const LoaderClose = () => {
    setOpen(false);
  };
  const LoaderOpen = () => {
    setOpen(true);
  };

  return (
    <>
      <Box className={classes.infobox} sx={{ py: 3, mt: 10 }}>
        <Container fixed>
          <Grid item lg={12} container>
            <Grid item lg={6} xs={12} sx={{ p: 4 }}>
              <Grid item lg={2} xs={3} sx={{ mx: "auto" }}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/CURRICULUM.webp"
                  alt="us"
                  className={classes.curriclumimg}
                  sx={{ objectFit: { sm: "none", md: "none" } }}
                />
              </Grid>
              <Grid item lg={12} xs={12} align="center">
                <Typography
                  variant="h5"
                  component="div"
                  sx={{ my: 2, fontWeight: "bold" }}
                  className={classes.infocurriculm}
                >
                  ONLINE CURRICULUM
                </Typography>
                <Typography
                  variant="p"
                  component="div"
                  sx={{ my: 2 }}
                  className={classes.infocurriculmtext}
                >
                  Not located in Gurgaon City? Not a problem. We have been
                  supporting everyone remotely for the last 5+ years.
                </Typography>
                <Typography
                  variant="p"
                  component="div"
                  sx={{ my: 2 }}
                  className={classes.infocurriculmtext}
                >
                  Our courses, workshops, and coaching calls are available on
                  live stream and recorded so you never have to miss a class, no
                  matter where you are!
                </Typography>
              </Grid>
            </Grid>
            <Grid item lg={6} xs={12} sx={{ p: 4 }}>
              <Grid item lg={2} xs={3} sx={{ mx: "auto" }}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/EXPERIENCE.webp"
                  alt="us"
                  className={classes.curriclumimg}
                  sx={{ objectFit: { sm: "none", md: "none" } }}
                />
              </Grid>
              <Grid item lg={12} xs={12} align="center">
                <Typography
                  variant="h5"
                  component="div"
                  sx={{ mx: 10, my: 2, fontWeight: "bold" }}
                  className={classes.infocurriculmtwos}
                >
                  NOT ENOUGH EXPERIENCE ?
                </Typography>
                <Typography
                  variant="p"
                  component="div"
                  sx={{ my: 2, fontSize: "14px" }}
                  className={classes.infocurriculmtexttwo}
                >
                  Talk to us first. Our coaches are both veteran Data Science
                  and Product Managers, as well as former Technical Recruiters
                  who specialized in recruiting for Data & PM positions.
                </Typography>
                <Typography
                  variant="p"
                  component="div"
                  sx={{ my: 2, fontSize: "14px" }}
                  className={classes.infocurriculmtexttwo}
                >
                  You might discover that you are already performing the work
                  without the official title. We can help you better communicate
                  your experience so that it’s relevant to the role.
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ mb: 5 }}>
        <Container fixed>
          <Grid item lg={12} xs={12}>
            <Typography
              variant="h3"
              component="div"
              sx={{ mx: 4, my: 4, fontSize: "28px", fontWeight: "bold" }}
              align="center"
            >
              Our faculty come from world's leading companies
            </Typography>
          </Grid>
          <Box
            sx={{
              display: { xs: "none", lg: "block", sm: "none", md: "block" },
            }}
          >
            <Grid item lg={12} container>
              <Grid item lg={1} xs={12}></Grid>
              <Grid item lg={2} xs={4} md={2.3}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/amazon.webp"
                  alt="us"
                  sx={{ width: "130px" }}
                />
              </Grid>
              <Grid item lg={2} xs={4} md={2.3}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/infosys.webp"
                  alt="us"
                  sx={{ width: "130px" }}
                />
              </Grid>
              <Grid item lg={2} xs={4} md={2.3}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/microsoft.webp"
                  alt="us"
                  sx={{ width: "150px" }}
                />
              </Grid>
              <Grid item lg={2} xs={4} md={2.3}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/ibm.webp"
                  alt="us"
                  sx={{ width: "130px" }}
                />
              </Grid>
              <Grid item lg={2} xs={4} md={2.3}>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/deloitte.webp"
                  alt="us"
                  sx={{ width: "140px" }}
                />
              </Grid>
              <Grid item lg={1} xs={12}></Grid>
            </Grid>
          </Box>
          <Box
            sx={{
              display: { xs: "block", lg: "none", md: "none", sm: "block" },
            }}
          >
            <Slider ref={sliderRef} {...settings2}>
              <Grid xs={12} sm={6} sx={{ alignItems: { xs: "center" } }}>
                <center>
                  {" "}
                  <CardMedia
                    component="img"
                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/amazon.webp"
                    alt="us"
                    sx={{ width: "130px" }}
                  />
                </center>
              </Grid>
              <Grid xs={12} sm={6} sx={{ alignItems: { xs: "center" } }}>
                <center>
                  {" "}
                  <CardMedia
                    component="img"
                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/infosys.webp"
                    alt="us"
                    sx={{ width: "130px" }}
                  />
                </center>
              </Grid>
              <Grid xs={12} sm={6} sx={{ alignItems: { xs: "center" } }}>
                <center>
                  <CardMedia
                    component="img"
                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/microsoft.webp"
                    alt="us"
                    sx={{ width: "150px" }}
                  />
                </center>
              </Grid>
              <Grid xs={12} sm={6} sx={{ alignItems: { xs: "center" } }}>
                <center>
                  {" "}
                  <CardMedia
                    component="img"
                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/ibm.webp"
                    alt="us"
                    sx={{ width: "130px" }}
                  />
                </center>
              </Grid>
              <Grid xs={12} sm={6} sx={{ alignItems: { xs: "center" } }}>
                <center>
                  {" "}
                  <CardMedia
                    component="img"
                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Why-Accredian/deloitte.webp"
                    alt="us"
                    sx={{ width: "140px" }}
                  />
                </center>
              </Grid>
            </Slider>
            <Button
              className={classes.compnyprve}
              onClick={() => gotoPrev()}
              sx={{ marginTop: { xs: "-101px" } }}
            >
              <ArrowBackIosIcon></ArrowBackIosIcon>
            </Button>
            <Button
              className={classes.compnynext}
              onClick={() => gotoNext()}
              sx={{ marginTop: { xs: "-54px" } }}
            >
              <ArrowForwardIosIcon></ArrowForwardIosIcon>
            </Button>
          </Box>

          <Grid item lg={12} xs={12} sm={12} md={12} sx={{ mx: "auto" }}>
            <center>
              {" "}
              <Button
                variant="contained"
                sx={{
                  textTransform: "capitalize",
                  backgroundColor: "#007bff !important",
                  mt: 5,
                  mb: 4,
                }}
                className={classes.sussbuttontwo}
              >
                Know Your Faculty
              </Button>
            </center>
          </Grid>
        </Container>
      </Box>

      <Transition />
      <div className="testimonials w-full py-16 relative font-circular flex justify-center overflow-hidden">
        <div className="absolute mt-2 w-full max-w-[85rem] 2xl:px-0 px-4">
          <h4 className="text-base text-darkBlue font-medium max-sm:max-w-[300px]">
            Career Wins Start Here
          </h4>
          <h1 className="text-3xl md:text-[44px] mt-2 font-medium capitalize">
            From Learners to Leaders
          </h1>
        </div>
        <div className="w-full max-w-[86rem] flex justify-center lg:justify-normal">
          <div className="w-full max-w-[90vw] lg:max-w-[60rem] xl:max-w-[78rem]">
            <Swiper
              loop
              autoplay={{
                delay: 4000,
              }}
              spaceBetween={30}
              // slidesPerView={3}
              breakpoints={{
                1280: {
                  preventInteractionOnTransition: true,
                  watchSlidesProgress: true,
                  slidesPerView: "3.1",
                  shortSwipes: false,
                },
                768: {
                  spaceBetween: 20,
                  watchSlidesProgress: true,
                  slidesPerView: "2.1",
                  shortSwipes: false,
                },
                0: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                  watchSlidesProgress: true,
                  shortSwipes: false,
                },
              }}
              // slidesPerGroup={1}
              navigation
              // grabCursor
              modules={[Navigation, Pagination]}
              className="mySwiper2"
            >
              {TESTIMONIALS.map((val, index) => (
                <SwiperSlide key={index} className="mt-28 pb-6">
                  <div className="max-w-[420px] w-full bg-white min-h-[380px] md:min-h-[440px] lg:min-h-[360px] px-12 py-8 rounded-xl drop-shadow font-dmSans flex flex-col justify-between">
                    <div className="w-full">
                      <div className="w-full">
                        <div className="max-w-[100px] h-12 w-full">
                          <img
                            loading="lazy"
                            className="w-full h-full object-contain"
                            src={val.company_logo}
                            alt={val.name}
                          />
                        </div>
                      </div>
                      <div className="w-full">
                        <p className="text-neutral-500 text-base font-extralight">
                          {val.review}
                          <span>”</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-universal/15 overflow-hidden">
                        <img
                          loading="lazy"
                          className="w-full h-full object-contain"
                          src={val.photo_url}
                          alt={val.name}
                        />
                      </div>
                      <div className="">
                        <h1 className="text-lg font-medium">{val.name}</h1>
                        <h4 className="font-extralight text-neutral-500">
                          {val.designation}
                        </h4>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <Box sx={{ backgroundColor: "#007bff", p: 6 }}>
        <Container fixed>
          <Grid item lg={12} xs={12}>
            <Typography
              variant="h3"
              component="div"
              sx={{ mx: 4, my: 4, fontWeight: "bold", color: "#fff" }}
              align="center"
              className={classes.getredytext}
            >
              Get Started
            </Typography>

            <center>
              {" "}
              <Button
                variant="outlined"
                sx={{
                  textTransform: "capitalize",
                  color: "#fff",
                  border: "2px solid #fff!important",
                  mb: 4,
                  py: 1,
                }}
                onClick={handleClickOpenRcb}
              >
                Schedule 1-on-1 Career chat
              </Button>
            </center>
          </Grid>
        </Container>
      </Box>
      <BootstrapDialog
        onClose={RcbhandleClose}
        aria-labelledby="customized-dialog-title"
        open={Rcbopen}
      >
        <RcbDialogTitle
          id="customized-dialog-title"
          onClose={RcbhandleClose}
        ></RcbDialogTitle>

        <Box>
          <Backdrop
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={open}
          >
            <CircularProgress color="inherit" />
          </Backdrop>
          <Grid item lg={12} container>
            <Grid item lg={5} sx={{ display: { xs: "none", lg: "block" } }}>
              <Box sx={{ mx: 3 }}>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    textAlign: "center",
                    mx: 1,
                    marginBottom: "0.7rem !important",
                  }}
                >
                  Call Our experts
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#0049AE",
                    textAlign: "center",
                    mx: 1,
                    marginBottom: "1rem !important",
                  }}
                >
                  Data Science: +91 7042148123
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#0049AE",
                    textAlign: "center",
                    mx: 1,
                  }}
                >
                  Product Management: +91 8851827093
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#0049AE",
                    textAlign: "center",
                    mx: 1,
                  }}
                >
                  General Management: +91 8130897175
                </Typography>
                <CardMedia
                  component="img"
                  image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/home-page-images/topbar.webp"
                  alt="Goole"
                  sx={{ mt: 5, width: "110%" }}
                />
              </Box>
            </Grid>

            <Divider orientation="vertical" flexItem sx={{ pl: 2 }}>
              <Typography
                sx={{
                  display: { xs: "none", lg: "block" },
                  marginBottom: "0rem!important",
                }}
              >
                OR
              </Typography>
            </Divider>

            <Grid item lg={6} xs={12}>
              <Box>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    textAlign: "center",
                    mx: 1,
                    marginBottom: "0.7rem !important",
                  }}
                >
                  Schedule a 1-on-1 consultation
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    textAlign: "center",
                    color: "#0049AE",
                    mx: 1,
                  }}
                >
                  Request a Call Back
                </Typography>
              </Box>
              <Box>
                <form onSubmit={submitForm}>
                  <TextField
                    id="number"
                    label="Mobile"
                    variant="standard"
                    textAlign="canter"
                    sx={{ pb: 1, mx: 7, width: "65%" }}
                    required={true}
                    onChange={rcbhandleChange}
                    value={rcb.mobile}
                    type="number"
                    name="mobile"
                  />
                  <TextField
                    id="name"
                    label="Name"
                    variant="standard"
                    textAlign="canter"
                    sx={{ pb: 1, mx: 7, width: "65%" }}
                    onChange={rcbhandleChange}
                    value={rcb.name}
                    type="text"
                    name="name"
                    required={true}
                  />
                  <TextField
                    id="newemail"
                    label="Email"
                    variant="standard"
                    textAlign="canter"
                    sx={{ pb: 2, mx: 7, width: "65%" }}
                    type="email"
                    name="newemail"
                    onChange={rcbhandleChange}
                    value={rcb.newemail}
                    required={true}
                  />
                  <TextField
                    id="program"
                    select
                    value={program}
                    onChange={handleChange}
                    variant="standard"
                    sx={{ pb: 3, mx: 7, width: "65%" }}
                    name="program"
                    required={true}
                  >
                    {currencies.map((rcb) => (
                      <MenuItem
                        key={rcb.value}
                        value={rcb.value}
                        name="program"
                      >
                        {rcb.label}
                      </MenuItem>
                    ))}
                  </TextField>

                  <center>
                    {" "}
                    <Button
                      variant="contained"
                      type="submit"
                      sx={{
                        mb: 2,
                        backgroundColor: "#ff8c1a",
                        textTransform: "none",
                        p: 1,
                        width: "70%",
                        "&:hover": {
                          mb: 2,
                          backgroundColor: "#ff8c1a",
                          textTransform: "none",
                          p: 1,
                          width: "70%",
                        },
                      }}
                    >
                      Call Me Back
                    </Button>
                  </center>
                </form>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </BootstrapDialog>
    </>
  );
}
