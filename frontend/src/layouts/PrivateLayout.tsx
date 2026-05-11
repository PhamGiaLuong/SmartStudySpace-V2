import { Navigate, Outlet } from 'react-router-dom'
import { useRef, useEffect, useState } from 'react'
import { Box, Stack } from '@mui/material'
import type { RootState } from '@/redux'
import { useSelector } from 'react-redux'
import { PATH } from '@/utils/Constants'
// import Header from '@/components/Header'
// import Footer from '@/components/Footer'

const PrivateLayout = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  )

  const headerRef = useRef<HTMLDivElement>(null)
  const [headerHeight, setHeaderHeight] = useState(0)

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight)

      const handleResize = () => {
        if (headerRef.current) {
          setHeaderHeight(headerRef.current.offsetHeight)
        }
      }
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  if (!isAuthenticated) {
    // navigate(PATH.LOGIN)
    return <Navigate to={PATH.LOGIN} replace={true} />
  }

  return (
    <Stack
      m={0}
      height={'100vh'}
      width={'100vw'}
      direction={{ xs: 'column', md: 'row' }}
      justifyContent={'space-between'}
      sx={{ backgroundColor: '#F8F7FA', overflow: 'hidden' }}
    >
      {/* Header */}
      <Box
        display={{ xs: 'block', md: 'none' }}
        ref={headerRef}
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 1000,
          backdropFilter: 'blur(6px)',
          width: '100vw',
          backgroundColor: 'primary.main',
        }}
      >
        {/* <Header /> */}
      </Box>
      <Stack
        direction={'column'}
        spacing={4}
        sx={{ flexGrow: 1, paddingTop: `${headerHeight}px` }}
      >
        <Outlet context={{ headerHeight }} />
      </Stack>
      {/* <Footer /> */}
      footer
    </Stack>
  )
}

export default PrivateLayout
