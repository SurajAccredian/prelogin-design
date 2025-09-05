import React, { useState } from "react";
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
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
// import TextField from "@mui/material/TextField";
import PhoneInput from "react-phone-number-input";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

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
  {
    value: "HR Analytics",
    label: "HR Analytics",
  },
  {
    value: "Sales and Marketing",
    label: "Sales and Marketing",
  },
  {
    value: "Digital Transformation",
    label: "Digital Transformation",
  },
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
export default function Modal() {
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
  let navigate = useNavigate();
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
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  var ctapage = location.pathname.replace("/", "");
  var utm_source = searchParams.get("utm_source");
  var utm_medium = searchParams.get("utm_medium");
  var utm_campaign = searchParams.get("utm_campaign");
  const submitForm = (e) => {
    e.preventDefault();
    const sendRcbctaData = {
      mobile: rcb.mobile,
      name: rcb.name,
      newemail: rcb.newemail,
      program: program,
      ctaname: "Request Callback Top Bar",
      ctapage: ctapage,
      utm_source: utm_source,
      utm_medium: utm_medium,
      utm_campaign: utm_campaign,
    };

    axios
      .post(
        "https://www.insaid.co/react-site-backend/contact-form-backend.php",
        JSON.stringify(sendRcbctaData),
        options
      )
      .then((result) => {
        // //console.log(result.data.status);
        if (result.data.status == "200") {
          alert("susses");
          setTimeout(() => window.open(result.data.url, "_blank"), 1000);
        } else {
          alert("Invalid User");
        }
      });
  };


    return (
      <>
      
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
                  <CardMedia
                    component="img"
                    image="https://www.insaid.co/wp-content/uploads/2021/12/checklist-popup-image2.png"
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
                    />
                    <TextField
                      id="program"
                      select
                      value={program}
                      onChange={handleChange}
                      variant="standard"
                      sx={{ pb: 3, mx: 7, width: "65%" }}
                      name="program"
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
