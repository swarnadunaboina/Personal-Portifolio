import Layout from "./Layout/DashBoardLayouts";
import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
export default function About() {
  return (
    <Layout>
      <div className="heading"><h1>About</h1></div>
      <Divider variant="middle" sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'blue',
        width: '250px',
        justifySelf: 'center'
      }} />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            '& > :not(style)': {
              m: 1,
              width: 250,
              height: 250,
              marginBottom: '80px'
            },
          }}
        >
          <Paper elevation={0}>

            <img src={'images/image.jpg'} alt="A text describing the image" width="350px" height={350} />
          </Paper>
        </Box>
        <Box
          sx={{
            '& > :not(style)': {
              m: 1,
              width: 750,
              height: 400,
              marginLeft: '130px',
              marginTop: '130px'
            },
          }}
        >
          <Paper elevation={0}>
            <h2 className="fresher">Fresher</h2>
            <div className="about-container">
              <List
                sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
                aria-label="contacts"
              >
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon >
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>Birthday : </b>
                      <p>9 June 2001</p>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>Website : </b>
                      <a href="https://www.linkedin.com/in/swarna-dunaboina/">linkedin.com</a>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>Phone : </b>
                      <p>+91 9701209456</p>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>City : </b>
                      <p>Hyderabad</p>
                    </div>
                  </ListItemText>
                </ListItem>

              </List>
              <List
                sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper', marginRight: '60px' }}
                aria-label="contacts"
              >
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>Age : </b>
                      <p>23</p>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>PG : </b>
                      <p>Master of Computer Applications</p>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>UG : </b>
                      <p>Bachelar of Science</p>
                    </div>
                  </ListItemText>
                </ListItem>
                <ListItem disablePadding sx={{ marginTop: '20px' }}>
                  <ListItemIcon>
                    <ArrowForwardIosIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText>
                    <div className="about-content">
                      <b>Email: </b>
                      <p>swarnadunaboina@gmail.com</p>
                    </div>
                  </ListItemText>
                </ListItem>

              </List>

            </div>
          </Paper>
        </Box>
      </Box>
      <div className="heading"><h2>Skills</h2></div>
      <Divider variant="middle" sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'blue',
        width: '200px',
        justifySelf: 'center'
      }} />
      <Box sx={{display: 'flex',
          flexWrap: 'wrap','& > :not(style)': {
            m: 1,
            width: 500,
          }, justifyContent:'center',alignItems:'center'}}>
        <Box>
          <Typography>ReactJS</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={80} sx={{ width: 350 }} />
            <Typography>80%</Typography>
          </Stack>
        </Box>
        <Box spacing={4} sx={{ marginLeft: "150" }}>
          <Typography>JavaScript</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={75} sx={{ width: 350 }} />
            <Typography>75%</Typography>
          </Stack>
        </Box>
      </Box>
      <Box sx={{display: 'flex',
          flexWrap: 'wrap','& > :not(style)': {
            m: 1,
            width: 500,
          }, justifyContent:'center',alignItems:'center'}}>
        <Box>
          <Typography>NodJS</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={60} sx={{ width: 350 }} />
            <Typography>50%</Typography>
          </Stack>
        </Box>
        <Box spacing={4} >
          <Typography>HTML</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={60} sx={{ width: 350 }} />
            <Typography>60%</Typography>
          </Stack>
        </Box>
      </Box>
      <Box sx={{display: 'flex',
          flexWrap: 'wrap','& > :not(style)': {
            m: 1,
            width: 500,
          }, justifyContent:'center',alignItems:'center'}}>
        <Box>
          <Typography>CSS</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={60} sx={{ width: 350 }} />
            <Typography>60%</Typography>
          </Stack>
        </Box>
        <Box>
          <Typography>SQL</Typography>
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center', mb: 1 }}>
            <Slider aria-label="Volume" value={50} sx={{ width: 350 }} />
            <Typography>50%</Typography>
          </Stack>
        </Box>
      </Box>
    </Layout>
  );
}
