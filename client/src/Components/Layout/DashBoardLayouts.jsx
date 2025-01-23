import React from "react";
import ResponsiveAppBar from "../Header";
import Footer from "../Footer";
import Home from "../Home";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
const Layout = ({ children }) => {
    if (!children) {
        return <>
            <div className="body">
                <div><ResponsiveAppBar /></div>
                <main >
                    <Box sx={{ overflowX: 'hidden', overflowY: 'hidden' }}>
                        <Stack>
                            <Item><Home /></Item>
                        </Stack>
                    </Box>
                </main>
                <div><Footer /></div>
            </div>
        </>
    }
    else {
        return <>
            <div className="body">
                <div> <ResponsiveAppBar /></div>
                <main >
                    <Box sx={{ overflowX: 'hidden', overflowY: 'hidden' }}>
                        <Stack>
                            <Item >{children}</Item>
                        </Stack>
                    </Box>
                </main>
                <div><Footer /></div>
            </div>
        </>
    }
}
export default Layout;