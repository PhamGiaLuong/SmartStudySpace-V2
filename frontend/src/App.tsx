import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { ResetLogoutTimer } from '@/utils/UserTimeout'
import AppRouter from '@/configs/AppRouter'

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    ResetLogoutTimer(dispatch)
    const events = ['keydown', 'click', 'touchstart']
    const resetHandler = () => ResetLogoutTimer(dispatch)

    events.forEach((e) => window.addEventListener(e, resetHandler))
    return () =>
      events.forEach((e) => window.removeEventListener(e, resetHandler))
  }, [dispatch])

  return <AppRouter />
}

export default App
