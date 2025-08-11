"use client"
import React from "react"
import Image from "next/image"
import "./Footer.css"
import Link from "next/link"

function Footer({ base_url, activePath, projects_full_list, home_list }) {
	return (
		<div className="the-palm-page-wrapper footer-wrapper relative" id="footer-wrapper-the-palm">
			<section className="footer-section1 section-padding relative" id="the-palm-footer-section-1">
				<div className="main-container-footer">
					<div className="footer-mobile">
						<div className="inner-flex inner-flex-small">
							<div className="footer-heading-section">
								<h3>Effortless Partnership with Our Mobile App</h3>
							</div>
							<div className="footer-hero-img-container">
								<Image src="/images/footer-hero-image.webp" alt="" width={600} height={400} style={{ height: "auto" }} />
							</div>
							<div className="link-font-size">
								<p>
									Enhance your partnership experience with the The Palm mobile app. Designed for ease and efficiency, our app offers a range of features to streamline your
									interactions and keep you connected with us.
								</p>
							</div>
							<div className="footer-icon-grid">
								{[
									{ icon: "footer-sec1-icon1.webp", text: "Project Updates" },
									{ icon: "footer-sec1-icon2.webp", text: "Document Access" },
									{ icon: "footer-sec1-icon3.webp", text: "Billing" },
									{ icon: "footer-sec1-icon4.webp", text: "Performance Tracking" },
									{ icon: "footer-sec1-icon5.webp", text: "Notifications" },
									{ icon: "footer-sec1-icon6.webp", text: "Support Requests" },
								].map((item, index) => (
									<div className={`item item${index + 1} flex`} key={index}>
										<div className={`icon-container icon${index + 1}-container`}>
											<Image src={`/images/footer/${item.icon}`} alt="" width={50} height={50} style={{ height: "auto" }} />
										</div>
										<div className="link-font-size">
											<p>{item.text}</p>
										</div>
									</div>
								))}
							</div>

							<div className="download-stores flex">
								<div className="google-play-button">
									<div className="img-container">
										<Link href="https://play.google.com/store/apps/details?id=com.application.thepalm&pcampaignid=web_share" target="_blank">
											<Image src="/images/play-store.svg" alt="Play Store" width={150} height={50} style={{ height: "auto" }} />
										</Link>
									</div>
								</div>
								<div className="app-store-button">
									<div className="img-container">
										<Link href="https://apps.apple.com/in/app/the-palm-app/id6737419785" target="_blank">
											<Image src="/images/app-store.svg" alt="App Store" width={150} height={50} style={{ height: "auto" }} />
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="footer-hero-img-container">
						<Image src="/images/footer-hero-image.webp" alt="" width={600} height={400} style={{ height: "auto" }} />
					</div>
					<div className="footer-sec1-text-container">
						<div className="inner-flex inner-flex-big">
							<div className="inner-flex inner-flex-small">
								<div className="footer-heading-section">
									<h3 className="uppercase">Effortless Partnership with Our Mobile App</h3>
								</div>
								<div className="link-font-sizex content-size-div">
									<p>
										Enhance your partnership experience with the The Palm mobile app. Designed for ease and efficiency, our app offers a range of features to streamline your
										interactions and keep you connected with us.
									</p>
								</div>

								<div className="footer-icon-grid ">
									{["Project Updates", "Document Access", "Billing", "Performance Tracking", "Notifications", "Support Requests"].map((text, index) => (
										<div className={`item item${index + 1} flex`} key={index}>
											<div className={`icon-container icon${index + 1}-container`}>
												<Image src={`/images/footer/footer-sec1-icon${index + 1}.webp`} alt="" width={50} height={50} style={{ height: "auto" }} />
											</div>
											<div className="link-font-sizex content-size-div">
												<p>{text}</p>
											</div>
										</div>
									))}
								</div>
							</div>

							<div className="download-app inner-flex inner-flex-common">
								<div className="section-paragraph">
									<p>
										<span>Download the app from</span>
									</p>
								</div>
								<div className="download-stores flex">
									<Link href="https://play.google.com/store/apps/details?id=com.application.thepalm&pcampaignid=web_share" target="_blank" className="google-play-button">
										<div className="img-container">
											<Image src="/images/play-store.svg" alt="" width={150} height={50} />
										</div>
									</Link>
									<Link href="https://apps.apple.com/in/app/the-palm-app/id6737419785" target="_blank" className="app-store-button">
										<div className="img-container">
											<Image src="/images/app-store.svg" alt="" width={150} height={50} />
										</div>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="footer-section2 section-padding relative" id="the-palm-footer-section-2">
				<div className="inner-flex inner-flex-big main-container">
					<div className="footer-mobile">
						<div className="footer-top-container">
							<div className="logo-section inner-flex inner-flex-small">
								<div className="logo-container">
									<Image src="/images/the-palm-logo-white.svg" alt="the-palm-logo" width={150} height={50} style={{ height: "auto" }} />
								</div>
								<div className="contact-list">
									<ul className="inner-flex">
										<li>
											<div className="icon-container footer_hover">
												<Image src="/images/phone.svg" alt="" width={20} height={20} />
											</div>
											<div className="label">
												<Link href="tel:917434006001">
													<p>+91 74340 06001</p>
												</Link>
											</div>
										</li>
										<li>
											<div className="icon-container footer_hover">
												<Image src="/images/mail.svg" alt="" width={20} height={20} />
											</div>
											<div className="label">
												<Link href="mailto:marketing@thepalm.in">
													<p>marketing@thepalm.in</p>
												</Link>
											</div>
										</li>
										<li>
											<div className="icon-container">
												<Image src="/images/map-pin.svg" alt="" width={20} height={20} />
											</div>
											<div className="label footer_hover">
												<Link href="https://maps.app.goo.gl/H5phrB1YpDZqiwHT6" target="_blank" rel="noopener noreferrer">
													<p>
														Altezza, Opp. Swagat Pelican, <br /> Palm road, Sargasan Gandhinagar
													</p>
												</Link>
											</div>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
					<div className="footer-top-container hide-tab-mobile">
						<div className="list-section">
							<div className="list-container">
								<div className="list list1 inner-flex inner-flex-small">
									<div className="list-title">
										<h5 className="uppercase">navigation</h5>
									</div>
									<ul className="hide-tab">
										<li>
											<Link href="/" className={activePath === "/" ? "active" : ""}>
												Home
											</Link>
										</li>
										<li>
											<Link href="/about-us" className={activePath === "/about-us" ? "active" : ""}>
												About Us
											</Link>
										</li>
										<li>
											<Link href="/projects" className={activePath === "/projects" ? "active" : ""}>
												Projects
											</Link>
										</li>
										<li>
											<Link href="/channelpartner" className={activePath === "/channelpartner" ? "active" : ""}>
												Channel Partner
											</Link>
										</li>
										<li>
											<Link href="/cp-policy" className={activePath === "/cp-policy" ? "active" : ""}>
												CP Policy
											</Link>
										</li>
										<li>
											<Link href="/vendor" className={activePath === "/vendor" ? "active" : ""}>
												Vendor
											</Link>
										</li>
										<li>
											<Link href="/nricorner" className={activePath === "/nricorner" ? "active" : ""}>
												NRI Corner
											</Link>
										</li>
										<li>
											<Link href="/jointdevlopment" className={activePath === "/jointdevlopment" ? "active" : ""}>
												Joint Development
											</Link>
										</li>
										<li>
											<Link href="/privacy-policy" className={activePath === "/privacy-policy" ? "active" : ""}>
												Privacy Policy
											</Link>
										</li>
										<li>
											<Link href="/contact-us" className={activePath === "/contact-us" ? "active" : ""}>
												Contact Us
											</Link>
										</li>
									</ul>
								</div>

								<div className="list list2 inner-flex inner-flex-small">
									<div className="list-title">
										<h5 className="uppercase">Our Projects</h5>
									</div>
									<ul className="hide-tab">
										{projects_full_list?.map((data, index) => (
											<li key={index}>
												<Link href={`/${data.slug}/`} className={activePath === `/${data.slug}/` ? "active" : ""}>
													{data.project_title}
												</Link>
											</li>
										))}
									</ul>
								</div>

								<div className="list list4 inner-flex inner-flex-small">
									<div className="list-title">
										<h5 className="uppercase">Socials</h5>
									</div>
									<ul className="hide-tab">
										{home_list?.instagram_url && (
											<li>
												<Link href={home_list?.instagram_url} target="_blank" rel="noopener noreferrer">
													Instagram
												</Link>
											</li>
										)}
										{home_list?.facebook_url && (
											<li>
												<Link href={home_list?.facebook_url} target="_blank" rel="noopener noreferrer">
													Facebook
												</Link>
											</li>
										)}
										{home_list?.youtube_page_url && (
											<li>
												<Link href={home_list?.youtube_page_url} target="_blank" rel="noopener noreferrer">
													Youtube
												</Link>
											</li>
										)}
										{home_list?.linkedin_url && (
											<li>
												<Link href={home_list?.linkedin_url} target="_blank" rel="noopener noreferrer">
													LinkedIn
												</Link>
											</li>
										)}
										{home_list?.twitter_url && (
											<li>
												<Link href={home_list?.twitter_url} target="_blank" rel="noopener noreferrer">
													X (Twitter)
												</Link>
											</li>
										)}
									</ul>
								</div>
							</div>
						</div>

						<div className="logo-section inner-flex inner-flex-small">
							<div className="logo-container">
								<Image src="/images/the-palm-logo-white.svg" alt="the-palm-logo" width={200} height={60} style={{ height: "auto" }} />
							</div>
							<div className="contact-list">
								<ul className="inner-flex">
									<li>
										<div className="icon-container">
											<Image src="/images/phone.svg" alt="phone" width={24} height={24} />
										</div>
										<div className="label footer_hover">
											<p>
												<Link href="tel:917434006001">+91 74340 06001</Link>
											</p>
										</div>
									</li>
									<li>
										<div className="icon-container">
											<Image src="/images/mail.svg" alt="mail" width={24} height={24} />
										</div>
										<div className="label footer_hover">
											<p>
												<Link href="mailto:marketing@thepalm.in">marketing@thepalm.in</Link>
											</p>
										</div>
									</li>
									<li>
										<div className="icon-container">
											<Image src="/images/map-pin.svg" alt="map-pin" width={24} height={24} />
										</div>
										<div className="label footer_hover" style={{ textAlign: "left" }}>
											<p>
												<Link href="https://maps.app.goo.gl/H5phrB1YpDZqiwHT6" target="_blank" rel="noopener noreferrer">
													Altezza, Opp. Swagat Pelican,
													<br />
													Palm road, Sargasan Gandhinagar
												</Link>
											</p>
										</div>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default Footer
