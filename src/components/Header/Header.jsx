"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

function Header({ headerdata, projectsFullList, socialLinks }) {
	const [dropdownCategory, setDropdownCategory] = useState("")
	const [dropdownShow, setDropdownShow] = useState(false)
	const [dropdownActive, setDropdownActive] = useState(null)
	const [mobileHeaderOpen, setMobileHeaderOpen] = useState(false)
	const [activeScreen, setActiveScreen] = useState("one")
	const [activeTab, setActiveTab] = useState("")
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 768)
		}

		handleResize()
		window.addEventListener("resize", handleResize)
		return () => window.removeEventListener("resize", handleResize)
	}, [])

	const categoryMap = new Map()
	headerdata?.forEach((item) => {
		if (item.category && !categoryMap.has(item.category)) {
			categoryMap.set(item.category, item)
		}
	})
	const headerCategoryList = Array.from(categoryMap.values())

	const handleCategoryClick = (category, e) => {
		e.preventDefault()
		e.stopPropagation()

		if (dropdownCategory === category) {
			setDropdownCategory("")
			setDropdownShow(false)
			setDropdownActive(null)
		} else {
			setDropdownCategory(category)
			setDropdownShow(true)
			setDropdownActive(category)
		}
	}

	const closeDropdown = () => {
		setDropdownShow(false)
		setDropdownCategory("")
		setDropdownActive(null)
	}

	const toggleMobileHeader = () => {
		setMobileHeaderOpen(!mobileHeaderOpen)
		if (!mobileHeaderOpen) {
			setActiveScreen("one")
		}
	}

	const changeScreen = (screen) => {
		setActiveScreen(screen)
	}

	const tabClicked = (tab) => {
		setActiveTab(tab)
	}

	const mobileHeaderClose = () => {
		setMobileHeaderOpen(false)
	}

	const activePath = ""

	return (
		<>
			<header className="header-wrapper relative" id="header-wrapper-the-palm">
				{/* Mobile Header */}
				{isMobile && (
					<>
						<div className="the-palm-logo header-logo">
							<Link href="/">
								<Image src="/images/the-palm-logo.svg" alt="the-palm-logo" width={160} height={40} style={{ height: "auto" }} />
							</Link>
						</div>

						<div className={`web-bar ${mobileHeaderOpen ? "active" : ""}`} onClick={toggleMobileHeader} role="button" tabIndex={0}>
							<div className="bar top"></div>
							<div className="bar middle"></div>
							<div className="bar bottom"></div>
						</div>
					</>
				)}

				{!isMobile && (
					<div className="header-flex">
						<div className="header-links-ul">
							<ul>
								{headerCategoryList.map((category_data, index) => (
									<li key={index} className="header-links-navbar web-link">
										<a href="#" onClick={(e) => handleCategoryClick(category_data.category, e)} className="header-navigation-project">
											<p className="capitalize">{category_data.category}</p>
											<div className={`header-navigation-links-arrow icon-container ${category_data.category === dropdownActive ? "active" : ""}`}>
												<Image src="/images/icon/down_arrow.svg" alt="" width={10} height={10} />
											</div>
										</a>
									</li>
								))}

								<li className="flex header-link" onClick={(e) => handleCategoryClick("partner", e)}>
									<a className="header-navigation-project" href="javascript:void(0)">
										<p className="capitalize">Partner With Us</p>
										<div className={`header-navigation-links-arrow icon-container ${dropdownCategory === "partner" ? "active" : ""}`}>
											<Image src="/images/icon/down_arrow.svg" alt="" width={10} height={10} />
										</div>
									</a>
								</li>

								<li className="flex header-link">
									<Link href="/about-us/" className="header-navigation-project">
										About
									</Link>
								</li>
								<li className="header-link">
									<Link href="/contact-us/" className="header-navigation-project">
										Contact
									</Link>
								</li>
							</ul>
						</div>

						<div className="the-palm-logo header-logo">
							<Link href="/">
								<Image src="/images/the-palm-logo.svg" alt="the-palm-logo" width={160} height={40} style={{ height: "auto" }} />
							</Link>
						</div>

						<div className="header-links-ul">
							<ul>
								<li>
									<button className="the-palm-button button-style-primary" onClick={() => console.log("Inquire Now Clicked")}>
										<p className="uppercase">Inquire Now</p>
									</button>
								</li>
							</ul>
						</div>
					</div>
				)}

				{!isMobile && dropdownShow && (
					<div className="menu-dropdown-web show_dropdown" onClick={(e) => e.stopPropagation()}>
						<div>
							<ul>
								{projectsFullList
									.filter((data) => data?.category === dropdownCategory)
									.map((data, idx) => (
										<li className="links-flex-column" key={idx} onClick={closeDropdown}>
											<Link href={`/${data.slug}/`}>
												<div className="dropdown_project_list">
													<div className="header_project_thum">
														{data?.banner_data?.image_web_type === "image" && (
															<img src="/images/other/dummy_125.jpg" data-hires={`${data?.banner_data?.image_web_full}&h=250&w=250`} alt="project" />
														)}
														{data?.banner_data?.image_web_type === "video" && (
															<video
																autoPlay
																muted
																loop
																playsInline
																style={{
																	width: "100%",
																	height: "100%",
																	display: "block",
																	objectFit: "cover",
																}}>
																<source src={data?.banner_data?.image_web_full} type="video/mp4" />
															</video>
														)}
													</div>
													<div className="dropdown_project_content dropdown_project_title">
														<h4 className="capitalize">{data?.project_title}</h4>
														<div className="dropdown_project_info_list">
															{data.size_price && (
																<div className="dropdown_project_info">
																	<div className="dropdown_project_img">
																		<img src="/images/icon/building.svg" alt="" />
																	</div>
																	<div className="capitalize mt4">
																		<p>{data.size_price}</p>
																	</div>
																</div>
															)}
															{data.location && (
																<div className="dropdown_project_info">
																	<div className="dropdown_project_img">
																		<img src="/images/icon/location.svg" alt="" />
																	</div>
																	<div className="capitalize mt2">
																		<p>{data.location}</p>
																	</div>
																</div>
															)}
															{data.construction && (
																<div className="dropdown_project_status dropdown_project_info">
																	<div className="progress-statuss">
																		{data.construction.progress_percent > 0 ? (
																			<div className="progress" data-percentage={data.construction.progress_percent}>
																				<span className="progress-left">
																					<span className="progress-bar" />
																				</span>
																				<span className="progress-right">
																					<span className="progress-bar" />
																				</span>
																				<div className="progress-value value_get">
																					<p>{data.construction.progress_percent}</p>
																				</div>
																			</div>
																		) : (
																			<div className="progress-consctruction progress_banner">
																				<img src="/images/icon/construction.svg" alt="" />
																			</div>
																		)}
																	</div>
																	<div className="capitalize">
																		<p>{data.project_id === 566 ? "Completed" : data.status}</p>
																	</div>
																</div>
															)}
														</div>
													</div>
												</div>
											</Link>
										</li>
									))}
							</ul>
						</div>
					</div>
				)}

				{!isMobile && dropdownCategory === "partner" && dropdownShow && (
					<div className="menu-dropdown-web menu-dropwdown-2 show_dropdown" onClick={(e) => e.stopPropagation()}>
						<div>
							<ul>
								{projectsFullList
									.filter((data) => data.admin_slug === "channel_partners" || data.admin_slug === "vendor" || data.admin_slug === "nri_corner" || data.admin_slug === "redevelopment")
									.map((data, index) => (
										<li className="links-flex-column" key={index} onClick={closeDropdown}>
											<Link href={`/${data.slug}/`}>
												<div className="dropdown_project_list" style={{ justifyContent: "center", alignItems: "center" }}>
													<div className="dropdown_project_content">
														<div className="dropdown_project_title">
															<h4 className={`capitalize ${activePath === `/${data.slug}/` ? "activeLink" : ""}`}>{data.banner_title}</h4>
														</div>
													</div>
												</div>
											</Link>
										</li>
									))}

								{projectsFullList.map((data, index) => (
									<li key={index}>
										<Link href={`/${data.slug}/`}>
											<div className="dropdown_project_list" style={{ justifyContent: "center", alignItems: "center" }}>
												<div className="dropdown_project_content">
													<div className="dropdown_project_title">
														<h4 className={`capitalize ${activePath === `/${data.slug}/` ? "activeLink" : ""}`}>Joint Development</h4>
													</div>
												</div>
											</div>
										</Link>
									</li>
								))}
							</ul>
						</div>
					</div>
				)}
			</header>

			{isMobile && (
				<div className={`mobile_drower relative ${mobileHeaderOpen ? "active" : ""}`}>
					<div className={`relative main_screen ${activeScreen}`}>
						<div className="screen_content">
							<div className={`screen_data screen_one ${activeScreen === "one" ? "active" : ""}`}>
								<div className="mobile_drower_content">
									<div>
										<ul className="main_drower_list main_drower_list_main">
											<li onClick={mobileHeaderClose}>
												<Link href="/">
													<p>Home</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											{headerCategoryList.map((data, index) => (
												<li
													key={index}
													onClick={() => {
														changeScreen("two")
														tabClicked(data.category)
														mobileHeaderClose()
													}}>
													<a href="#">
														<p>{data.category}</p>
														<span className="material-symbols-outlined black_filter">chevron_right</span>
													</a>
												</li>
											))}

											<li onClick={mobileHeaderClose}>
												<Link href="/channelpartner">
													<p className={activePath === "/channelpartner/" ? "secondary-color" : ""}>Channel Partner</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li onClick={mobileHeaderClose}>
												<Link href="/vendor">
													<p className={activePath === "/vendor" ? "secondary-color" : ""}>Vendor</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li onClick={mobileHeaderClose}>
												<Link href="/nricorner">
													<p className={activePath === "/nricorner" ? "secondary-color" : ""}>NRI Corner</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li onClick={mobileHeaderClose}>
												<Link href="/jointdevlopment">
													<p className={activePath === "/jointdevlopment" ? "secondary-color" : ""}>Joint Development</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li onClick={mobileHeaderClose}>
												<Link href="/about-us">
													<p className={activePath === "/about-us" ? "secondary-color" : ""}>About</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li onClick={mobileHeaderClose}>
												<Link href="/contact-us">
													<p className={activePath === "/contact-us" ? "secondary-color" : ""}>Contact</p>
													<span className="material-symbols-outlined black_filter">chevron_right</span>
												</Link>
											</li>

											<li className="flex-row alc no-border">
												{socialLinks?.instagram_url && (
													<div className="navigation-mobile-icon">
														<a href={socialLinks.instagram_url} target="_blank" rel="noopener noreferrer">
															<img src="/images/icon/instagram.svg" alt="instagram" />
														</a>
													</div>
												)}
												{socialLinks?.facebook_url && (
													<div className="navigation-mobile-icon">
														<a href={socialLinks.facebook_url} target="_blank" rel="noopener noreferrer">
															<img src="/images/icon/facebook.svg" alt="facebook" />
														</a>
													</div>
												)}
												{socialLinks?.twitter_url && (
													<div className="navigation-mobile-icon">
														<a href={socialLinks.twitter_url} target="_blank" rel="noopener noreferrer">
															<img src="/images/icon/twitter.svg" alt="twitter" />
														</a>
													</div>
												)}
												{socialLinks?.linkedin_url && (
													<div className="navigation-mobile-icon">
														<a href={socialLinks.linkedin_url} target="_blank" rel="noopener noreferrer">
															<img src="/images/icon/indeed.svg" alt="linkedin" />
														</a>
													</div>
												)}
												{socialLinks?.youtube_page_url && (
													<div className="navigation-mobile-icon">
														<a href={socialLinks.youtube_page_url} target="_blank" rel="noopener noreferrer">
															<img src="/images/icon/youtube.svg" alt="youtube" />
														</a>
													</div>
												)}
											</li>
										</ul>
									</div>
									<div className="w100">
										<div className="filled-div-button button-div w100">
											<button
												className="button-style button-style-black"
												onClick={() => {
													mobileHeaderClose()
												}}>
												<span className="material-symbols-outlined">chat</span>
												<p>Inquire Now</p>
											</button>
										</div>
									</div>
								</div>
							</div>

							<div className={`screen_data screen_two ${activeScreen === "two" ? "active" : ""}`}>
								<div className="mobile_drower_content">
									<div>
										<div className="back_screen" onClick={() => changeScreen("one")}>
											<span className="material-symbols-outlined">chevron_left</span>
											<p>Back</p>
										</div>
										<ul className="main_drower_list main_drower_list_gap Navigation-productList">
											{projectsFullList
												.filter((data) => data.category === activeTab)
												.map((data, index) => (
													<li key={index} className={activeTab === "Residential" ? "showContent" : ""} onClick={mobileHeaderClose}>
														<Link href={`/${data.slug}/`} className="relative inner_drawer">
															<div className="mobNavImg relative">
																<img
																	src="https://dummyimage.com/600x400/c1c1c1/c1c1c1"
																	data-hires={`${data.banners_data?.images[0]?.image_web_full}&w=700&h=800&q=100`}
																	alt={data.project_title}
																/>
															</div>
															<div className="mobNavContent">
																<div>
																	<h3 className="white-colorx black-color">{data.project_title}</h3>
																</div>
																<div className="detail-banner-flex dropdown_project_info_list">
																	<div>
																		<div className="banner-icon mobile_icon">
																			<img src="/images/icons/building-white.svg" alt={`${data.project_title} Building Icon`} />
																		</div>
																		<div className="small_font">
																			<p className="white-colorx black-color">{data.size_price}</p>
																		</div>
																	</div>
																	<div>
																		<div className="banner-icon mobile_icon">
																			<img src="/images/icons/location-white.svg" alt={`${data.project_title} Location Icon`} />
																		</div>
																		<div className="small_font">
																			<p className="white-colorx black-color">{data.location}</p>
																		</div>
																	</div>
																	<div>
																		<div className="banner-icon mobile_icon">
																			<div className="progress-statuss">
																				{data.construction?.progress_percent > 0 ? (
																					<div className="progress" data-percentage={data.construction.progress_percent}>
																						<span className="progress-left">
																							<span className="progress-bar"></span>
																						</span>
																						<span className="progress-right">
																							<span className="progress-bar"></span>
																						</span>
																						<div className="progress-value value_get">
																							<p style={{ color: "#000" }}>{data.construction.progress_percent}</p>
																						</div>
																					</div>
																				) : (
																					<div className="progress-consctruction progress_banner">
																						<img src="/images/icon/construction.svg" alt="" style={{ filter: "invert(0)" }} />
																					</div>
																				)}
																			</div>
																		</div>
																		<div className="capitalize small_font">
																			<p className="white-colorx black-color capitalize">{data.project_id === 566 ? "Completed" : data.status}</p>
																		</div>
																	</div>
																</div>
															</div>
														</Link>
													</li>
												))}
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}

			{(dropdownShow || mobileHeaderOpen) && (
				<div
					className="quickEnquiryOverlay inqury_active"
					onClick={() => {
						closeDropdown()
						mobileHeaderClose()
					}}
				/>
			)}
		</>
	)
}

export default Header
