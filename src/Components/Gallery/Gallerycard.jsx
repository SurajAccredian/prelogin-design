import * as React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Container,
  Link,
} from "@mui/material";
const Gallerycard = ({ img, title, description, ownername, pagelink }) => {
  return (
    <Grid item lg={4} sm={12} md={6} xs={12} sx={{ mb: 4 }}>
      <Link
        target="_blank"
        href={pagelink}
        rel="noreferrer"
        sx={{ textDecoration: "none" }}
      >
        <Card sx={{ maxWidth:{lg:345,sm:395,md:395}, ml: { lg:3,sm:10,xs:0,md:3 } }}>
          <CardMedia
            component="img"
            height="184"
            image={img}
            alt="green iguana"
            sx={{objectFit:"unset"}}
          />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              {title}
            </Typography>
            <Typography
              variant="body2"
              color="text.dark"
              sx={{ height: "70px" }}
            >
              {description}
            </Typography>
            <Typography variant="body3" color="text.dark">
              {ownername}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </Grid>
  );
};

export default Gallerycard;
