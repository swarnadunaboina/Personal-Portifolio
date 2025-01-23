import React from "react";
import Layout from "./Layout/DashBoardLayouts";
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Swal from 'sweetalert2'
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
const Contact = () => {
    const onSubmit = async (event) => {
        console.log("details")
        event.preventDefault();
        const formData = new FormData(event.target);
        console.log("formdata", formData)
        formData.append("access_key", "9aebd90a-db4d-424c-b81b-d5b220074c81");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            Swal.fire({
                title: "Success!",
                text: "You success fully send Message!",
                icon: "success"
            });

        }
    }
    return (
        <Layout>
            <div className="heading"><h1>Contact</h1></div>
            <Divider variant="middle" sx={{
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'blue',
                width: '250px',
                justifySelf: 'center'
            }} />
            <form onSubmit={onSubmit}>
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        '& > :not(style)': {
                            m: 1,
                            width: 450,
                            height: 450,
                        },
                        alignItems: 'center',
                        marginLeft: '230px',
                        marginTop: '40px',
                        marginBottom: '40px',

                        my: 3,
                        "& svg": {
                            fontSize: "40px",
                            cursor: "pointer",
                            mr: 2,
                        },
                        "& svg:hover": {
                            color: "cadetblue",
                            transform: "translateX(5px)",
                            transition: "all 400ms",
                        },

                    }}
                >
                    <Paper elevation={3}>
                        <div className="address" >
                            <div className="circle">< PlaceOutlinedIcon sx={{ marginLeft: '5px', marginTop: '5px' }} /></div>
                            <div className="contact-details">
                                <h3>Address </h3>
                                <p>Andhra Pradesh</p>
                            </div>
                        </div>
                        <div className="address">
                            <div className="circle"><CallOutlinedIcon sx={{ marginLeft: '5px', marginTop: '5px' }} /></div>
                            <div className="contact-details">
                                <h3>Call Us </h3>
                                <p>+91 9701209456</p>
                            </div>
                        </div>
                        <div className="address">
                            <div className="circle"><MailOutlineOutlinedIcon sx={{ marginLeft: '5px', marginTop: '5px' }} /></div>
                            <div className="contact-details">
                                <h3>Email Us </h3>
                                <p>swarnadunaboina@gmail.com</p>
                            </div>
                        </div>
                    </Paper>
                    <Paper elevation={3} className="contact">
                        <div className="in" id="nameemail">
                            <input id="name" type="text" placeholder="Your Name" name="yourname" required maxLength={25} />
                            <input id="email" type="email" placeholder=" Your Email" name="youremail" required />
                        </div>
                        <div className="in">
                            <input id="subject" type="text" placeholder="Subject" name="subject" required />
                        </div>
                        <div className="in">
                            <textarea id="message" type="text" placeholder="Massage here" name="message" required />
                        </div>
                        <div >
                            <input type="submit" className="submit" placeholder="Send Message" required />
                        </div>
                    </Paper>
                </Box>
            </form>
        </Layout>

    )
}
export default Contact;