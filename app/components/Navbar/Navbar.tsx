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
  backgroundColor: '#ffffff',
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
  },
});

const Navbar = () => {
  const TOP_CATEGORIES = ['Medicamentos', 'Beleza', 'Vitaminas', 'Higiene'];

  return (
    <AppBar position="sticky" color="primary"  sx={{ minHeight: { xs: 100, md: 160, lg: 140 } }}>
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
              src="/Logo/logo.png"
              alt="Logo"
              width={130}
              height={55}
              priority
              style={{ cursor: 'pointer', maxHeight: '55px' }}
            />
          </Link>

          <Box sx={{ flexGrow: 1, maxWidth: 500 }}>
            <Search>
              <SearchIconWrapper>
                <SearchIcon sx={{ color: '#FF9900' }} />
              </SearchIconWrapper>
              <StyledInputBase placeholder="Buscar…" />
            </Search>
          </Box>

          <CartButton />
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
          <Box sx={{ display: 'flex', gap: 3 }}>
            {TOP_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/categoria/${cat.toLowerCase()}`}
                style={{
                  color: 'white',
                  fontSize: '0.95rem',
                  transition: '0.2s',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = '#FF9900')}
                onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
              >
                {cat}
              </Link>
            ))}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
export default Navbar;