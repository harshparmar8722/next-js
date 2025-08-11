"use client"
import React, { useState, useEffect } from "react"
import Image from "next/image"
import WOW from "wowjs"

function AboutElevateLife() {
	const [readMore, setReadMore] = useState(false)

	useEffect(() => {
		new WOW.WOW().init()
	}, [])

	const toggleReadMore = () => setReadMore(!readMore)
	return (
		<div className="section6-wrapper inner-flex inner-flex-small">
			<div className="section6-header-section main-container flex-between">
				<div className="inner-flex inner-flex-small">
					<div className="">
						<div className="about_flex_new_design">
							<div className="altezza-sec2-wrapperx main-containerx flex relative aictop wow fadeIn" data-wow-duration="1s" data-wow-delay="0.4s">
								<div className="chid2 relative content_padding mobile_lr">
									<div className="text-container-2 inner-flex inner-flex-small wow fade_top" data-wow-duration="1s" data-wow-delay="0.5s">
										<div className="section-subtitle">
											<h4 className="uppercase">Motto</h4>
										</div>
										<div className="section-title strude-font">
											<h2>Elevate Life</h2>
										</div>
										<div className="section-content" style={{ width: "100%" }}>
											<p className={!readMore ? "ellips_5" : ""}>
												“Elevate Life” embodies The Palm Group’s holistic vision of creating spaces that enhance every dimension of human experience—lifestyle, family,
												business, health, education, and spirituality.
												<br />
												<br />
												The Palm Group designs residences and workspaces that combine modern aesthetics with comfort, promoting community and fostering connections. Their
												commercial spaces support entrepreneurial ambitions, driving growth and innovation. Iconic structures not only meet functional needs but also symbolize
												achievement and prestige.
												<br />
												<br />
												Health and well-being are integral to their projects, featuring facilities for active living and serene spaces for personal growth and reflection.
												Proximity to schools and learning hubs underscores their commitment to education and lifelong learning. The Palm Group delivers transformative
												experiences that uplift individuals and communities by integrating thoughtful designs, green landscapes, and innovative amenities.
											</p>
											<div className="read_more_about">
												<button className="readmore_button font_18 readmoreclick" onClick={toggleReadMore}>
													<p>READ {readMore ? "LESS" : "MORE"}</p>
												</button>
											</div>
										</div>
									</div>
								</div>

								<div className="chid1 relative" style={{ flexBasis: "50%" }}>
									<Image src="/images/about/about3.jpg" alt="About Image" width={600} height={400} style={{ height: "auto" }} />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default AboutElevateLife
