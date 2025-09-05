import React, { useEffect, useRef, useState } from "react";
import {
  Grid,
  Typography,
  Box,
  Container,
  CardMedia,

} from "@mui/material";

import Testingnavbar from "../Components/Navbar/testinnav";
import "../Assets/css/resource.css";
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { Dataebook } from "../data/ebook";
import { useParams, useSearchParams, useLocation, useNavigate, Link } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
function Ebook() {
  let navigate = useNavigate();
  const app = localStorage.getItem("user_id");
  const [data, setData] = useState();
  const { id } = useParams();
  //   useEffect(() => {
  //     let ans = Datafactsheet.filter((obj) => {
  //       return obj.id == id;

  //     });
  //     //console.log(ans);
  //     setData(ans);

  //   }, [id]);
  useEffect(() => {
    localStorage.removeItem("pagelink");
    localStorage.removeItem("youtublink");
    localStorage.removeItem("downloadlink");
    localStorage.removeItem("programname");

  }, []);
  const handlekey = (pagelink, youtublink, downloadlink, programname) => {
    localStorage.setItem("pagelink", pagelink);
    localStorage.setItem("youtublink", youtublink);
    localStorage.setItem("downloadlink", downloadlink);
    localStorage.setItem("programname", programname);
    navigate("/resource-callback");
  };
  return (
    <>
      <Testingnavbar />
      <Box
      // sx={{
      //   pt: app
      //     ? { lg: 2, sm: 2, md: 2, xs: 3 }
      //     : { lg: 8, sm: 8, md: 8, xs: 10 },
      //   mt: app
      //     ? { lg: 0, sm: 0, md: 0, xs: 0 }
      //     : { lg: 0, sm: 0, md: 0, xs: 0 },         
      // }}
      >
        {Dataebook &&
          Dataebook.map((keydata) => (
            <>
              <Box
                sx={{
                  backgroundImage:
                    "url(https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Resource/rbg.webp)",
                }}
              >
                <Container fixed>
                  <Grid
                    lg={12}
                    xl={12}
                    sm={12}
                    md={12}
                    container
                    sx={{ pt: { lg: 5, md: 4, sm: 4 }, pb: { lg: 5 } }}
                  >
                    <Grid xl={6} lg={6} sm={12} md={7} xs={12} sx={{ pt: { lg: 5, sm: 2 } }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          sx={{
                            fontSize: "18px",
                            fontFamily: "Poppins !important",
                            fontWeight: "300 !important",
                            color: "#737373",
                            marginBottom: "0px !important",
                          }}
                        >
                          Free Resources
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 6 }}>
                        <Typography
                          sx={{
                            fontSize: {
                              xl: "40px",
                              lg: "40px",
                              sm: "40px",
                              md: "40px",
                              xs: "40px",
                            },
                            fontFamily: "Poppins !important",
                            fontWeight: "bold",
                            color: "#000",
                            lineHeight: "1",
                            marginBottom: "0px !important",
                          }}
                        >
                          Download our{" "}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: {
                              xl: "78px",
                              lg: "78px",
                              sm: "67px",
                              md: "67px",
                              xs: "67px",
                            },
                            fontFamily: "Poppins !important",
                            fontWeight: "bold",
                            color: "#2a22c8",
                            lineHeight: "1",
                            marginBottom: "4px !important",
                          }}
                        >
                          E-Books{" "}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: {
                              xl: "35px",
                              lg: "35px",
                              sm: "35px",
                              md: "35px",
                              xs: "35px",
                            },
                            fontFamily: "Poppins !important",
                            fontWeight: "bold",
                            color: "#000",
                            lineHeight: "1",
                            marginBottom: "0px !important",
                          }}
                        >
                          to enlighten yourself now
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontSize: "16px",
                            fontFamily: "Poppins !important",
                            color: "#000",
                          }}
                        >
                          Follow these step-by-step <b>E-Books</b> and
                          detailed checklists to set yourself up for
                          successfully achieving your goals and gain relevant
                          information to help you upskill.
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid
                      xl={6}
                      lg={6}
                      sm={6}
                      md={5}
                      xs={12}
                      sx={{
                        display: {
                          lg: "block",
                          md: "block",
                          sm: "none",
                          xs: "none",
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={keydata.bannerimag}
                        alt="xlri"
                        sx={{
                          objectFit: "unset",
                          display: "flex",
                          justifyContent: "center",
                          width: "100%",
                          ml: 3,
                          mt: { md: 5 },
                        }}
                      />
                    </Grid>
                  </Grid>
                </Container>
              </Box>
              <Box sx={{ minHeight: { md: "60vh" } }}>
                <Container fixed sx={{ p: 0 }}>
                  <Grid lg={12} xl={12} sm={12} md={12} container sx={{ pt: 5 }}>
                    {keydata.cardinfo &&
                      keydata.cardinfo.map((keyinfo) => (
                        <Grid xl={4} lg={4} sm={6} md={6} xs={12} sx={{ mb: 4, px: 2 }}>
                          <Box className="Card__V3_cardContainer__ZkixJ">
                            <Box className="Card__V3_ribbonContainer__wqJfc">
                              <Box className="Card__V3_ribbonText__KAc05">
                                Integrated with GenAI modules
                              </Box>
                            </Box>
                            <CardMedia
                              component="img"
                              image={keyinfo.programimage}
                              alt="xlri"
                              sx={{
                                objectFit: "unset",
                                height: "219px",
                                borderTopLeftRadius: "9px",
                                borderTopRightRadius: "9px",
                              }}
                            />
                            <Box className="Card__V3_exceptImageContainer__WHeGL">
                              <Box className="Card__V3_universityContainer__0luyg">
                                <CardMedia
                                  component="img"
                                  image={keyinfo.logo}
                                  alt="xlri"
                                  sx={{
                                    objectFit: "unset",
                                    height: "48px",
                                    width: "59px",
                                  }}
                                />
                                <Box className="Card__V3_univLabel__ipdFt">
                                  {keyinfo.shortname}
                                </Box>
                              </Box>
                              <Typography className="Card__V3_courseTitle__iZ0oT">
                                {keyinfo.programname}
                              </Typography>
                              {/* <Box className="Card__V3_pointersSection__QAWOO">
                    <Box className="Card__V3_eachPointerContainer__m1dnV">
                      <CardMedia
                        component="img"
                        image="https://accredian.com/wp-content/uploads/2023/09/clock.png"
                        alt="xlri"
                        sx={{
                          objectFit: "unset",
                           height:"16px",
                        width:"16px",
                        mt:0.5,
                        }}
                      />
                      <Box className="Card__V3_pointerLabel__s2g6c">
                      {keyinfo.time}
                      </Box>
                    </Box>
                    <Box className="Card__V3_eachPointerContainer__m1dnV">
                      <CardMedia
                        component="img"
                        image="https://accredian.com/wp-content/uploads/2023/09/people.png"
                        alt="xlri"
                        sx={{
                          objectFit: "unset",
                          height:"16px",
                          width:"16px",
                          mt:0.5,
                        }}
                      />
                      <Box className="Card__V3_pointerLabel__s2g6c">
                        Online Instructor Led Classes
                      </Box>
                    </Box>
                  </Box> */}
                              <Box className="Card__V3_viewCta__62BZ_">
                                <Box className="Card__V3_viewCta__syllabusCta__okTSo">
                                  <Box className="Card__V3_viewCta__syllabusCta__syllabusText___DxWV" onClick={() => { handlekey(keyinfo.programpagelink, keyinfo.youtublink, keyinfo.modulelink, keyinfo.programname) }}>
                                    <Box><SaveAltIcon sx={{ fontSize: "20px" }} /></Box> <Box sx={{ ml: { xl: 2, lg: 2, md: 2, xs: 2, sm: 0 }, pt: { xs: 0.2, sm: 0, md: 0, lg: 0, xl: 0 } }}>DOWNLOAD</Box>
                                  </Box>
                                </Box>

                              </Box>
                            </Box>
                          </Box>
                        </Grid>
                      ))}
                  </Grid>
                </Container>
              </Box>
            </>
          ))}

      </Box>
      <Footer />
    </>
  );
}
export default Ebook;
