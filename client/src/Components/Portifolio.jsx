import React from "react";
import Layout from "./Layout/DashBoardLayouts";
import Divider from '@mui/material/Divider';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box } from "@mui/material";
import { Card } from "@mui/material";
import CardMedia from '@mui/material/CardMedia';
const Portifolio = () => {
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Layout>
      <div className="heading"><h1>Portifolio</h1></div>
      <Divider variant="middle" sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'blue',
        width: '250px',
        justifySelf: 'center'
      }} />
      <Box sx={{ width: '100%', typography: 'body1', marginTop: '50px', height: '100%', }}>
        <TabContext value={value} >
          <Box sx={{ flexGrow: 1, rowGap: 20, columnGap: 20 }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example" sx={{ borderBottom: 'none' }} centered>
              <Tab label="All" value="1" sx={{ backgroundColor: '#38D2D2', borderRadius: "1.5rem", borderBottom: 'none', borderColor: "secondary" }} />
              <Tab label="Form" value="2" sx={{ backgroundColor: '#38D2D2', marginLeft: '15px', borderRadius: "1.5rem", borderBottom: 'none', borderColor: "secondary" }} />
              <Tab label="App" value="3" sx={{ backgroundColor: '#38D2D2', marginLeft: '15px', borderRadius: "1.5rem", borderBottom: 'none', borderColor: "secondary" }} />
            </TabList>
          </Box>
          <TabPanel value="1">
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }} >
                <CardMedia component="img"
                  image="images/Login-Page.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/SignUp-Page.jpeg"
                  alt="Paella dish" />
              </Card>
            </Box>
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 500, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Cart-DashBoard.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 500 }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Products-Page.jpeg"
                  alt="Paella dish" />
              </Card>

            </Box>
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 500, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/SingleProduct-Page.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 550, maxHeight: 650 }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Calculator.jpeg"
                  alt="Paella dish" />
              </Card>
              
            </Box>
            <Box sx={{ display: "flex", marginTop: "20px" }}>
            <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Survey-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              
            <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Login-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 650 }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Registration-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              </Box>
              <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 750, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Login.jpeg"
                  alt="Paella dish" />
              </Card>
              
              <Card sx={{ maxWidth: 650, maxHeight: 750, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/SignUp-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              </Box>
           
          </TabPanel>
          <TabPanel value="2">
          <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 850, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Login-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 850, maxHeight: 650,marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Registration-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Survey-Form.jpeg"
                  alt="Paella dish" />
              </Card>
            </Box>
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 750, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Login.jpeg"
                  alt="Paella dish" />
              </Card>

              <Card sx={{ maxWidth: 650, maxHeight: 750, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/SignUp-Form.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 550, maxHeight: 650 ,marginRight: "10px"}}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Calculator.jpeg"
                  alt="Paella dish" />
              </Card>
            </Box>
          </TabPanel>
          <TabPanel value="3">
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }} >
                <CardMedia component="img"
                  image="images/Login-Page.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 650, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/SignUp-Page.jpeg"
                  alt="Paella dish" />
              </Card>
            </Box>
            <Box sx={{ display: "flex", marginTop: "20px" }}>
              <Card sx={{ maxWidth: 650, maxHeight: 500, marginRight: "10px" }}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Cart-DashBoard.jpeg"
                  alt="Paella dish" />
              </Card>
              <Card sx={{ maxWidth: 650, maxHeight: 500, marginRight: "10px"}}>
                <CardMedia component="img"
                  // height="194"
                  image="images/Products-Page.jpeg"
                  alt="Paella dish" />
              </Card>
              <Box sx={{ display: "flex", marginTop: "20px" }}>
                <Card sx={{ maxWidth: 650, maxHeight: 500, marginRight: "10px" }}>
                  <CardMedia component="img"
                    // height="194"
                    image="images/SingleProduct-Page.jpeg"
                    alt="Paella dish" />
                </Card>
              </Box>
            </Box>
          </TabPanel>
        </TabContext>
      </Box>
    </Layout>

  )
}
export default Portifolio;