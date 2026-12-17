import { useEffect, useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import OAuth from '../components/OAuth'
import {
	signInFailure,
	signInStart,
	signInSuccess,
	signUpFailure,
	signUpStart,
	signUpSuccess,
} from '../redux/user/userSlice'

const initialFormData = {
	username: '',
	email: '',
	password: '',
}

const AuthForm = ({ isSignUp }) => {
	const [formData, setFormData] = useState(initialFormData)
	const [showPassword, setShowPassword] = useState(false)
	const { error, loading } = useSelector(state => state.user)
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const location = useLocation()
	// If PrivateRoute redirected here, go back to the protected page after sign-in.
	const from = location.state?.from || '/'

	useEffect(() => {
		if (error) {
			toast.error(error)
		}
	}, [error])

	const handleChange = e => {
		setFormData({
			...formData,
			[e.target.id]: e.target.value,
		})
	}

	const handleSubmit = async e => {
		e.preventDefault()
		const endpoint = isSignUp ? '/api/auth/signup' : '/api/auth/signin'
		dispatch(isSignUp ? signUpStart() : signInStart())

		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				credentials: 'include',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			})
			const data = await res.json()

			if (!res.ok || data.success === false) {
				dispatch(
					isSignUp ? signUpFailure(data.message) : signInFailure(data.message)
				)
				return
			}

			if (isSignUp) {
				dispatch(signUpSuccess())
				setFormData(initialFormData)
				navigate('/sign-in')
				toast.success('Account created! Please sign in.')
			} else {
				dispatch(signInSuccess(data))
				setFormData(initialFormData)
				navigate(from, { replace: true })
				toast.success(`Welcome back, ${data.username || data.email}!`)
			}
		} catch (error) {
			dispatch(
				isSignUp ? signUpFailure(error.message) : signInFailure(error.message)
			)
		}
	}

	return (
		<div className="mx-auto max-w-lg px-4 py-6 sm:px-6">
			<h1 className="mb-6 text-center text-3xl font-semibold dark:text-white">
				{isSignUp ? 'Sign Up' : 'Sign In'}
			</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-4">
				{isSignUp && (
					<>
						<label htmlFor="username" className="sr-only">
							Username
						</label>
						<input
							type="text"
							placeholder="Username"
							className="form-input"
							id="username"
							name="username"
							autoComplete="username"
							value={formData.username}
							onChange={handleChange}
							required
						/>
					</>
				)}
				<label htmlFor="email" className="sr-only">
					Email
				</label>
				<input
					type="email"
					placeholder="Email"
					className="form-input"
					id="email"
					name="email"
					autoComplete="email"
					value={formData.email}
					onChange={handleChange}
					required
				/>
				<div className="relative">
					<label htmlFor="password" className="sr-only">
						Password
					</label>
					<input
						type={showPassword ? 'text' : 'password'}
						placeholder="Password"
						className="form-input w-full pr-10"
						id="password"
						name="password"
						autoComplete={isSignUp ? 'new-password' : 'current-password'}
						value={formData.password}
						onChange={handleChange}
						required
					/>
					<button
						type="button"
						onClick={() => setShowPassword(!showPassword)}
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400"
					>
						{showPassword ? <FaEyeSlash /> : <FaEye />}
					</button>
				</div>

				<button
					type="submit"
					disabled={loading}
					className="rounded-lg bg-slate-700 p-3 uppercase text-white hover:bg-slate-800 disabled:opacity-80 dark:bg-slate-600 dark:hover:bg-slate-500"
				>
					{loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
				</button>
				<OAuth />
			</form>
			<div className="mt-4 flex flex-wrap gap-2 dark:text-slate-300">
				<p>
					{isSignUp ? 'Already have an account?' : "Don't have an account?"}
				</p>
				<Link
					to={isSignUp ? '/sign-in' : '/sign-up'}
					className="text-amber-700 dark:text-amber-500"
				>
					{isSignUp ? 'Sign in' : 'Sign up'}
				</Link>
			</div>
		</div>
	)
}

export default AuthForm
