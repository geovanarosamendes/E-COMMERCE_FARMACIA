'use client';

import Box from '@mui/material/Box';

type PillButtonProps = {
  info: string;
  onClick?: () => void;
  icon?: React.ReactNode;
};

const PillButton = ({ info, onClick, icon }: PillButtonProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
        marginTop: 5,
      }}
    >
      <Box
        component="button"
        onClick={onClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ddf7f1',
          color: '#000',
          border: 'none',
          borderRadius: '9999px',
          padding: '12px',
          cursor: 'pointer',
          minWidth: 56,
          minHeight: 56,

          gap: {
            xs: 0.5,
            sm: 1,
            md: 2,
          },
        }}
      >
        <Box
          sx={{
            color: '#e77d03',
            display: 'flex',
            alignItems: 'center',
            fontSize: 20,
          }}
        >
          {icon}
        </Box>
      </Box>

      <Box
        component="span"
        sx={{
          fontWeight: 600,
          fontSize: 14,
          textAlign: 'center',
        }}
      >
        {info}
      </Box>
    </Box>
  );
};

export default PillButton;
