import MyButton from '@/components/MyButton'
import { PATH } from '@/utils/Constants'
import { Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const ServerErrorPage = () => {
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
        500
      </Typography>
      <Typography variant="h2">Internal Server Error</Typography>
      <Typography variant="body1" textAlign={'center'}>
        We're sorry, something went wrong on our end. <br />
        Please try again in a few minutes <br />
        or contact support if the problem persists.
      </Typography>
      <Stack direction={'row'} spacing={4}>
        <MyButton onClick={() => navigate(PATH.HOME)}>
          Return to Homepage
        </MyButton>
      </Stack>
    </Stack>
  )
}

export default ServerErrorPage
