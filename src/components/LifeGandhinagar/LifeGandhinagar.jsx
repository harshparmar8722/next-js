"use client"
import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"

function LifeGandhinagar() {
	const homeSwiper1 = [
		{
			content: "Bird view of Zero Circle, Gandhinagar",
			img: "/images/home-swiper1/sec6-swiper-img1.webp",
		},
		{
			content: "Adalaj step wells, Gandhinagar",
			img: "/images/home-swiper1/sec6-swiper-img2.webp",
		},
		{
			content: "Indroda Zoo, Dinosaurs and Fossil Park",
			img: "/images/home-swiper1/sec6-swiper-img3.webp",
		},
		{
			content: "Gujarat International Finance Tech-City",
			img: "/images/home-swiper1/gujarat-international-finance-tech-city.webp",
		},
		{
			content: "GIFT City club and business center",
			img: "/images/home-swiper1/gift-city-club-and-business-center.webp",
		},
		{
			content: "Dandi Kutir (Salt Mountain) Museum, Gandhinagar",
			img: "/images/home-swiper1/dandi-kutir.webp",
		},
		{
			content: "The Leela Palace, Gandhinagar",
			img: "/images/home-swiper1/the-leela-palace-gandhinagar.webp",
		},
		{
			content: "Mahatma Mandir Convention and exhibition center",
			img: "/images/home-swiper1/Mahatma Mandir.webp",
		},
		{
			content: "Akshardham Mandir Gandhinagar",
			img: "/images/home-swiper1/swaminarayan mandir.webp",
		},
		{
			content: "Punitvan Park and Gardens.",
			img: "/images/home-swiper1/punitvan park and gardens.webp",
		},
		{
			content: "MEGA Metro Project.",
			img: "/images/home-swiper1/gandhinagar-ahmedabad-metro-connectivity.webp",
		},
	]
	return (
		<div className="section6-wrapper inner-flex inner-flex-small">
			<div className="section6-header-section main-container flex-between">
				<div className="inner-flex inner-flex-small sec6-text-container">
					<div className="heading-section" data-aos="fade-up" data-aos-delay="300">
						<div className="section-subtitle">
							<h4 className="uppercase">life in</h4>
						</div>
						<div className="section-title section-title-before relative">
							<h2>Gandhinagar</h2>
						</div>
					</div>
					<div className="section-content" data-aos="fade-up" data-aos-delay="500">
						<p>
							One of the smart cities of India, Gandhinagar is currently shaping up to be one of the main focal points of urban development. The city is transforming into a hub for
							modern lifestyle attracting the vast diaspora across the nation.
						</p>
					</div>
				</div>
				<div className="swiper-controllers hidden-xs hidden-sm">
					<div className="arrow-container flex">
						<div className="left-arrow-icon-container home-section6-swiper-button-prev">
							<img src="/images/arrow-right.svg" alt="prev" />
						</div>
						<div className="right-arrow-icon-container home-section6-swiper-button-next">
							<img src="/images/arrow-right.svg" alt="next" />
						</div>
					</div>
				</div>
			</div>

			<div className="section6-swiper-container" data-aos="fade-up" data-aos-delay="700">
				<Swiper
					modules={[Navigation]}
					spaceBetween={30}
					slidesPerView={2}
					loop={false}
					navigation={{
						nextEl: ".home-section6-swiper-button-next",
						prevEl: ".home-section6-swiper-button-prev",
					}}
					className="section-swiper">
					{homeSwiper1.map((data, index) => (
						<SwiperSlide key={index}>
							<div className="inner-flex inner-flex-common">
								<div className="sec6-swiper-img-container">
									<img src={data.img} alt={`slide-${index}`} />
								</div>
								<div className="image-description link-font-size bottom_text">
									<p className="uppercase">{data.content}</p>
								</div>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
				<div className="swiper-pagination section-swiper-pagination section-swiper-1 hidden-lg"></div>
			</div>
		</div>
	)
}

export default LifeGandhinagar
