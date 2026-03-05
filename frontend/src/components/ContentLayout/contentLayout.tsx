import React, { useEffect, useState } from 'react';
import {
    AppBar,
    Box,
    Drawer,
    IconButton,
    List,
    Popover,
    Toolbar,
    Tooltip,
    Typography
} from '@mui/material';
import { mainListItems } from './listItemsPage';
import { MenuItem } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useLocation, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
    childrenStyles,
    dropIcons,
    typographyHeaderUserStyles,
    userButtonStyles,
    menuItemStyles,
    mainContentStyles,
    iconButtonStyles,
    userInnerButtonStyles
} from './styles';
import NotificationsIcon from '@mui/icons-material/Notifications';
import logo from '../../assets/Order_Track_Logo.png';

interface Props {
    children: React.ReactNode;
}

const ContentLayout: React.FC<Props> = ({ children }) => {
    const [activeLink, setActiveLink] = useState<string>('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [notificationAnchorEl, setNotificationAnchorEl] = useState<any>(null);
    const [searchAnchorEl, setSearchAnchorEl] = useState<any>(null);
    const [sidebarToggle, setSidebarToggle] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    // useEffect(() => {
    //     localStorage.setItem('sidebarToggle', sidebarToggle.toString());
    // }, [sidebarToggle]);
    const togglesidebar = () => setSidebarToggle(!sidebarToggle);

    const toggleDropdown = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
        setDropdownOpen(!dropdownOpen);
    };
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('')

    useEffect(() => {
        const storedUsername = localStorage.getItem('username');
        const storedEmail = localStorage.getItem('email');
        if (storedUsername) {
            setUsername(storedUsername);
        }
        if (storedEmail) {
            setEmail(storedEmail);
        }
    }, []);

    const [logDrawerOpen, setLogDrawerOpen] = useState(false);
    const handleLogDrawerToggle = () => {
        setLogDrawerOpen(!logDrawerOpen);
    };

    useEffect(() => {
        setActiveLink(location.pathname);
    }, [location]);

    const logOutAction = () => {
        localStorage.clear();
        setAnchorEl(null);
        navigate('/');
    }
    // const handleClick = () => {
    //     navigate('/setting');
    // }
    const User = username.charAt(0).toUpperCase();
    // const isHomePage = location.pathname === '/dashboard';

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    const handleItemClick = (link: string) => {
        setActiveLink(link);
    };

    return (
        <div className={`app ${sidebarToggle ? "toggled" : ""}`} style={{ position: "relative" }}>
            <AppBar
                className="AppBar-top"
                sx={{
                    width: '100%',
                    height: '70px',
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    zIndex: 1201,
                    background: '#e3ecff',
                    paddingRight: '0 !important',
                    boxShadow: 'none',
                }}
            >
                <Toolbar sx={{ pr: '12px !important', pl: '12px !important' }}>
                    <Box
                        display="flex"
                        alignItems="center"
                        sx={{ marginBottom: '10px' }}
                        component={RouterLink}
                        to="/dashboard"
                        onClick={() => handleItemClick('/dashboard')}
                    >
                        <Box
                            component="img"
                            src={logo}
                            alt="Order Tracking System Logo"
                            sx={{
                                width: 170,
                                marginTop: 2,
                                marginRight: 0,
                                marginBottom: 0,
                            }}
                        />
                        {/* <Typography variant="h6" sx={{ ml: 1, fontWeight: 600, fontSize: '1.2rem' }}>Order Tracking System</Typography> */}
                    </Box>

                    
                    <div style={{ position: 'absolute', right: '1rem' }}>
                        <Typography component="h4" variant="h6"
                            color="inherit" noWrap
                            sx={typographyHeaderUserStyles}
                        >

                            <IconButton onClick={toggleDropdown} color="inherit" sx={userButtonStyles}>
                                {User}
                            </IconButton>
                        </Typography>
                        <Popover
                            id={id}
                            open={open}
                            anchorEl={anchorEl}
                            onClose={handlePopoverClose}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            sx={{
                                padding: '1rem'
                            }}
                        >
                            <Box sx={{ padding: 2, textAlign: 'center' }}>
                                <Typography color="inherit" sx={userInnerButtonStyles}>
                                    {User}
                                </Typography>
                                <Typography variant="h6" color="inherit" sx={{ marginTop: '0.5rem', fontWeight: 'bold', fontSize: '12px', textTransform: 'capitalize' }}>
                                    {username}
                                </Typography>
                                <Typography variant="body2" color="inherit">
                                    {email}
                                </Typography>
                            </Box>
                            <MenuItem sx={menuItemStyles} onClick={logOutAction}>
                                <LogoutIcon sx={dropIcons} />
                                Sign Out
                            </MenuItem>
                        </Popover>
                    </div>
                </Toolbar>
            </AppBar>
            <div className="main" style={{ display: 'flex', flexDirection: 'row', paddingRight: '0rem', marginTop: '4.3rem' }}>
                <Box className="sidebar"
                    sx={{
                        width: sidebarToggle ? '0px' : '200px',
                        transition: 'width 255ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                        mt: 5
                    }} >
                    <Drawer
                        variant="permanent"
                        className='sidebar-header'
                        ModalProps={{
                            keepMounted: true,
                        }}
                        sx={{
                            width: sidebarToggle ? '0px' : '200px',
                            flexShrink: 0,
                            zIndex: 1302,
                            [`& .MuiDrawer-paper`]: {
                                width: sidebarToggle ? '0px' : '200px',
                                boxSizing: 'border-box',
                                top: '70px',
                                border: 'none',
                                height: 'calc(100vh - 70px)',
                                backgroundColor: '#e3ecff',
                                transition: 'width 300ms ease, opacity 300ms ease, transform 300ms ease',
                                transform: sidebarToggle ? 'translateX(-1px)' : 'translateX(0)',
                            }
                        }}
                    >
                        <List component="nav"
                            sx={{
                                paddingTop: '0',
                                marginTop: '23px',
                                height: 'calc(100vh - 115px)',
                                overflowY: 'auto',
                                overflowX: 'hidden',
                                '&::-webkit-scrollbar': { width: '4px' },
                                '&::-webkit-scrollbar-thumb': { background: '#ccc', borderRadius: '4px' },
                                '&::-webkit-scrollbar-track': { background: 'transparent' },
                                scrollbarWidth: 'thin',
                                scrollbarColor: '#ccc transparent',
                            }}>
                            {mainListItems({
                                showText: !sidebarToggle,
                                activeLink,
                                setActiveLink,
                                sidebarToggle,
                                setSidebarToggle
                            })}
                        </List>
                    </Drawer>

                </Box>
                <Box className='main-content' sx={mainContentStyles}>
                    <Box className='content-children' sx={childrenStyles}>
                        {children}
                    </Box>
                </Box>
            </div>
        </div >
    );
}

export default ContentLayout;