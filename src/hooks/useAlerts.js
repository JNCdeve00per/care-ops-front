import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAlertasPendientes } from '../store/slices/alertaSlice'

export const useAlerts = (autoRefresh = true, interval = 60000) => {
  const dispatch = useDispatch()
  const { pendientes, loading } = useSelector((state) => state.alertas)

  useEffect(() => {
    dispatch(fetchAlertasPendientes())

    if (autoRefresh) {
      const intervalId = setInterval(() => {
        dispatch(fetchAlertasPendientes())
      }, interval)

      return () => clearInterval(intervalId)
    }
  }, [dispatch, autoRefresh, interval])

  return {
    alertas: pendientes,
    loading,
    count: pendientes.length,
  }
}

export default useAlerts
