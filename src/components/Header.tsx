import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export default function Header() {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: '#131819', 
        flexGrow: 1,
      }}
    >
      <Toolbar
        sx={(theme) => ({
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: theme.spacing(1.25),
        })}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            fontSize: '24px',
            textTransform: 'uppercase',
          }}
        >
          Inventory Tracker
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
