import React, { useEffect, useState } from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Testingnavbar from "../Navbar/testinnav";
import Footer from "../Footer/Footer";
import Gallerycard from "./Gallerycard";
// import { Gallerycarddata } from '../../data/Gallerycarddata';
import axios from "axios";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Container,
} from "@mui/material";
const label = { inputProps: { "aria-label": "Checkbox demo" } };
const gallerycategory = [
  { category: "EDA", genre: "EDA" },
  { category: "Python Automations", genre: "PA" },
  { category: "R Automations", genre: "RA" },
  { category: "Machine Learning (Python/R)", genre: "ML" },
  { category: "Artificial Intelligence", genre: "AI" },
  { category: "Dashboard", genre: "Dashboard" },
];
export default function Gallery() {
  // const [data, setData] = useState([]);
  const [genre, setGenre] = useState([]);
  // const [skipCount, setSkipCount] = useState(true);
  const [filteredGenre, setFilteredGenre] = useState([]);

  const handleChange = (e) => {
    if (e.target.checked) {
      setGenre([...genre, e.target.value]);
    } else {
      setGenre(genre.filter((id) => id !== e.target.value));
    }
  };

  useEffect(() => {
    // console.log("called")
    // if (skipCount) setSkipCount(false);
    // if (!skipCount){
    axios.post(`${process.env.REACT_APP_API_ENDPOINT_NODE_PRODUCTION_DASHBOARD}/fetchgalleryprojects`).then((result) => {
      if (genre.length === 0) {
        setFilteredGenre(result.data);
      } else {
        setFilteredGenre(
          result.data.filter((gallerycategory) =>
            genre.some((category) =>
              [gallerycategory.genre].flat().includes(category)
            )
          )
        );
      }
    });
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });


  }, [genre]);

  return (
    <>
      <Testingnavbar />
      <Box >
        <Box
          sx={{
            backgroundImage:
              "linear-gradient(to right,rgb(7 41 77 / 80%),rgb(7 41 77 / 80%)),url(https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/program-page-banner-image/gallery-page-banner1.webp)",
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontSize: "52px",
              fontWeight: "bold",
              py: 5,
              ml: 11,
              marginBottom: "0rem !important",
            }}
          >
            Project Gallery
          </Typography>
        </Box>
        <Box sx={{ backgroundColor: "#edf0f2" }}>
          <Container fixed>
            <Box sx={{ pt: { lg: 8, xs: 2 } }}>
              <Grid item lg={12} container>
                <Grid item lg={2.5} xs={12} sx={{ mt: 3 }}>
                  <Box
                    sx={{
                      position: "-webkit-sticky",
                      position: "sticky",
                      width: { lg: "262px" },
                      top: "135px",
                      left: { lg: "40px" },
                      mb: 3
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "20px",
                        marginBottom: "0.5rem !important",
                      }}
                    >
                      Project Categories
                    </Typography>
                    <Paper elevation={3}>
                      <FormGroup sx={{ p: 1 }}>
                        {gallerycategory.map((gallerycategory) => (
                          <FormControlLabel
                            control={<Checkbox onChange={handleChange} />}
                            label={
                              <Typography
                                sx={{
                                  fontSize: "14.8px",
                                  marginBottom: "0.1rem !important",
                                  width: "233px",
                                }}
                              >
                                {gallerycategory.category}
                              </Typography>
                            }
                            value={gallerycategory.genre}
                          />
                        ))}
                      </FormGroup>
                    </Paper>
                  </Box>
                </Grid>
                <Grid item lg={9} xs={12} sx={{ ml: { lg: 3 } }}>
                  <Grid item lg={12} container>
                    {filteredGenre.map((gallerycategory) => (
                      <Gallerycard
                        img={gallerycategory.img_url}
                        title={gallerycategory.title}
                        description={gallerycategory.description}
                        ownername={gallerycategory.ownername}
                        pagelink={gallerycategory.pagelink}
                      />
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>
      </Box>

      <Footer />
    </>
  );
}
