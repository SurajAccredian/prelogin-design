import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Unstable_Grid2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import "../../Assets/css/Whyinsaid/insaidtable.css";
import useStyles from '../../Assets/js/Whyinsaid/Whyinsaid';

function createData(name, calories, fat, carbs) {
  return { name, calories, fat, carbs };
}

const rows = [
  createData("Program", "", "", "carbs"),
  createData(
    "Choice of Programs (3/6/10/12/12+ months)",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    <CheckCircleIcon sx={{ color: "#8c8c8c" }} />
  ),
  createData(
    "Focus Areas: Data Science & Product Management",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData("Curriculum Updation", "Yes, every 3 months", "Once 1-2 years"),
  createData(
    "Project based learning",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData(
    "Customization of Program",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData("Faculty", "", "", "carbs"),
  createData(
    "Faculty panel made of India's most recognized & top ranked Data Science & PM academicians",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData(
    "Student Connect with leaders from firms like Accenture, Booz Allen Hamilton, Reliance Jio, Swiggy, Phonepe",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData("Networking & Career Growth", "", "", "carbs"),
  createData(
    "One month exclusive Career Assistance Program",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData(
    "Connect with professional from 300+ top companies",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    <CheckCircleIcon sx={{ color: "#8c8c8c" }} />
  ),
  createData(
    "IIT/IIM/BITS Pilani/NITs alumni in program",
    "Yes,10% of batch",
    "---"
  ),
  createData(
    "Students with VP, Director, SVP, and CXO designation",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData("What's More", "", "", "carbs"),
  createData(
    "One of India's biggest Data Science & PM institutions",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData(
    "Flexibility in the payment options",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    <CheckCircleIcon sx={{ color: "#8c8c8c" }} />
  ),
  createData(
    "Scholarships",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
  createData(
    "Industry specialization certification (Healthcare ,BFSI, Retail, Telecom for Data Science",
    <CheckCircleIcon sx={{ color: "#007bff" }} />,
    "---"
  ),
];

export default function WhyinsaidSectionOne() {
  const classes = useStyles();
  const [itemsToShow, setItemsToShow] = useState(6);
  const showmore = () => {
    setItemsToShow(rows.length);
  };

  const showless = () => {
    setItemsToShow(6);
  };
  return (
    <>
    <Container fixed>
        
      <Box>
        <Grid item lg={12} container>
          <Grid item lg={12} xs={12}>
            <Typography
              variant="h3"
              component="div"
              sx={{ mt: 2, mb: 4, fontWeight: "bold" }}
              className={classes.reasons}
            >
              15 Reasons to Start Now - Full Comparison
            </Typography>
          </Grid>
        </Grid>
      </Box>
      <TableContainer component={Paper} sx={{maxWidth:"95%"}}>
        <Table sx={{ border: "none",boxShadow:'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;', }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell className={classes.tbalehadding} sx={{ width: "39%" }}>
                Program Advantage
              </TableCell>
              <TableCell
                align="center"
                className={classes.tbalehadding}
                sx={{
                  color: "#008ae6",
                  backgroundColor: "#e6f5ff",
                  width: "21%",
                  border: "none",
                }}
              >
                Accredian
              </TableCell>
              <TableCell
                align="center"
                className={classes.tbalehadding}
                sx={{ width: "20%" }}
              >
                Others
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.slice(0, itemsToShow).map((row) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell
                  component="th"
                  scope="row"
                  sx={{ fontWeight: "bold", fontSzie: "15px" }}
                  className={row.carbs}
                >
                  {row.name}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: "#e6f5ff", border: "none" }}
                >
                  {row.calories}
                </TableCell>
                <TableCell align="center">{row.fat}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Grid item lg={12} xs={12} sx={{ my: 4 }}>
        <center>
          {itemsToShow === 6 ? (
            <Button
              onClick={showmore}
              variant="contained"
              sx={{
                textTransform: "capitalize",
                backgroundColor: "#007bff !important",
              }}
            >
              View More Advantages{" "}
            </Button>
          ) : (
            <Button
              onClick={showless}
              variant="contained"
              sx={{
                textTransform: "capitalize",
                backgroundColor: "#007bff !important",
              }}
            >
              View less
            </Button>
          )}
        </center>
      </Grid>
    </Container>

    </>
  );
}
