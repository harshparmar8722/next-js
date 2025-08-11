"use client"
import React, { useState, useEffect } from "react"
import DOMPurify from "dompurify"
import WOW from "wowjs"
import "animate.css/animate.min.css"

function ChannelpartnerHerobanner({ common_page_list }) {
	useEffect(() => {
		new WOW.WOW().init()
	}, [])

	const [isMobileScreen, setIsMobileScreen] = useState(false)

	useEffect(() => {
		const checkMobile = () => {
			setIsMobileScreen(window.innerWidth <= 768)
		}

		checkMobile()
		window.addEventListener("resize", checkMobile)
		return () => window.removeEventListener("resize", checkMobile)
	}, [])

	const pageName = common_page_list?.page_name
	const bannerWebType = common_page_list?.banner_web_type
	const bannerWebFull = common_page_list?.banner_web_full
	const bannerMobileFull = common_page_list?.banner_mobile_full
	const title = common_page_list?.title
	const primaryText = common_page_list?.primary_text_display
	return (
		<>
			<section className="reecosys-section relative" id="reecosys-contact-section-banner">
				<div className="commonpage_banner">
					{!isMobileScreen ? (
						<div style={{ height: "100%" }}>
							{bannerWebType === "image" && bannerWebFull && <img src={bannerWebFull + "&h=1080&w=1903&q=100"} alt={pageName} />}
							{bannerWebType === "video" && bannerWebFull && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={bannerWebFull} type="video/mp4" />
								</video>
							)}
						</div>
					) : (
						<div style={{ height: "100%" }}>
							{bannerWebType === "image" && bannerMobileFull && <img src={bannerMobileFull + "&h=700&w=500&q=100"} alt={pageName} />}

							{bannerWebType === "image" && !bannerMobileFull && bannerWebFull && <img src={bannerWebFull + "&h=700&w=500&q=100"} alt={pageName} />}

							{bannerWebType === "video" && bannerMobileFull && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={bannerMobileFull} type="video/mp4" />
								</video>
							)}

							{bannerWebType === "video" && !bannerMobileFull && bannerWebFull && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={bannerWebFull} type="video/mp4" />
								</video>
							)}
						</div>
					)}
				</div>

				<div className="black_overlay"></div>

				<div className="banner-text-half">
					<div className="banner-title">
						<h1 className="white-color">{pageName}</h1>
					</div>
				</div>
			</section>

			<section className="reecosys-section commonpage_form_section" id="reecosys-contact-section-1">
				<div className="main-container">
					{title && (
						<div className="inner-flex">
							<div className="section-information">
								<div className="section-title">
									<h2 className="capitalize wow fade_top" data-wow-delay="1s" data-wow-duration="0.3s">
										{title}
									</h2>
								</div>

								{primaryText && (
									<div className="content-size-div banner-content-size-div comonpage_discription wow fade_top" data-wow-delay="1s" data-wow-duration="0.5s">
										<p
											dangerouslySetInnerHTML={{
												__html: DOMPurify.sanitize(primaryText),
											}}></p>
									</div>
								)}
							</div>
						</div>
					)}
				</div>
			</section>
		</>
	)
}

export default ChannelpartnerHerobanner
