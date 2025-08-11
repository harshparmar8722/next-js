"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay, EffectFade } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/effect-fade"

export default function SwiperBanner({ projects_full_list }) {
	const [mobile_header_f] = useState(false)

	return (
		<div className={`relative BannerSection ${mobile_header_f ? "active" : ""}`}>
			<Swiper
				className="ks-swiper-container home_div_height"
				spaceBetween={0}
				slidesPerView={1}
				loop={true}
				effect="fade"
				autoplay={{ delay: 3000 }}
				pagination={{ clickable: true, el: ".palm-banner-swiper-pagination" }}
				modules={[Pagination, Autoplay, EffectFade]}>
				{projects_full_list.map((project_data, index) => (
					<SwiperSlide key={index} className="ks-swiper-slide relative swiper-slide home_div_height">
						<div>
							{project_data.banner_data.image_web_type === "image" && (
								<div className="relative">
									<div className="section-1-image-container relative">
										<Image src={project_data?.banner_data?.image_web_full + "&w=1920&h=1080&q=100"} alt="project" width={1920} height={1080} className="" priority />
									</div>
									<div className="home_overlay"></div>
								</div>
							)}

							<div className="inner-flex inner-flex-small section1-box1">
								<div className="inner-flex inner-flex-smallest inner-flex-smallest-mobile text-left">
									<div className="label-box">
										<p className="white-color capitalize">{project_data?.project_id === 566 ? "Completed" : project_data?.status}</p>
									</div>

									<div className="banner-title">
										<h1 className="white-color tleft">{project_data?.project_title}</h1>
									</div>

									<div className="section-paragraph-2">
										<p className="white-color">{project_data?.size_price}</p>
									</div>
								</div>

								<Link href={`/${project_data?.slug}`}>
									<button className="the-palm-button button-style-white">
										<p className="uppercase">EXPLORE NOW</p>
									</button>
								</Link>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
			<div className="swiper-pagination section-swiper-pagination section-swiper-1" ng-if="isMobilescreen"></div>
		</div>
	)
}
