'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconX, IconEye, IconEyeOff, IconCheck } from '@tabler/icons-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/lib/store'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to the terms'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type LoginFormData = z.infer<typeof loginSchema>
type RegisterFormData = z.infer<typeof registerSchema>

export function AuthModal() {
  const { isAuthModalOpen, setAuthModalOpen, activeTab, setActiveTab, login } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      agreeToTerms: false,
    },
  })

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setIsSuccess(true)
    setTimeout(() => {
      login(data.email, data.email.split('@')[0])
      setIsSuccess(false)
      setAuthModalOpen(false)
      loginForm.reset()
    }, 1500)
  }

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setIsSuccess(true)
    setTimeout(() => {
      login(data.email, `${data.firstName} ${data.lastName}`)
      setIsSuccess(false)
      setAuthModalOpen(false)
      registerForm.reset()
    }, 1500)
  }

  if (!isAuthModalOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        onClick={() => setAuthModalOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[480px] border border-brand-gray-700 bg-brand-gray-900 p-8 md:p-12"
        >
          {/* Close Button */}
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute right-4 top-4 text-brand-gray-500 transition-colors hover:text-white"
            aria-label="Close"
          >
            <IconX size={24} />
          </button>

          {/* Success State */}
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500"
              >
                <IconCheck size={32} className="text-white" />
              </motion.div>
              <p className="font-display text-2xl text-white">SUCCESS!</p>
            </motion.div>
          )}

          {/* Tabs */}
          {!isSuccess && (
            <>
              <div className="mb-8 flex gap-8">
                <button
                  onClick={() => setActiveTab('login')}
                  className={`relative font-display text-lg tracking-wider ${
                    activeTab === 'login' ? 'text-white' : 'text-brand-gray-500'
                  }`}
                >
                  LOGIN
                  {activeTab === 'login' && (
                    <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-brand-red" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  className={`relative font-display text-lg tracking-wider ${
                    activeTab === 'register' ? 'text-white' : 'text-brand-gray-500'
                  }`}
                >
                  REGISTER
                  {activeTab === 'register' && (
                    <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-brand-red" />
                  )}
                </button>
              </div>

              {/* Login Form */}
              {activeTab === 'login' && (
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-5">
                  <h2 className="font-display text-3xl text-white">WELCOME BACK</h2>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      {...loginForm.register('email')}
                      className="h-12 w-full border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                    />
                    {loginForm.formState.errors.email && (
                      <p className="mt-1 font-sans text-xs text-brand-red">
                        {loginForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      {...loginForm.register('password')}
                      className="h-12 w-full border border-white bg-transparent px-4 pr-12 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-500"
                    >
                      {showPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                    </button>
                    {loginForm.formState.errors.password && (
                      <p className="mt-1 font-sans text-xs text-brand-red">
                        {loginForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <button type="button" className="font-sans text-sm text-brand-red hover:underline">
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex h-[52px] w-full items-center justify-center bg-brand-red font-display text-xl tracking-wider text-white transition-colors hover:bg-brand-red-dark disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      'LOG IN'
                    )}
                  </button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-brand-gray-700" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-brand-gray-900 px-4 font-sans text-sm text-brand-gray-500">OR</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="flex h-12 w-full items-center justify-center gap-2 border border-white font-sans text-sm font-medium text-white transition-colors hover:bg-white hover:text-brand-black"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    CONTINUE WITH GOOGLE
                  </button>

                  <p className="text-center font-sans text-sm text-brand-gray-500">
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('register')}
                      className="text-brand-red hover:underline"
                    >
                      Register &rarr;
                    </button>
                  </p>
                </form>
              )}

              {/* Register Form */}
              {activeTab === 'register' && (
                <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                  <h2 className="font-display text-3xl text-white">CREATE ACCOUNT</h2>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="First name"
                        {...registerForm.register('firstName')}
                        className="h-12 w-full border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                      />
                      {registerForm.formState.errors.firstName && (
                        <p className="mt-1 font-sans text-xs text-brand-red">
                          {registerForm.formState.errors.firstName.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Last name"
                        {...registerForm.register('lastName')}
                        className="h-12 w-full border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                      />
                      {registerForm.formState.errors.lastName && (
                        <p className="mt-1 font-sans text-xs text-brand-red">
                          {registerForm.formState.errors.lastName.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      {...registerForm.register('email')}
                      className="h-12 w-full border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                    />
                    {registerForm.formState.errors.email && (
                      <p className="mt-1 font-sans text-xs text-brand-red">
                        {registerForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      {...registerForm.register('password')}
                      className="h-12 w-full border border-white bg-transparent px-4 pr-12 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-500"
                    >
                      {showPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                    </button>
                    {registerForm.formState.errors.password && (
                      <p className="mt-1 font-sans text-xs text-brand-red">
                        {registerForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm password"
                      {...registerForm.register('confirmPassword')}
                      className="h-12 w-full border border-white bg-transparent px-4 pr-12 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-500"
                    >
                      {showConfirmPassword ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                    </button>
                    {registerForm.formState.errors.confirmPassword && (
                      <p className="mt-1 font-sans text-xs text-brand-red">
                        {registerForm.formState.errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      {...registerForm.register('agreeToTerms')}
                      className="mt-1 h-4 w-4 accent-brand-red"
                    />
                    <span className="font-sans text-sm text-brand-gray-300">
                      I agree to the{' '}
                      <a href="/terms" className="text-brand-red hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="/privacy" className="text-brand-red hover:underline">
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                  {registerForm.formState.errors.agreeToTerms && (
                    <p className="font-sans text-xs text-brand-red">
                      {registerForm.formState.errors.agreeToTerms.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex h-[52px] w-full items-center justify-center bg-brand-red font-display text-xl tracking-wider text-white transition-colors hover:bg-brand-red-dark disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      'CREATE ACCOUNT'
                    )}
                  </button>

                  <p className="text-center font-sans text-sm text-brand-gray-500">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('login')}
                      className="text-brand-red hover:underline"
                    >
                      Log in &rarr;
                    </button>
                  </p>
                </form>
              )}
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
