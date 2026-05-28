import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useLoginWithEmail, useLoginWithOAuth } from '../hooks/useAuth'

type LoginFormValues = {
  email: string
  password: string
}

export default function LoginPage() {
  const { mutate: loginWithEmail, isPending, error } = useLoginWithEmail()
  const { mutate: loginWithOAuth } = useLoginWithOAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>()

  const onSubmit = (data: LoginFormValues) => {
    loginWithEmail(data)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2 text-gray-800">로그인</h1>
        <p className="text-center text-gray-500 text-sm mb-6">캘린더 모임 앱에 오신걸 환영해요</p>

        <div className="flex flex-col gap-3 mb-6">
          <button
            onClick={() => loginWithOAuth('google')}
            className="w-full border border-gray-300 rounded-xl py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            Google로 로그인
          </button>
          <button
            onClick={() => loginWithOAuth('github')}
            className="w-full bg-gray-900 rounded-xl py-3 text-sm font-medium text-white hover:bg-gray-800 transition"
          >
            GitHub로 로그인
          </button>
          <button
            onClick={() => loginWithOAuth('kakao')}
            className="w-full bg-yellow-400 rounded-xl py-3 text-sm font-medium text-gray-900 hover:bg-yellow-300 transition"
          >
            카카오로 로그인
          </button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">또는 이메일로</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {error && (
            <p className="text-red-500 text-sm text-center">{error.message}</p>
          )}
          <div>
            <input
              type="email"
              placeholder="이메일"
              {...register('email', {
                required: '이메일을 입력해주세요',
                pattern: { value: /\S+@\S+\.\S+/, message: '올바른 이메일 형식이 아닙니다' },
              })}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 transition"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <input
              type="password"
              placeholder="비밀번호"
              {...register('password', { required: '비밀번호를 입력해주세요' })}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 transition"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="bg-indigo-500 text-white rounded-xl py-3 text-sm font-medium hover:bg-indigo-600 transition disabled:opacity-50"
          >
            {isPending ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          계정이 없으신가요?{' '}
          <Link to="/signup" className="text-indigo-500 font-medium hover:underline">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  )
}