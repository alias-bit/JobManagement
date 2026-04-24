import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import LogoutIcon from '@mui/icons-material/Logout';

function Logo() {
  return (
    <Typography variant="h6" sx={{ fontWeight: 400, letterSpacing: '0.5px' }}>
      Logo
    </Typography>
  );
}

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Job', path: '/jobs' },
  { label: 'Records', path: '/records' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar sx={{ minHeight: '48px !important', px: 2 }}>
        <Box
          onClick={() => navigate('/')}
          sx={{
            display: 'flex',
            alignItems: 'center',
            mr: 4,
            cursor: 'pointer',
            height: 32,
            '& img': { height: 32, objectFit: 'contain' },
          }}
        >
          <Logo />
        </Box>

        <Box sx={{ display: 'flex', flexGrow: 1, height: '48px' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Button
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  color: isActive ? '#101114' : '#ffffff',
                  textTransform: 'none',
                  backgroundColor: isActive ? '#ffffff' : 'transparent',
                  borderRadius: 0,
                  px: 2,
                  '&:hover': {
                    backgroundColor: isActive ? '#f5f5f5' : 'rgba(255,255,255,0.15)',
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        <Button
          onClick={() => navigate('/user')}
          endIcon={<LogoutIcon />}
          sx={{
            color: '#ffffff',
            textTransform: 'none',
            fontWeight: location.pathname === '/user' ? 600 : 400,
            alignItems: 'flex-start'
          }}
        >
          User
        </Button>
      </Toolbar>
    </AppBar>
  );
}
