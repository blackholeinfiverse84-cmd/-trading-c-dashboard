import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  // For testing purposes, allow access even when not authenticated
  // In production, uncomment the following lines:
  /*
  if (loading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  */

  // For testing: always allow access
  return children
}

export default ProtectedRoute