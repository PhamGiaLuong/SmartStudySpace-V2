import React from 'react'
import { Button, type ButtonProps } from '@mui/material'
import { styled, darken, alpha } from '@mui/material/styles'

export interface MyButtonProps extends ButtonProps {}

const StyledMyButton = styled(Button)<MyButtonProps>(({ theme, variant }) => ({
  padding: '8px 22px',
  borderRadius: '6px',
  textTransform: 'none',
  fontWeight: 500,
  fontSize: '0.9375rem',
  lineHeight: 1.75,
  transition: 'all 0.2s ease-in-out',

  ...(variant === 'contained' && {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    boxShadow: `0 3px 8px 0 ${alpha(theme.palette.primary.main, 0.4)}`,
    '&:hover': {
      backgroundColor: darken(theme.palette.primary.main, 0.08),
      boxShadow: 'none',
    },
    '&:disabled': {
      backgroundColor: alpha(theme.palette.primary.main, 0.3),
      color: theme.palette.common.white,
    },
  }),

  ...(variant === 'outlined' && {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
    borderColor: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
      borderColor: theme.palette.primary.main,
    },
    '&:disabled': {
      borderColor: alpha(theme.palette.primary.main, 0.3),
      color: alpha(theme.palette.primary.main, 0.5),
    },
  }),

  ...(variant === 'text' && {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
    },
    '&:disabled': {
      color: alpha(theme.palette.primary.main, 0.5),
    },
  }),
}))

const MyButton: React.FC<MyButtonProps> = (props) => {
  return <StyledMyButton variant={props.variant || 'contained'} {...props} />
}

export default MyButton
