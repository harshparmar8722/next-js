"use client"
import React, { useState } from "react"
import { api } from "@/helper/api.interceptor"

function Contactherobanner({ common_page_list, isMobilescreen }) {
	const isImage = common_page_list?.banner_web_type === "image"
	const isVideo = common_page_list?.banner_web_type === "video"

	return (
		<>
			<section className="reecosys-section relative" id="reecosys-contact-section-banner">
				<div className="commonpage_banner">
					{!isMobilescreen && (
						<div style={{ height: "100%" }}>
							{isImage && common_page_list?.banner_web_full && <img src={`${common_page_list.banner_web_full}&h=1080&w=1903&q=100`} alt={common_page_list.page_name} />}
							{isVideo && common_page_list?.banner_web_full && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={common_page_list.banner_web_full} type="video/mp4" />
								</video>
							)}
						</div>
					)}

					{isMobilescreen && (
						<div style={{ height: "100%" }}>
							{isImage && common_page_list?.banner_mobile_full && <img src={`${common_page_list.banner_mobile_full}&h=700&w=500&q=100`} alt={common_page_list.page_name} />}
							{isImage && common_page_list?.banner_web_full && !common_page_list?.banner_mobile_full && (
								<img src={`${common_page_list.banner_web_full}&h=700&w=500&q=100`} alt={common_page_list.page_name} />
							)}
							{isVideo && common_page_list?.banner_mobile_full && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={common_page_list.banner_mobile_full} type="video/mp4" />
								</video>
							)}
							{isVideo && common_page_list?.banner_web_full && !common_page_list?.banner_mobile_full && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={common_page_list.banner_web_full} type="video/mp4" />
								</video>
							)}
						</div>
					)}
				</div>

				<div className="black_overlay"></div>

				<div className="banner-text-half">
					<div className="banner-title">
						<h1 className="white-color">{common_page_list?.banner_title}</h1>
					</div>
				</div>
			</section>
		</>
	)
}

export default Contactherobanner
