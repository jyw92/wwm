import { useContext } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi, type LoginDto } from '../api/auth'
import { AuthContext } from '../contexts/authContext'

export const useAuth = () => useContext(AuthContext)

export const useLoginWithEmail = () => {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (dto: LoginDto) => authApi.loginWithEmail(dto),
    onSuccess: () => navigate('/'),
  })
}

export const useLoginWithOAuth = () =>
  useMutation({
    mutationFn: (provider: 'google' | 'github' | 'kakao') =>
      authApi.loginWithOAuth(provider),
  })

export const useSignOut = () => {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.signOut,
    onSuccess: () => navigate('/login'),
  })
}