import React from 'react';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { listItemTextStyles } from './styles';
import { Box, Typography } from '@mui/material';
import { AddCircle, Dashboard, ShoppingCart } from '@mui/icons-material';

interface Props {
  showText?: boolean;
  activeLink?: string;
  setActiveLink?: any;
  sidebarToggle?: boolean;
  setSidebarToggle: (toggle: boolean) => void;
}

export const mainListItems = (props: Props) => {

  const { showText } = props;
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <React.Fragment>
      {/* <ListItemButton
        component={RouterLink}
        to="/dashboard"
        sx={{
          height: '48px',
          ...(isActive('/dashboard') && {
            backgroundColor: '#c6e8ff',
            height: '48px',
            '&:hover': { backgroundColor: '#7dcbff' },
          }),
        }}
      >
        <ListItemIcon className="toggled-icon">
          <Dashboard />
          <ListItemText primary="Dashboard" sx={listItemTextStyles} />
        </ListItemIcon>
      </ListItemButton> */}

      <ListItemButton
        component={RouterLink}
        to="/orders"
        sx={{
          height: '48px',
          ...(isActive('/orders') && {
            backgroundColor: '#c6e8ff',
            height: '48px',
            '&:hover': { backgroundColor: '#7dcbff' },
          }),
        }}
      >
        <ListItemIcon className="toggled-icon">
          <ShoppingCart />
          <ListItemText primary="Orders" sx={listItemTextStyles} />
        </ListItemIcon>
      </ListItemButton>

      <ListItemButton
        component={RouterLink}
        to="/create-orders"
        sx={{
          height: '48px',
          ...(isActive('/create-orders') && {
            backgroundColor: '#c6e8ff',
            height: '48px',
            '&:hover': { backgroundColor: '#7dcbff' },
          }),
        }}
      >
        <ListItemIcon className="toggled-icon">
          <AddCircle />
          <ListItemText primary="Create Orders" sx={listItemTextStyles} />
        </ListItemIcon>
      </ListItemButton>

      {/* <ListItemButton
        component={RouterLink}
        to="/order-details"
        sx={{
          height: '48px',
          ...(isActive('/order-details') && {
            backgroundColor: '#c6e8ff',
            height: '48px',
            '&:hover': { backgroundColor: '#7dcbff' },
          }),
        }}
      >
        <ListItemIcon className="toggled-icon">
          <ShoppingCart />
          <ListItemText primary="Order Details" sx={listItemTextStyles} />
        </ListItemIcon>
      </ListItemButton> */}
    </React.Fragment >
  );
};