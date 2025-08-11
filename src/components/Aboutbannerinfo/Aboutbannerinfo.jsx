import React from "react"
import Image from "next/image"

function Aboutbannerinfo({ common_page_list }) {
	const isImage = common_page_list?.banner_web_type === "image" && common_page_list?.banner_web_full
	const isVideo = common_page_list?.banner_web_type === "video" && common_page_list?.banner_web_full
	return (
		<div>
			<div className="relative">
				<div className="relative">
					<div className="relative">
						<div className="section-1-image-container relative">
							{isImage && (
								<Image
									src={`${common_page_list?.banner_web_full}&h=1080&w=1903&q=100`}
									alt={common_page_list?.page_name || "banner image"}
									width={1903}
									height={1080}
									className="image-cover"
									style={{ objectFit: "cover", width: "100%", height: "auto" }}
								/>
							)}

							{isVideo && (
								<video autoPlay muted loop playsInline id="myVideo" style={{ width: "100%", display: "block", objectFit: "cover" }} className="gallery-images image-cover">
									<source src={common_page_list.banner_web_full} type="video/mp4" />
								</video>
							)}
						</div>
						<div className="home_overlay"></div>
					</div>

					<div className="inner-flex inner-flex-small section1-box1">
						<div className="inner-flex inner-flex-smallest text-left">
							<div className="label-boxx section-paragraph-2 wow fade_top" data-wow-duration="1s" data-wow-delay="0.3s">
								<p className="white-color capitalize">About</p>
								<br />
							</div>
							<div className="banner-title wow fade_top" data-wow-duration="1s" data-wow-delay="0.4s">
								<h1 className="white-color tleft" style={{ textTransform: "unset" }}>
									{common_page_list.title}
								</h1>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Aboutbannerinfo
