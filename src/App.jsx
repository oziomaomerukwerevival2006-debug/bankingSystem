import AppRoutes from "./routes/AppRoutes"
import { useDispatch, useSelector } from "react-redux"
import { fetchCurrentUser } from "./redux/authSlice"
import { PageLoader } from "./components/common/Loader"
import { useEffect } from "react"

export default function App(){
  const dispatch = useDispatch()
  const { isAuthenticated, accessToken, loading } = useSelector((s) => s.auth)
  useEffect(() => {
    if(isAuthenticated && accessToken) {
      dispatch(fetchCurrentUser())
    }
  }, [dispatch, isAuthenticated, accessToken])

  if (loading) return <PageLoader />

  
  return <AppRoutes />
}
