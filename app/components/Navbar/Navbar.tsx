'use client';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import InputBase from '@mui/material/InputBase';
import Image from 'next/image';
import Link from 'next/link';
import SearchIcon from '@mui/icons-material/Search';
import CartButton from '../cart/CartButton';
import CategoryDrawer from '../CategoryDrawer';

const Search = styled('div')({
  position: 'relative',
  borderRadius: '9999px',
  border: '1px solid #ccc',
  backgroundColor: '#f5f1f1',
  display: 'flex',
  alignItems: 'center',
  flexGrow: 1,
  maxWidth: 450,
  transition: 'all 0.3s ease',
  '&:hover': { maxWidth: 550 },
  '&:focus-within': { maxWidth: 600 },
});

const SearchIconWrapper = styled('div')({
  padding: '0 16px',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'none',
});

const StyledInputBase = styled(InputBase)({
  width: '100%',
  '& .MuiInputBase-input': {
    padding: '8px 8px 8px 0',
    paddingLeft: `calc(1em + 32px)`,
    fontSize: '0.9rem',
    color: '#000000',
  },
});

const Navbar = () => {

  return (
    <AppBar position="sticky" color="default" sx={{ minHeight: { xs: 100, md: 160, lg: 140 }  }}>
      <Toolbar
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          px: { xs: 1, sm: 2 },
          py: 1,
          minHeight: { xs: 100, md: 160, lg: 140 }
        }}
      >
       
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            width: '100%',
          }}
        >
          <Link href="/" passHref>
            <Image
              src="/logo/Logo.png"
              alt="Logo"
              width={150}
              height={50}
              priority
              style={{ cursor: 'pointer', height: 'auto' }}
            />
          </Link>

          <CartButton />
        </Box>

      
        <Box sx={{ flexGrow: 1, maxWidth: 500 }}>
          <Search>
            <SearchIconWrapper>
              <SearchIcon sx={{ color: '#FF9900' }} />
            </SearchIconWrapper>
            <StyledInputBase placeholder="Buscar..." />
          </Search>
        </Box>

      
  
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            mt: 1,
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <CategoryDrawer />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
export default Navbar;