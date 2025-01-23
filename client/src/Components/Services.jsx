import React from "react";
import Layout from "./Layout/DashBoardLayouts";
import Divider from '@mui/material/Divider';
const Services = () => {
  return (
    <Layout>
      <div className="heading"><h1>Services</h1></div>
      <Divider variant="middle" sx={{
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'blue',
        width: '250px',
        justifySelf: 'center'
      }} />
    </Layout>
  )
}
export default Services;