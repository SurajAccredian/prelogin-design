import React, { useEffect, useState } from "react";
import DownloadIcon from "@mui/icons-material/Download";
import { useParams, useSearchParams, useLocation } from "react-router-dom";
import { Typography, Button, Box, Paper, Grid, CardMedia } from "@mui/material";
import { Broucher_data } from "../../data/broucher";

const Thankyou = () => {
    useEffect(() => {
        localStorage.removeItem("pagename");
    
        // Clear the interval when the component is unmounted or no longer needed
      }, []);
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f3f6f9",
          width: "100%",
          height: "100vh",
        }}
      >
        <Paper
          sx={{
            p: 6,
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: { lg: "350px", md: "auto", sm: "auto", xs: "70%" },
          }}
          elevation={3}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CardMedia
                component="img"
                image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/liken.png"
                alt="Goole"
                sx={{
                    width:"64px",
            objectFit:"unset"
                }}
              />
            </Box>

            <Typography
              sx={{ fontWeight: "600", fontSize: "30px", textAlign: "center",mb:"0.3rem !important",mt:1 }}
            >
              Thank you
            </Typography>
            <Typography
              sx={{ fontWeight: "500", fontSize: "15px", textAlign: "center" }}
            >
              Thank you for webinar registration, you will get your all the
              webinar details on your email soon.
            </Typography>
          </Box>
        </Paper>
      </Box>
    </>
  );
};
export default Thankyou;
