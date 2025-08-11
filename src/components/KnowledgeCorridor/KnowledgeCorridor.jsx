"use client"
import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"

function KnowledgeCorridor() {
	const homeSwiper1 = [
		{
			content: "National Institute of Design (NID)",
			img: "/images/home-swiper2/sec8-swiper-img1.webp",
		},
		{
			content: "Indian Institute of Technology (IIT), Gandhinagar",
			img: "/images/home-swiper2/sec8-swiper-img2.webp",
		},
		{
			content: "Gujarat National Law University (GNLU)",
			img: "/images/home-swiper2/sec8-swiper-img3.webp",
		},
		{
			content: "Pundit Deendayal Energy University (PDEU)",
			img: "/images/home-swiper2/pandit-deendayal-energy-university.webp",
		},
		{
			content: "Gujarat Forensic Sciences University",
			img: "/images/home-swiper2/gujarat-forensic.webp",
		},
		{
			content: "National Institute of Fashion Technology (NIFT)",
			img: "/images/home-swiper2/NIFT.webp",
		},
		{
			content: "Dhirubhai Ambani Institute of Information and Communication Technology (DAIICT)",
			img: "/images/home-swiper2/daiict.webp",
		},
		{
			content: "Nirma University",
			img: "/images/home-swiper2/Nirma University.webp",
		},
	]
	return (
		<div className="section8-wrapper inner-flex inner-flex-small">
			<div className="section8-header-section main-container flex-between">
				<div className="inner-flex inner-flex-small sec8-text-container">
					<div className="heading-section" data-aos="fade-up" data-aos-delay="300">
						<div className="section-subtitle">
							<h4 className="uppercase">The Know-How’s Of</h4>
						</div>
						<div className="section-title section-title-before relative">
							<h2>Knowledge Corridor</h2>
						</div>
					</div>
					<div className="section-content" data-aos="fade-up" data-aos-delay="500">
						<p>
							Having more than nine National level Universities and state-of-the-art schools in proximity, Gandhinagar has a very unique educational culture, creating ideal conditions
							for growing families. For years families have migrated to Gandhinagar keeping education for their young generation in mind.
						</p>
					</div>
				</div>

				<div className="swiper-controllers hidden-xs hidden-sm">
					<div className="arrow-container flex hidden-xs hidden-sm">
						<div className="left-arrow-icon-container home-section6-swiper-button-prev">
							<img src="/images/arrow-right.svg" alt="prev" />
						</div>
						<div className="right-arrow-icon-container home-section6-swiper-button-next">
							<img src="/images/arrow-right.svg" alt="next" />
						</div>
					</div>
				</div>
			</div>

			<div className="section8-swiper-container" data-aos="fade-up" data-aos-delay="700">
				<Swiper
					modules={[Navigation]}
					spaceBetween={30}
					slidesPerView={2}
					loop={false}
					navigation={{
						nextEl: ".home-section8-swiper-button-next",
						prevEl: ".home-section8-swiper-button-prev",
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

export default KnowledgeCorridor
