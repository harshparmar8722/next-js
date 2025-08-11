"use client"
import React, { useEffect } from "react"
import WOW from "wowjs"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import "./WeaverBirdSection.css"

function WeaverBirdSection({ aboutSwiper = [], isMobilescreen = false }) {
	useEffect(() => {
		new WOW.WOW().init()
	}, [])

	return (
		<>
			<section className="the-palm-section relative section-padding f9_bg color_change_section mobilepdb0" id="the-palm-home-section-6">
				<div className="section6-wrapper inner-flex inner-flex-small">
					<div className="section6-header-section main-container flex-between">
						<div className="inner-flex inner-flex-small sec6-text-container mobile_lr">
							<div className="heading-section wow fadeIn" data-wow-duration="1s" data-wow-delay="0.3s">
								<div className="section-subtitle">
									<h4 className="uppercase">Mascot</h4>
								</div>
								<div className="section-title section-title-before-about relative wmax">
									<h2>The Weaver Bird</h2>
									<div className="border-abs"></div>
								</div>
							</div>
							<div className="section-content wow fadeIn" data-wow-duration="1s" data-wow-delay="0.5s">
								<p>
									The weaver bird, known for crafting intricate and functional nests, symbolizes The Palm Group’s philosophy of blending creativity, precision, and care. Like the
									weaver bird, The Palm Group aims to create spaces that are not just functional but inspiring, enhancing lives through thoughtful design and purposeful execution.
								</p>
							</div>
						</div>
					</div>

					<div className="section6-swiper-container wow fadeIn" data-wow-duration="1s" data-wow-delay="0.7s">
						<div className="main-container">
							<div className="relative">
								<div className="about_full_img">
									<div className="hidden-xs">
										<Image src="/images/about/about4.jpg" alt="The Weaver Bird Desktop" width={1200} height={700} priority />
									</div>
									<div className="visible-xs">
										<Image src="/images/about/about4_mobile.jpg" alt="The Weaver Bird Mobile" width={600} height={800} priority />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<div className="section4_about_parallax">
				<div className="sticky_fullwrapper">
					<div className="relative">
						<div className="center_text textup_wrapper">
							<div className="inner-flex inner-flex-common">
								<div className="section-content">
									<p className="white white-color">The Symbol of Care and Growth</p>
								</div>
								<div className="section-content">
									<p className="white white-color">
										The Palm Group’s logo features a palm of a hand at its base, representing care and commitment, and layered leaves of a palm tree above, symbolizing growth and
										progress. This design encapsulates the company’s mission to nurture environments where individuals and communities can thrive, reflecting its dedication to
										elevating every dimension of life.
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Desktop view images */}
					<div className="three_block_container hidden-xs">
						<div className="three_block">
							<div className="img1 about_img_div">
								<Image src="/images/about/img1.png" alt="" className="wmax" width={400} height={300} />
							</div>
							<div className="img2 about_img_div">
								<Image src="/images/about/img2.png" alt="" className="wmax" width={400} height={300} />
							</div>
							<div className="img3 about_img_div">
								<Image src="/images/about/img3.png" alt="" className="wmax" width={400} height={300} />
							</div>
						</div>
					</div>

					{/* Mobile swiper view */}
					<div className="visible-xs about_swiper">
						<div className="section6-swiper-container wow fadeIn" data-wow-duration="1s" data-wow-delay="0.7s">
							<div className="relative">
								<Swiper modules={[Pagination]} pagination={{ clickable: true }} className="section-swiper-1">
									{aboutSwiper.map((data, index) => (
										<SwiperSlide key={index}>
											<div className="inner-flex inner-flex-common">
												<div className="sec6-swiper-img-containerx">
													<Image src={data.img} alt="" width={400} height={300} />
												</div>
												{/* Uncomment this if content is needed */}
												{/* <div className="image-description link-font-size bottom_text">
                                                <p className="uppercase">{data.content}</p>
                                            </div> */}
											</div>
										</SwiperSlide>
									))}
								</Swiper>

								{isMobilescreen && <div className="swiper-pagination section-swiper-pagination section-swiper-1" />}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default WeaverBirdSection
