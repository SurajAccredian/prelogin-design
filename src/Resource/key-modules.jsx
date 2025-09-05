import React, { useEffect, useState } from "react";
import { Grid, Typography, Box, Container, CardMedia } from "@mui/material";

import Testingnavbar from "../Components/Navbar/testinnav";
import "../Assets/css/resource.css";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import { Datakeymodules } from "../data/keymodulesdata";
import {
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";
import Footer from "../Components/Footer/Footer";
function Keymodule() {

  let navigate = useNavigate();
  const [data, setData] = useState();
  const { id } = useParams();

  useEffect(() => {
    let ans = Datakeymodules.filter((obj) => {
      return obj.id == id;
    });
    //console.log(ans);
    setData(ans);
  }, [id]);

  useEffect(() => {
    localStorage.removeItem("pagelink");
    localStorage.removeItem("youtublink");
    localStorage.removeItem("downloadlink");
    localStorage.removeItem("programname");
  }, []);

  const handlekey = (keyinfo) => {
    localStorage.setItem("pagelink", keyinfo.programpagelink);
    localStorage.setItem("youtublink", keyinfo.youtublink);
    localStorage.setItem("downloadlink", keyinfo.modulelink);
    localStorage.setItem("programname", keyinfo.programname);
    navigate("/resource-callback");
  };
  return (
    <>
      <Testingnavbar />
      <Box
      >
        {data &&
          data.map((keydata, index) => (
            <>
              <Box
                key={`up_${index}`}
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
                    sx={{ pt: { lg: 5 }, pb: { lg: 5 } }}
                  >
                    <Grid xl={6} lg={6} sm={12} md={7} xs={12} sx={{ pt: { lg: 5, sm: 5, xs: 5 } }}>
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
                              sm: "45px",
                              md: "48px",
                              xs: "40px",
                            },
                            fontFamily: "Poppins !important",
                            fontWeight: "bold",
                            color: "#000",
                            lineHeight: "1",
                            marginBottom: "0px !important",
                          }}
                        >
                          Download the{" "}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: {
                              xl: "78px",
                              lg: "78px",
                              sm: "67px",
                              md: "67px",
                              xs: "40px",
                            },
                            fontFamily: "Poppins !important",
                            fontWeight: "bold",
                            color: "#2a22c8",
                            lineHeight: "1",
                            marginBottom: { lg: "12px !important", xs: "10px !important", sm: "12px !important", md: "12px !important" }
                          }}
                        >
                          Key Modules{" "}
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
                          to unlock the program curriculum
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
                          Follow these step-by-step <b>Key Modules</b> and
                          detailed checklists to set yourself up for
                          successfully achieving your goals and gaining relevant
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
              <Box key={`down_${index}`}>
                <Container fixed sx={{ p: 0 }}>
                  <Grid
                    lg={12}
                    xl={12}
                    sm={12}
                    md={12}
                    container
                    sx={{ pt: 5 }}
                  >
                    {keydata.cardinfo &&
                      keydata.cardinfo.map((keyinfo, index) => (
                        <Grid
                          key={index}
                          xl={4}
                          lg={4}
                          sm={6}
                          md={6}
                          xs={12}
                          sx={{ mb: 4, px: 2 }}
                        >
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
                              <Box className="Card__V3_pointersSection__QAWOO">
                                <Box className="Card__V3_eachPointerContainer__m1dnV">
                                  <CardMedia
                                    component="img"
                                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/clock.webp"
                                    alt="xlri"
                                    sx={{
                                      objectFit: "unset",
                                      height: "16px",
                                      width: "16px",
                                      mt: 0.5,
                                    }}
                                  />
                                  <Box className="Card__V3_pointerLabel__s2g6c">
                                    {keyinfo.time}
                                  </Box>
                                </Box>
                                <Box className="Card__V3_eachPointerContainer__m1dnV">
                                  <CardMedia
                                    component="img"
                                    image="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/people.webp"
                                    alt="xlri"
                                    sx={{
                                      objectFit: "unset",
                                      height: "16px",
                                      width: "16px",
                                      mt: 0.5,
                                    }}
                                  />
                                  <Box className="Card__V3_pointerLabel__s2g6c">
                                    Online Instructor Led Classes
                                  </Box>
                                </Box>
                              </Box>
                              <Box className="Card__V3_viewCta__62BZ_">
                                <Box className="Card__V3_viewCta__syllabusCta__okTSo">
                                  <Box
                                    className="Card__V3_viewCta__syllabusCta__syllabusText___DxWV"
                                    onClick={() => handlekey(keyinfo)}
                                  >
                                    <Box>
                                      <SaveAltIcon sx={{ fontSize: "20px" }} />
                                    </Box>{" "}
                                    <Box
                                      sx={{
                                        ml: {
                                          xl: 2,
                                          lg: 2,
                                          md: 2,
                                          xs: 2,
                                          sm: 0,
                                        },
                                        pt: {
                                          xs: 0.2,
                                          sm: 0,
                                          md: 0,
                                          lg: 0,
                                          xl: 0,
                                        },
                                      }}
                                    >
                                      DOWNLOAD
                                    </Box>
                                  </Box>
                                </Box>
                                <Link
                                  to={keyinfo.programpagelink}
                                  className="Card__V3_ctaText__EhpMk"
                                >
                                  VIEW PROGRAM
                                </Link>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>
                      ))}
                  </Grid>
                </Container>
              </Box >
            </>
          ))}
      </Box >
      <Footer />
    </>
  );
}
export default Keymodule;
