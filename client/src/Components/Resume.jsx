import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import Layout from "./Layout/DashBoardLayouts";
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
const Resume = () => {
  return (
    <Layout>
      <div className="heading"><h1>Resume</h1></div>
      <Divider variant="middle" sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'blue',
        width: '250px',
        justifySelf: 'center'
      }} />
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 600,
            height: 500,
            marginLeft: '50px',
            marginTop: '30px',
          },
        }}
      >
        <Paper elevation={0} >
          <Timeline sx={{
            [`& .${timelineItemClasses.root}:before`]: {
              flex: 0,
              padding: '0px',
            },
          }}
          >
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <header><h2>Summary</h2></header>
                <Typography>
                  Passionate and highly motivated front-end developer with hands-on experience in building dynamic and responsive
                  web applications using React.js. Proficient in modern JavaScript frameworks, HTML, and CSS, with a strong
                  understanding of component-based architecture and state management.
                </Typography>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <header><h2>Education</h2></header>
                <div>
                  <h4>Master of Computer Applications</h4>
                  <h5>Feb 2022 - May 2024</h5>
                  <p>Bonam Venkata Chalamayya Institute of Technology and Science</p>
                </div>
                <div>
                  <h4>Bachelar of Science</h4>
                  <h5>June 2018 - Aug 2021</h5>
                  <p>ASN Degree College for Women</p>
                </div>
                <div>
                  <h4>Secondary Education</h4>
                  <h5>June 2016 - March 2018</h5>
                  <p>Siddartha Junior College</p>
                </div>
              </TimelineContent>
            </TimelineItem>
          </Timeline >
        </Paper>

        <Paper elevation={0} >
          <Timeline sx={{
            [`& .${timelineItemClasses.root}:before`]: {
              flex: 0,
              padding: '0px',
            },
          }}>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <header><h2>Projects</h2></header>
                <h4>Online Admission Management System</h4>
                <h5>Dec 2023 - May 2024</h5>
                <Box >
                  <Typography>The student registration procedure is easily managed by educational institutions thanks to the admission management system, a computerized tool. It enables admission teams to digitally collect paperwork, verify applicants' eligibility, and take inquiries from students. Additionally, the admission management system enables applicants to submit papers, pay fees, check the progress of their applications, and apply online.</Typography>
                </Box>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot variant="outlined" color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <h4>Shopping Cart</h4>
                <h5>July 2024 - Sep 2024</h5>
                <Box >
                  <Typography>The student registration procedure is easily managed by educational institutions thanks to the admission management system, a computerized tool. It enables admission teams to digitally collect paperwork, verify applicants' eligibility, and take inquiries from students. Additionally, the admission management system enables applicants to submit papers, pay fees, check the progress of their applications, and apply online.</Typography>
                </Box>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </Paper>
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
  )
}
export default Resume;