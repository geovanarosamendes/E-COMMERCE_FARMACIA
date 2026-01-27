'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Link from 'next/link';
import MenuIcon from '@mui/icons-material/Menu';

const ALL_CATEGORIES = [
  'Medicamentos',
  'Beleza',
  'Higiene',
  'Vitaminas',
  'Mães e Bebês',
  'Dermocosméticos',
  'Saúde Sexual',
  'Cuidados Diários',
  'Suplementos',
  'Ortopedia',
];

export default function CategoryDrawer() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
          fontWeight: 600,
          gap: 1,
          transition: '0.2s',
        }}
        onClick={() => setDrawerOpen(true)}
        onMouseOver={(e) => (e.currentTarget.style.color = '#FF9900')}
        onMouseOut={(e) => (e.currentTarget.style.color = 'black')}
      >
        <MenuIcon sx={{color: "black" }} />
        Todas as categorias
      </Box>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260 }} onClick={() => setDrawerOpen(false)}>
          <List>
            {ALL_CATEGORIES.map((cat) => (
              <ListItem key={cat} disablePadding>
                <Link href={`/categoria/${cat.toLowerCase()}`} style={{ width: '100%' }}>
                  <ListItemButton>
                    <ListItemText primary={cat} />
                  </ListItemButton>
                </Link>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
