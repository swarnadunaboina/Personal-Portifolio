import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import { Link } from 'react-router-dom';
import '../Styles/App.css'

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar position="static" sx={{ bgcolor:"dimgray" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            color={'goldenrod'}
            variant="h6"
            noWrap
            component="div"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            SWARNA DUNABOINA
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' }, color: 'inherit',
                textDecoration: 'none'
              }}               
            >
              <MenuItem ><Link to="../" className='menuItem'>Home</Link></MenuItem>
              <MenuItem ><Link to="../about" className='menuItem'>About</Link></MenuItem>
              <MenuItem><Link to="../resume" className='menuItem'>Resume</Link></MenuItem>
              <MenuItem> <Link to="../portifolio" className='menuItem'>Portifolio</Link></MenuItem>
              {/* <MenuItem><Link to="../services" className='menuItem'>Services</Link></MenuItem> */}
              <MenuItem> <Link to="../contact" className='menuItem'>Contact</Link></MenuItem>
            </Menu>
          </Box>
          <Typography
            color={'goldenrod'}
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.2rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            SWARNA DUNABOINA
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            <ul className='navigation-menu'>
              <li><Link to="../">Home</Link></li>
              <li><Link to="../about">About</Link></li>
              <li><Link to="../resume">Resume</Link></li>
              <li><Link to="../portifolio">Portifolio</Link></li>
              {/* <li><Link to="../services">Services</Link></li> */}
              <li><Link to="../contact">Contact</Link></li>
            </ul>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default ResponsiveAppBar;
