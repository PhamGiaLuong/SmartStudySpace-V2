import MyButton from '@/components/MyButton'
import { PATH } from '@/utils/Constants'
import { Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
  const navigate = useNavigate()
  return (
    <Stack
      direction={'column'}
      justifyContent={'center'}
      alignItems={'center'}
      spacing={4}
      height={'100%'}
    >
      <Typography
        variant="h1"
        fontSize={'50px'}
        fontWeight={'bold'}
        color="primary.main"
      >
        404
      </Typography>
      <Typography variant="h2">Oops! Page Not Found.</Typography>
      <Typography variant="body1" textAlign={'center'}>
        The page you are looking for might have been removed, <br />
        had its name changed, or it temporarily unavailable. <br /> Please check
        the URL for any typos.
      </Typography>
      <Stack direction={'row'} spacing={4}>
        <MyButton onClick={() => navigate(PATH.HOME)}>Go to Homepage</MyButton>
      </Stack>
    </Stack>
  )
}

export default NotFoundPage
