import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'black',
        color: 'white',
        py: 2,
        mt: 4,
        marginTop:'10px',
        textAlign: 'center',
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} Matrix Calculator | All Rights Reserved
      </Typography>
    </Box>
  );
};

export default Footer;
