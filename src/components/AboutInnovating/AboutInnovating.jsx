"use client"

import React, { useEffect } from "react"
import Image from "next/image"
import WOW from "wowjs"
import "animate.css/animate.min.css"

function AboutInnovating() {
	useEffect(() => {
		new WOW.WOW({ live: false }).init()
	}, [])

	return (
		<div className="section6-wrapper inner-flex inner-flex-small">
			<div className="section6-header-section main-container flex-between">
				<div className="inner-flex inner-flex-small ">
					<div className="heading-section mobile_lr wow fadeIn" data-wow-duration="1s" data-wow-delay="0.3s">
						<div className="section-subtitle">
							<h4 className="uppercase">envisioning</h4>
						</div>
						<div className="section-title section-title-before-about relative wmax">
							<h2>
								redefining urban <br className="visible-xs" /> living
							</h2>
							<div className="border-abs"></div>
						</div>
					</div>

					<div className="about_flex_new_design about_flex_new_design_padding">
						<div className="altezza-sec2-wrapperx main-containerx flex relative aictop wow fadeIn" data-wow-duration="1s" data-wow-delay="0.4s">
							<div className="chid2 relative content_padding">
								<div className="text-container-2 inner-flex inner-flex-small wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.5s">
									<div className="section-subtitle">
										<h4 className="uppercase">Innovating Since 2017</h4>
									</div>
									<div className="section-content wow fadeIn" data-wow-duration="1s" data-wow-delay="0.7s">
										<p>
											The Palm Group, established in 2017 in Gandhinagar by visionary civil engineers Mr. Dinesh Santoki and Mr. Jashu Patel, is a leading name in real estate
											development. With over three decades of experience in the construction industry, the founders envisioned redefining urban living through innovative,
											high-quality residential and commercial projects that cater to contemporary lifestyles. Their dedication to quality, innovation, and functional design forms
											the foundation of the company's philosophy.
										</p>
									</div>
								</div>
							</div>
							<div className="chid1 relative" style={{ flexBasis: "50%" }}>
								<Image src="/images/about/about1.jpg" alt="About Image 1" width={600} height={400} style={{ height: "auto" }} />
							</div>
						</div>

						<div className="altezza-sec2-wrapperx direction_change main-containerx flex relative aictop wow fadeIn" data-wow-duration="1s" data-wow-delay="0.4s">
							<div className="chid1 relative" style={{ flexBasis: "50%" }}>
								<Image src="/images/about/about2.jpg" alt="About Image 2" width={600} height={400} style={{ height: "auto" }} />
							</div>
							<div className="chid2 relative content_padding">
								<div className="text-container-2 inner-flex inner-flex-small wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.5s">
									<div className="section-subtitle">
										<h4 className="uppercase">Shaping Skylines, Improving Community</h4>
									</div>
									<div className="section-content wow fadeIn" data-wow-duration="1s" data-wow-delay="0.7s">
										<p>
											Building on this strong foundation, the next generation—Mr. Arpit Santoki, Mr. Anand Santoki, Mr. Jugal Patel, and Mr. Anshul Patel—have infused the company
											with fresh perspectives and youthful energy, ensuring a balance of tradition and innovation. The Palm Group’s vision is to shape urban skylines and improve
											community living by crafting spaces that inspire, comfort, and elevate the quality of life. Their portfolio reflects a commitment to sustainability,
											meticulous attention to detail, and setting new benchmarks in the real estate industry.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default AboutInnovating
