import { useEffect, useState } from 'react'
import {
	FaArrowRight,
	FaGem,
	FaHome,
	FaKey,
	FaMapMarkerAlt,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'swiper/css/bundle'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import ListingItem from '../components/ListingItem'
import SkeletonCard from '../components/SkeletonCard'
import { getListingImageUrl, HERO_IMAGE, HERO_SRCSET } from '../utils/images'

const quickLinks = [
	{ label: 'Buy', to: '/search?type=sale', icon: FaHome },
	{ label: 'Rent', to: '/search?type=rent', icon: FaKey },
	{ label: 'Premium', to: '/search?premium=true', icon: FaGem },
]

const featureCards = [
	{
		title: 'Curated local listings',
		text: 'Browse homes with clear photos, pricing, amenities, and location details in one place.',
	},
	{
		title: 'Fast search filters',
		text: 'Narrow your options by rent, sale, parking, furnished homes, offers, and price sorting.',
	},
	{
		title: 'Direct seller contact',
		text: 'Open a listing, review the details, and contact the owner when a property feels right.',
	},
]

function ListingSection({
	title,
	subtitle,
	linkText,
	linkTo,
	listings,
	loading,
}) {
	return (
		<section className="animate-rise space-y-5">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
						{subtitle}
					</p>
					<h2 className="text-2xl font-semibold text-slate-800 dark:text-white sm:text-3xl">
						{title}
					</h2>
				</div>
				<Link
					className="group inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-semibold text-slate-700 hover:text-amber-700 dark:text-slate-300"
					to={linkTo}
				>
					{linkText}
					<FaArrowRight className="transition-transform group-hover:translate-x-1" />
				</Link>
			</div>
			<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{loading
					? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
					: listings.map(listing => (
							<ListingItem
								className="w-full"
								listing={listing}
								key={listing._id}
							/>
						))}
			</div>
		</section>
	)
}

export default function Home() {
	const [loading, setLoading] = useState(true)
	const [listings, setListings] = useState({
		offer: [],
		rent: [],
		sale: [],
	})

	useEffect(() => {
		const fetchListings = async () => {
			try {
				const [offerRes, rentRes, saleRes] = await Promise.all([
					fetch('/api/listing?offer=true&limit=4'),
					fetch('/api/listing?type=rent&limit=4'),
					fetch('/api/listing?type=sale&limit=4'),
				])

				const [offerData, rentData, saleData] = await Promise.all([
					offerRes.json(),
					rentRes.json(),
					saleRes.json(),
				])

				setListings({
					offer: Array.isArray(offerData) ? offerData : [],
					rent: Array.isArray(rentData) ? rentData : [],
					sale: Array.isArray(saleData) ? saleData : [],
				})
			} catch (error) {
				console.error('Failed to fetch listings:', error)
				toast.error('Failed to fetch listings.')
			} finally {
				setLoading(false)
			}
		}

		fetchListings()
	}, [])

	return (
		<div className="overflow-hidden bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
			<section className="relative min-h-[33.75rem] px-4 py-10 sm:px-6 lg:min-h-[37.5rem] lg:py-16">
				{/* Real <img> (not a CSS background) so the browser can discover and
				    prioritize the LCP image. */}
				<img
					src={HERO_IMAGE}
					srcSet={HERO_SRCSET}
					sizes="100vw"
					alt=""
					aria-hidden="true"
					fetchPriority="high"
					decoding="async"
					onError={e => {
						e.currentTarget.style.display = 'none'
					}}
					className="absolute inset-0 h-full w-full bg-slate-700 object-cover"
				/>
				<div className="absolute inset-0 bg-slate-950/45"></div>
				<div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 text-white">
					<div className="animate-rise max-w-3xl pt-6 sm:pt-10">
						<p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
							<FaMapMarkerAlt /> Homes, rentals, and investment properties
						</p>
						<h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
							Find a home that fits the way you live.
						</h1>
						<p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
							Explore curated properties, compare key details quickly, and move
							from browsing to contacting the seller with less friction.
						</p>
						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<Link
								to="/search"
								className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
							>
								Browse properties
								<FaArrowRight />
							</Link>
						</div>
					</div>

					<div className="animate-rise grid max-w-3xl gap-3 sm:grid-cols-3">
						{quickLinks.map(({ label, to, icon: Icon }) => (
							<Link
								key={label}
								to={to}
								className="group flex items-center justify-between rounded-md bg-white/90 px-4 py-4 text-slate-800 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white"
							>
								<span className="flex items-center gap-3 font-semibold">
									<span className="rounded-md bg-amber-700 p-2 text-white">
										<Icon />
									</span>
									{label}
								</span>
								<FaArrowRight className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-700" />
							</Link>
						))}
					</div>
				</div>
			</section>

			<section className="border-b border-slate-200 bg-white px-4 dark:border-slate-700 dark:bg-slate-800 sm:px-6">
				<div className="mx-auto grid max-w-7xl gap-4 py-8 sm:grid-cols-3">
					<div className="animate-rise rounded-md border border-slate-200 p-4 dark:border-slate-700 sm:p-5">
						<p className="text-3xl font-bold text-slate-900 dark:text-white">
							{listings.rent.length +
								listings.sale.length +
								listings.offer.length}
							+
						</p>
						<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
							fresh listings previewed
						</p>
					</div>
					<div className="animate-rise rounded-md border border-slate-200 p-4 dark:border-slate-700 sm:p-5 [animation-delay:90ms]">
						<p className="text-3xl font-bold text-slate-900 dark:text-white">
							6
						</p>
						<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
							photos supported per listing
						</p>
					</div>
					<div className="animate-rise rounded-md border border-slate-200 p-4 dark:border-slate-700 sm:p-5 [animation-delay:180ms]">
						<p className="text-3xl font-bold text-slate-900 dark:text-white">
							2
						</p>
						<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
							clear paths: buy or rent
						</p>
					</div>
				</div>
			</section>

			<section className="px-4 py-14 sm:px-6">
				<div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
					{featureCards.map(card => (
						<div
							key={card.title}
							className="animate-rise rounded-md border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-800 sm:p-5"
						>
							<h2 className="text-xl font-semibold text-slate-800 dark:text-white">
								{card.title}
							</h2>
							<p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
								{card.text}
							</p>
						</div>
					))}
				</div>
			</section>

			{listings.offer.length > 0 && (
				<section className="px-4 pb-16 sm:px-6">
					<div className="mx-auto max-w-7xl">
						<div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
							<div>
								<p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
									Featured
								</p>
								<h2 className="text-2xl font-semibold text-slate-800 dark:text-white sm:text-3xl">
									Homes with active offers
								</h2>
							</div>
							<Link
								to="/search?offer=true"
								className="group inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-semibold text-slate-700 hover:text-amber-700 dark:text-slate-300"
							>
								See all offers
								<FaArrowRight className="transition-transform group-hover:translate-x-1" />
							</Link>
						</div>
						<div className="overflow-hidden rounded-md shadow-xl">
							<Swiper modules={[Navigation]} navigation>
								{listings.offer.map(listing => (
									<SwiperSlide key={listing._id}>
										<Link to={`/listing/${listing._id}`} className="block">
											<div
												style={{
													backgroundImage: `url('${getListingImageUrl(
														listing.imageUrls?.[0]
													)}')`,
												}}
												className="relative h-[22.5rem] bg-slate-200 bg-cover bg-center dark:bg-slate-700 sm:h-[28.75rem]"
											>
												<div className="absolute inset-0 bg-slate-950/35"></div>
												<div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-6">
													<p className="mb-2 inline-flex rounded-md bg-amber-800 px-3 py-1 text-sm font-semibold text-white">
														$
														{(
															listing.discountPrice ?? listing.regularPrice
														).toLocaleString('en-US')}
													</p>
													<h3 className="max-w-2xl text-2xl font-semibold sm:text-4xl">
														{listing.name}
													</h3>
													<p className="mt-2 flex items-center gap-2 text-sm text-slate-100">
														<FaMapMarkerAlt />
														{listing.city && listing.country
															? `${listing.city}, ${listing.country}`
															: listing.address}
													</p>
												</div>
											</div>
										</Link>
									</SwiperSlide>
								))}
							</Swiper>
						</div>
					</div>
				</section>
			)}

			<div className="px-4 pb-16 sm:px-6">
				<div className="mx-auto flex max-w-7xl flex-col gap-14">
					<ListingSection
						title="Recent places for rent"
						subtitle="Move-in ready"
						linkText="Show more rentals"
						linkTo="/search?type=rent"
						listings={listings.rent}
						loading={loading}
					/>
					<ListingSection
						title="Recent places for sale"
						subtitle="For your next chapter"
						linkText="Show more homes"
						linkTo="/search?type=sale"
						listings={listings.sale}
						loading={loading}
					/>
					<ListingSection
						title="Recent offers"
						subtitle="Better value"
						linkText="Show more offers"
						linkTo="/search?offer=true"
						listings={listings.offer}
						loading={loading}
					/>
				</div>
			</div>
		</div>
	)
}
