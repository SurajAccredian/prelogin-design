import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import ClearIcon from "@mui/icons-material/Clear";
import "react-phone-number-input/style.css";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {
  Grid,
  Typography,
  Button,
  Box,
  Container,
  CardMedia,
  Card,
  CardContent,
  Backdrop,
  DialogContent,
} from "@mui/material";
import { useParams, useSearchParams, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";



const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1),
    },
    "& .MuiDialog-paper": {
      maxWidth: "700px",
      background:""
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

  const currencies = [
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

const Request_Callback=(props)=>{
  const [searchParams] = useSearchParams();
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
    const [Rcbopen, RcbsetOpen] = useState(false);
    const [loader, setLoader] = useState(false);
    const [rcbprogram, setProgramrcb] = useState("");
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
    const LoaderClose = () => {
      setLoader(false);
    };
    const LoaderOpen = () => {
      setLoader(true);
    };
    const progamhandleChange = (event) => {
      setProgramrcb(event.target.value);
    };
    const options = {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    };
    const rcbsubmitForm = (e) => {
      e.preventDefault();
      LoaderOpen();
      const sendRcbctaData = {
        phone: rcb.mobile,
        name: rcb.name,
        email: rcb.newemail,
        program: rcbprogram,
        source: "Request Callback ",
        page: props.ctapage,
        utm_source: utm_source,
        utm_medium: utm_medium,
        utm_campaign: utm_campaign,
        form_id: "request_callback",
        type:"CTA"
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
    const RcbhandleClose = () => {
        RcbsetOpen(false);
      };
      const handleClickOpenRcb = () => {
        RcbsetOpen(true);
      };
return(
    <>
{/* <Button variant="contained" onClick={handleClickOpenRcb}>Click here</Button> */}
<BootstrapDialog
onClose={RcbhandleClose}
aria-labelledby="customized-dialog-title"
open={Rcbopen}
>
{/* <RcbDialogTitle
  id="customized-dialog-title"
  onClose={RcbhandleClose}
></RcbDialogTitle> */}
<Backdrop
  sx={{
    color: "#fff",
    zIndex: (theme) => theme.zIndex.drawer + 1,
  }}
  open={loader}
>
  <CircularProgress color="inherit" />
</Backdrop>
<Box>
  <Grid lg={12} sm={12} md={12} xs={12} container>
    <Grid
      lg={5.5}
      md={5.5}
      sm={5.5}
      sx={{
        display: {
          xs: "none",
          lg: "block",
          sm: "block",
          md: "block",
        },
        backgroundImage:"linear-gradient(#f4f5f7 0% , rgba(0, 0, 0, 0.7) 0% ),url(https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rcb_dummy.avif)",backgroundSize:"cover",
        width:"100%"
      }}
    >
      <Box sx={{ mx: 3,mt:3}}>
        <Typography
          sx={{
            fontSize: "1rem",
            textAlign: "center",
            mx: 1,
            mt:10,
            marginBottom: "0.8rem !important",
            color:"#fff"
          }}
        >
         Unlocking Potential with Top Tier Educational Institutes
        </Typography>
        <Typography
          sx={{
            fontSize: "0.9rem",
            // border:"1px solid #fff",
            // borderRadius:"20px",
            p:1,
        //    borderWidth:"70%",
        // width:"70%",
        // ml:2,
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
            mt:20,
            marginBottom: "0.1rem !important",
          }}
        >
         Call our Experts at :
        </Typography>
        {/* <TableContainer>
      <Table sx={{ minWidth: 250}} aria-label="simple table">
        <TableBody>
          <TableRow>
            <TableCell sx={{color:"#ffffff"}}>Data Science</TableCell>
            <TableCell sx={{color:"#ffffff"}} align="right">1234567890</TableCell>
           
          </TableRow>
          <TableRow>
            <TableCell sx={{color:"#ffffff"}}>Product Management</TableCell>
            <TableCell sx={{color:"#ffffff"}} align="right">1234567890</TableCell>
          </TableRow>
        </TableBody>
       
      </Table>
    </TableContainer> */}
    {/* <Box
    sx={{display:"flex",justifyContent:"flex-start",alignItems:"flex-start",gap:"20px"}}
    >
<Box
                  sx={{display:"flex",justifyContent:"flex-start",alignItems:"flex-start",flexDirection:"column"}}
                  >
                     <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
          Product Management:
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
         1234567890
        </Typography>
                  </Box>
                  <Box
                  sx={{display:"flex",justifyContent:"flex-start",alignItems:"flex-start",flexDirection:"column"}}
                  >
                     <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
          Product Management:
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
         1234567890
        </Typography>
                  </Box>
                  <Box
                  sx={{display:"flex",justifyContent:"flex-start",alignItems:"flex-start",flexDirection:"column"}}
                  >
                     <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
          Product Management:
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
         1234567890
        </Typography>
                  </Box>
    </Box> */}

        {/* <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
            marginBottom: "0.1rem !important",
          }}
        >
          Data Science <span style={{marginLeft:"20px"}}>+91 1234567890</span>
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
            marginBottom: "0.1rem !important",
          }}
        >
          Product Management <span style={{marginLeft:"20px"}}>+91 1234567890</span>
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
            marginBottom: "0.1rem !important",
          }}
        >
          General Management <span style={{marginLeft:"20px"}}>+91 1234567890</span>
        </Typography> */}
        {/* <Typography
          sx={{
            fontSize: "0.8rem",
            // color: "#0049AE",
            color:"#fff",
            textAlign: "center",
            mx: 1,
          }}
        >
          General Management: +91 8130897175
        </Typography> */}
        {/* <CardMedia
          component="img"
          image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/home-page-images/topbar.webp"
          alt="Goole"
          sx={{ mt: 5, width: "110%" }}
        /> */}


<table>
  <tr>
    <td style={{color:"#fff",fontSize:"14px",padding:"3px"}}>Data Science</td>
    <td style={{color:"#fff",fontSize:"14px",paddingLeft:"15px"}}>+91 1235567890</td>
  </tr>
  <tr>
    <td style={{color:"#fff",fontSize:"14px",padding:"3px"}}>Product Management</td>
    <td style={{color:"#fff",fontSize:"14px",paddingLeft:"15px"}}>+91 1234567890</td>
  </tr>
  <tr>
    <td style={{color:"#fff",fontSize:"14px",padding:"3px"}}>General Management</td>
    <td style={{color:"#fff",fontSize:"14px",paddingLeft:"15px"}}>+91 1234567890</td>
  </tr>
</table>

      </Box>
    </Grid>

    {/* <Divider orientation="vertical" flexItem sx={{ pl: 2 }}>
      <Typography
        sx={{
          display: { xs: "none", lg: "block" },
          marginBottom: "0rem!important",
        }}
      >
        OR
      </Typography>
    </Divider> */}

    <Grid lg={6} xs={12} sm={6} md={6}>
      <Box sx={{mt:1.5,ml:{lg:2,xs:0}}}>
        <Box sx={{display:"flex",justifyContent:"flex-end",alignItems:"flex-end",width:{lg:"100%",xs:"95%",sm:"100%",md:"100%"}}}>
        <CloseIcon sx={{cursor:"pointer"}} onClick={RcbhandleClose}/>
        </Box>
     
        {/* <Box sx={{display:"flex"}}> */}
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
       
        {/* </Box> */}
       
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
      <Box sx={{ml:0}}>
        <form onSubmit={rcbsubmitForm}>
          <TextField
            id="number"
            label="Mobile"
            variant="standard"
            textAlign="canter"
            sx={{ pb: 1, mx: 7, width: {lg:"75%",xs:"65%",sm:"65%",md:"65%"} }}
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
            sx={{ pb: 1, mx: 7, width: {lg:"75%",xs:"65%",sm:"65%",md:"65%"} }}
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
            sx={{ pb: 2, mx: 7, width: {lg:"75%",xs:"65%",sm:"65%",md:"65%"} }}
            type="email"
            name="newemail"
            onChange={rcbhandleChange}
            value={rcb.newemail}
            required={true}
          />
          <TextField
            id="program"
            select
            value={rcbprogram}
            onChange={progamhandleChange}
            variant="standard"
            sx={{ pb: 3, mx: 7, width: {lg:"75%",xs:"65%",sm:"65%",md:"65%"} }}
            name="program"
            label={rcbprogram === "" ? "Select Vertical" : ""}
            // label="Select Program"
            required={true}
            InputLabelProps={{ shrink: false }}
          >
            <MenuItem value="">
              <em>---- Select Vertical ----</em>
            </MenuItem>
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
                borderRadius:"20px",
                p: 1,
                ml:{lg:3,xs:0},
                width: {lg:"75%",sm:"65%",xs:"65%",md:"75%"},
                "&:hover": {
                  mb: 2,
                  backgroundColor: "#ff8c1a",
                  textTransform: "none",
                  p: 1,
                  ml:{lg:3,xs:0},
                  width: {lg:"75%",sm:"65%",xs:"65%",md:"75%"},
                  borderRadius:"20px",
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
)
}

export default Request_Callback;
