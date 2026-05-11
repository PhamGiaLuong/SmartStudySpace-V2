import { Box, Stack } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Background from '@/assets/background.svg'

const PublicLayout = () => {
  return (
    <Stack
      direction={'row'}
      sx={{ height: '100vh', width: '100vw', backgroundColor: '#F8F7FA' }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          width: '65%',
          height: '100%',
          backgroundImage: `url(${Background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'left',
        }}
      />
      <Stack
        direction={'column'}
        justifyContent={'center'}
        alignItems={'center'}
        spacing={{ xs: 8, md: 12 }}
        sx={{ width: { xs: '100%', md: '35%' }, padding: 4 }}
      >
        <Outlet />
      </Stack>
    </Stack>
  )
}

export default PublicLayout
