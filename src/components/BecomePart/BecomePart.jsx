import React from "react"
import Image from "next/image"
import Link from "next/link"

function BecomePart({ other_banner_list_get, venture_full_list, homeOtherPage }) {
	return (
		<div className="main-container inner-flex inner-flex-small">
			<div className="section-title section-title-before relative " data-wow-duration="1s" data-wow-delay="0.3s">
				<h2>Become a part of The Palm</h2>
			</div>
			<div className="sec5-grid-container">
				{other_banner_list_get
					.filter((data) => data.admin_slug === homeOtherPage)
					.map((data, index) => (
						<div className="sec5-grid-box1 relative " data-wow-duration="1s" data-wow-delay={`${index * 0.3}s`} key={`other-${index}`}>
							<div className="inner-flex">
								<div className="sec5-grid-img-container relative">
									<Image
										src={data.banner_web_full ? `${data.banner_web_full}&w=784&h=560&q=100` : "/images/other/dummy_760.png"}
										alt={data.banner_title || "banner image"}
										width={784}
										height={560}
									/>
									<div className="otherPageOverlay"></div>
								</div>
								<div className="sec5-card-description inner-flex inner-flex-small">
									{data.banner_title && (
										<div className="sec5-text-container inner-flex inner-flex-smallest">
											<h3 className="capitalize wnr">{data.banner_title}</h3>
										</div>
									)}
									<Link href={data.slug || "#"}>
										<button className="the-palm-button button-style-primary channelPartnerBtn">
											<p className="uppercase">Know More</p>
										</button>
									</Link>
								</div>
							</div>
						</div>
					))}

				{venture_full_list.map((data, index) => (
					<div className="sec5-grid-box1 relative " data-wow-duration="1s" data-wow-delay={`${index * 0.3}s`} key={`venture-${index}`}>
						<div className="inner-flex">
							<div className="sec5-grid-img-container relative">
								<Image
									src={data.banner_web_full ? `${data.banner_web_full}&w=784&h=560&q=100` : "/images/other/dummy_760.png"}
									alt={data.banner_title || "banner image"}
									width={784}
									height={560}
								/>
								<div className="otherPageOverlay"></div>
							</div>
							<div className="sec5-card-description inner-flex inner-flex-small">
								{data.banner_title && (
									<div className="sec5-text-container inner-flex inner-flex-smallest">
										<h3 className="capitalize wnr">{data.banner_title}</h3>
									</div>
								)}
								<Link href={data.slug || "#"}>
									<button className="the-palm-button button-style-primary channelPartnerBtn">
										<p className="uppercase">Know More</p>
									</button>
								</Link>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default BecomePart
