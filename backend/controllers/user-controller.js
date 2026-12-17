import bcryptjs from 'bcryptjs'
import Listing from '../models/listing-model.js'
import User from '../models/user-model.js'
import { errorHandler } from '../utils/error.js'
import { EMAIL_REGEX } from '../utils/validation.js'

export const updateUser = async (req, res, next) => {
	if (req.user.id !== req.params.id)
		return next(errorHandler(401, 'You can only update your own account!'))

	const { username, email, password } = req.body

	if (username !== undefined) {
		if (typeof username !== 'string' || username.trim().length < 3) {
			return next(errorHandler(400, 'Username must be at least 3 characters'))
		}
	}
	if (email !== undefined) {
		if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
			return next(errorHandler(400, 'Please provide a valid email address'))
		}
	}
	if (password !== undefined && password !== '') {
		if (typeof password !== 'string' || password.length < 6) {
			return next(errorHandler(400, 'Password must be at least 6 characters'))
		}
	}

	try {
		// An empty password means "keep the current one".
		const hashedPassword = password
			? bcryptjs.hashSync(password, 10)
			: undefined

		const updatedUser = await User.findByIdAndUpdate(
			req.params.id,
			{
				$set: {
					username: req.body.username,
					email: req.body.email,
					password: hashedPassword,
					avatar: req.body.avatar,
				},
			},
			{ new: true, runValidators: true }
		)

		const { password: _password, ...rest } = updatedUser._doc
		res.status(200).json(rest)
	} catch (error) {
		if (error.code === 11000) {
			return next(errorHandler(409, 'Username or email already in use'))
		}
		next(error)
	}
}

export const deleteUser = async (req, res, next) => {
	if (req.user.id !== req.params.id)
		return next(errorHandler(401, 'You can only delete your own account!'))
	try {
		// Cascade: remove all listings that belong to this user first.
		await Listing.deleteMany({ userRef: req.params.id })
		await User.findByIdAndDelete(req.params.id)
		res.clearCookie('access_token')
		res.status(200).json('User has been deleted!')
	} catch (error) {
		next(error)
	}
}

export const getUserListings = async (req, res, next) => {
	if (req.user.id === req.params.id) {
		try {
			const listings = await Listing.find({ userRef: req.params.id })
			res.status(200).json(listings)
		} catch (error) {
			next(error)
		}
	} else {
		return next(errorHandler(401, 'You can only view your own listings!'))
	}
}

export const getUser = async (req, res, next) => {
	try {
		const user = await User.findById(req.params.id)
		if (!user) return next(errorHandler(404, 'User not found!'))

		const { password: _pass, ...rest } = user._doc
		res.status(200).json(rest)
	} catch (error) {
		next(error)
	}
}
