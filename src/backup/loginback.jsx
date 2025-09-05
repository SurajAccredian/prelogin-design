import React, { useState } from "react";
import { Typography, Button, Box, Paper, Container, Grid,CardMedia} from "@mui/material";
import Testingnavbar from "../Navbar/testinnav";
import Footer from "../Footer/Footer";
import TextField from "@mui/material/TextField";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import ImageSignup from "../../images/signin-image.jpg";

export default function Login() {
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

  const submitForm = (e) => {
    e.preventDefault();
    const sendData = {
      email: user.email,
      password: CryptoJS.AES.encrypt(
        user.password,
        "INSAID@login$2022@$newweb$@"
      ).toString(),
    };
    axios
      .post(`${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/login`, JSON.stringify(sendData), options, {
        withCredentials: true,
      })
      .then((result) => {
        // //console.log(result.data.status);
        if (result.data.count == "0" || result.data.count == "2") {
          window.localStorage.setItem("user_id", result.data.user_id);
          window.localStorage.setItem("count", result.data.count);
          window.localStorage.setItem("username", result.data.firstname);
          window.localStorage.setItem("lastname", result.data.userlastname);
          window.localStorage.setItem("email", result.data.email);
          navigate(`/Myaccount`);
          clearConsole();
        } else if (result.data.count == "1") {
          window.localStorage.setItem("user_id", result.data.user_id);
          window.localStorage.setItem("enrol_id", result.data.enrol_id);
          window.localStorage.setItem("category", result.data.category);
          window.localStorage.setItem("count", result.data.count);
          window.localStorage.setItem("username", result.data.firstname);
          window.localStorage.setItem("lastname", result.data.userlastname);
          window.localStorage.setItem("email", result.data.email);
          navigate(`/Dashboard`);
          clearConsole();
        } else {
          alert("invalid user");
        }
      });
  };

  // //console.log(sendData);
  return (
    <>
      <Testingnavbar />
      <Box sx={{ pt: 20 }}>
        <Container fixed>
          <Box>
            <Box sx={{ my: "auto" }}>
              <Grid container spacing={4} justifyContent="center">
                <Grid item lg={4} sx={{ pb: 4 }}>
                  <Paper elevation={3}>
                    <Box>
                      <Typography sx={{ textAlign: "center", py: 2 }}>
                        Login
                      </Typography>
                    </Box>
                    <Box sx={{ mx: 2, py: 5 }}>
                      <form onSubmit={submitForm}>
                        <TextField
                          id="email"
                          label="Email"
                          variant="standard"
                          type="email"
                          name="email"
                          onChange={handleChange}
                          value={user.email}
                          fullWidth
                          sx={{ mb: 2 }}
                        />
                        <TextField
                          id="password"
                          label="Password"
                          variant="standard"
                          type="password"
                          name="password"
                          onChange={handleChange}
                          value={user.password}
                          fullWidth
                          sx={{ mb: 2 }}
                        />
                        <Button variant="contained" fullWidth type="submit">
                          Login
                        </Button>
                      </form>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Container>

        <Container>
          <Box
            sx={{
              boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
              p: 5,
              borderRadius: 5,
              mx:{lg:20},
              width:{lg:"65%"},
            }}
          >
           
            <Grid container>
            <Grid lg={6} sx={{display:{xs:"none",lg:"block"}}}>
                <Box sx={{display:"flex",justifyContent:"center"}}>
                <CardMedia
                  component="img"
                  image={ImageSignup}
                  alt="Goole"
                sx={{width:"auto",}}
                
                />
                </Box>
              </Grid>
              <Grid lg={6} xs={12}>
                <Box >
                <Typography mb={2} fontWeight="bold" fontSize={25} sx={{textAlign:{xs:"center",lg:"left"}}}>Sign in</Typography>
                <form onSubmit={submitForm}>
                  <Box mb={2}>
                    {" "}
                    <TextField
                          id="email"
                          label="Email"
                          variant="standard"
                          type="email"
                          name="email"
                          onChange={handleChange}
                          value={user.email}
                          fullWidth
                          sx={{ mb: 2 }}
                        />
                  </Box>
                  <Box mb={2}>
                    {" "}
                    <TextField
                          id="password"
                          label="Password"
                          variant="standard"
                          type="password"
                          name="password"
                          onChange={handleChange}
                          value={user.password}
                          fullWidth
                          sx={{ mb: 2 }}
                        />
                  </Box>
        
        
                  <Box  pt={2} display="flex">
                    <Box>  <Button variant="contained">  Login</Button></Box>
                
               <Box>  <Link to='/Login'> <Typography ml={5} pt={1}>Don't have account? Sign up here</Typography></Link> </Box>
                  </Box>
                  </form>
                </Box>
              </Grid>
     
            </Grid>
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
