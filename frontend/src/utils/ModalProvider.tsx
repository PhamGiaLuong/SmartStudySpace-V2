// React & Hooks
import { useSelector } from 'react-redux'

// Redux
import type { RootState } from '@/redux'

// Utils
import { MODAL_KEYS } from './Constants'

// Modal components
// import CelebrityModal from '@/pages/celebrity/management/CelebrityModal'
// import UserModal from '@/pages/account/userManagement/UserModal'
// import MovieModal from '@/pages/movie/management/MovieModal'

const ModalProvider = () => {
  const { openKey, modalProps } = useSelector((state: RootState) => state.modal)

  if (!openKey) return null

  switch (openKey) {
    case MODAL_KEYS.MODIFY_CELEB:
      //   return <CelebrityModal {...modalProps} />
      // case MODAL_KEYS.MODIFY_USER:
      //   return <UserModal {...modalProps} />
      // case MODAL_KEYS.MODIFY_MOVIE:
      //   return <MovieModal {...modalProps} />
      break
    default:
      return null
  }
}

export default ModalProvider
