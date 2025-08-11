import React from "react"
import Link from "next/link"

function ElevateLife({ home_list }) {
	return (
		<div className="home-section2-wrapper hide-tabx ">
			{(home_list?.home_title || home_list?.home_overview || home_list?.highlights_array?.length > 0) && (
				<div className="inner-flex inner-flex-medium section2-text-container">
					<div className="inner-flex inner-flex-small section2-container">
						<div className="section-title strude-font">
							<h2>Elevate Life</h2>
						</div>

						{home_list?.home_title && (
							<div className="section-subtitle">
								<h4>{home_list.home_title}</h4>
							</div>
						)}

						{home_list?.home_overview && (
							<div className="section-content">
								<p>{home_list.home_overview}</p>
							</div>
						)}
					</div>

					<br />

					<Link href="/about-us">
						<button className="the-palm-button button-style-primary">
							<p className="uppercase">about palm</p>
						</button>
					</Link>
				</div>
			)}

			<div className="section2-video-container main-container-fluid relative">
				<video autoPlay muted loop playsInline src="/images/section2-background.webm" style={{ transform: "scaleX(-1)" }} />
				<div className="home_overlay2 minhieght_video" />
			</div>
		</div>
	)
}

export default ElevateLife
