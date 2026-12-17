import { FaHeart, FaRegHeart, FaVideo } from 'react-icons/fa'
import { MdCompareArrows, MdLocationOn } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCompare } from '../context/CompareContext'
import { useFavorites } from '../context/FavoritesContext'
import { getFlagForCountry } from '../utils/countries'
import {
	getListingImageSrcSet,
	getListingImageUrl,
	handleListingImageError,
} from '../utils/images'

export default function ListingItem({
	listing,
	className = 'w-full sm:w-[20.625rem]',
}) {
	const { isFavorite, toggleFavorite } = useFavorites()
	const { isInCompare, toggleCompare } = useCompare()
	const {
		_id,
		imageUrls,
		name,
		address,
		country,
		city,
		description,
		offer,
		discountPrice,
		regularPrice,
		type,
		bedrooms,
		bathrooms,
		premium,
	} = listing

	const listingImage = getListingImageUrl(imageUrls?.[0])
	const listingSrcSet = getListingImageSrcSet(imageUrls?.[0])
	const countryFlag = getFlagForCountry(country)

	const price = offer ? discountPrice : regularPrice
	const formattedPrice = price.toLocaleString('en-US')
	const rentSuffix = type === 'rent' ? ' / month' : ''
	const liked = isFavorite(_id)
	const inCompare = isInCompare(_id)

	const handleFavoriteClick = e => {
		e.preventDefault()
		e.stopPropagation()
		const added = toggleFavorite(listing)
		if (added) {
			toast.success('Added to favorites! Check the heart icon in header')
		} else {
			toast.info('Removed from favorites')
		}
	}

	const handleCompareClick = e => {
		e.preventDefault()
		e.stopPropagation()
		const added = toggleCompare(listing)
		if (added === true) {
			toast.success('Added to compare! View in header')
		} else if (added === false) {
			toast.info('Removed from compare')
		}
		// null means max reached — toast is handled inside CompareContext
	}

	return (
		<div
			className={`group overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-800 ${className}`}
		>
			<Link to={`/listing/${_id}`}>
				<div className="relative overflow-hidden">
					<img
						src={listingImage}
						srcSet={listingSrcSet}
						sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
						alt={name}
						loading="lazy"
						onError={handleListingImageError}
						className="h-[17.5rem] w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-[13.75rem]"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
					{/* Favorite button */}
					<button
						onClick={handleFavoriteClick}
						className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md transition-transform hover:scale-110"
						aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
					>
						{liked ? (
							<FaHeart className="h-5 w-5 text-red-500" />
						) : (
							<FaRegHeart className="h-5 w-5 text-slate-600" />
						)}
					</button>
					{/* Compare button */}
					<button
						onClick={handleCompareClick}
						className={`absolute right-14 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-transform hover:scale-110 ${
							inCompare
								? 'bg-blue-500 text-white'
								: 'bg-white/90 text-slate-600'
						}`}
						aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
					>
						<MdCompareArrows className="h-5 w-5" />
					</button>
					{offer && (
						<span className="absolute left-3 top-3 rounded-full bg-amber-800 px-3 py-1 text-xs font-semibold text-white shadow-lg">
							Special Offer
						</span>
					)}
					{premium && (
						<span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
							<FaVideo className="h-3 w-3" />
							Virtual Tour
						</span>
					)}
				</div>
				<div className="flex w-full flex-col gap-2 p-4">
					<p className="truncate text-lg font-semibold text-slate-800 transition-colors group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400">
						{name}
					</p>
					<div className="flex items-center gap-1">
						<MdLocationOn className="h-4 w-4 shrink-0 text-amber-600" />
						<p className="truncate text-sm text-slate-600 dark:text-slate-300">
							{city && country ? (
								<>
									{city}, {countryFlag} {country}
								</>
							) : (
								address
							)}
						</p>
					</div>
					<p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
						{description}
					</p>
					<p className="mt-2 font-bold text-slate-800 dark:text-slate-100">
						${formattedPrice}
						{rentSuffix}
					</p>
					<div className="flex gap-4 text-slate-700 dark:text-slate-300">
						<div className="text-xs font-bold">
							{bedrooms} {bedrooms > 1 ? 'beds' : 'bed'}
						</div>
						<div className="text-xs font-bold">
							{bathrooms} {bathrooms > 1 ? 'baths' : 'bath'}
						</div>
					</div>
				</div>
			</Link>
		</div>
	)
}
