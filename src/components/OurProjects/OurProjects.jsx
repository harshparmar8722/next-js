"use client"
import React, { useState } from "react"
import Image from "next/image"

function OurProjects({ projects_category = [], projects_status = [], projects_full_list_filtered = [] }) {
	const [filterObj, setFilterObj] = useState({
		filter_value_property_type: "Select Type",
		filter_value_status_type: "Select Type",
		filter_value_size_type: "Select Type",
	})
	const [deleteF, setDeleteF] = useState(false)

	const change_filter = () => {
		setDeleteF(true)
	}

	const remove_filters = () => {
		setFilterObj({
			filter_value_property_type: "Select Type",
			filter_value_status_type: "Select Type",
			filter_value_size_type: "Select Type",
		})
		setDeleteF(false)
	}

	return (
		<div className="main-container">
			<div className="inner-flex inner-flex-small">
				<div className="section-title section-title-before relative">
					<h2>Our Projects</h2>
				</div>
				<div className="project-filter-block property-type-list" id="home-project-grid-section">
					<div className="inner-flex inner-flex-smallest relative property-data">
						<p className="regular-sans-font-family">Property Type</p>
						<div className="select-division-filtrproject relative">
							<select
								value={filterObj.filter_value_property_type}
								onChange={(e) => setFilterObj({ ...filterObj, filter_value_property_type: e.target.value })}
								className="filter-input-box">
								<option value="Select Type">Select Type</option>
								{projects_category.map((data, i) => (
									<option value={data.category} key={i}>
										{data?.category}
									</option>
								))}
							</select>
							<div className="chevron-filter-icon">
								<img src="/images/icons/chevron-down-black.svg" alt="chevron-down-black" />
							</div>
						</div>
					</div>

					<div className="inner-flex inner-flex-smallest relative property-data">
						<p className="regular-sans-font-family">Construction Status</p>
						<div className="select-division-filtrproject relative">
							<select value={filterObj.filter_value_status_type} onChange={(e) => setFilterObj({ ...filterObj, filter_value_status_type: e.target.value })} className="filter-input-box">
								<option value="Select Type">Select Type</option>
								{projects_status.map((data, i) =>
									data.status === "ready to move in" ? (
										<option value="completed" key={i}>
											Completed
										</option>
									) : (
										<option value={data.status} key={i}>
											{data.status === "under construction" ? "Ongoing" : data.status}
										</option>
									)
								)}
							</select>
							<div className="chevron-filter-icon">
								<img src="/images/icons/chevron-down-black.svg" alt="chevron-down-black" />
							</div>
						</div>
					</div>

					<div className="items inner-flex inner-flex-smallest relative property-data">
						<p className="regular-sans-font-family">Size Type</p>
						<div className="select-division-filtrproject relative">
							<select value={filterObj.filter_value_size_type} onChange={(e) => setFilterObj({ ...filterObj, filter_value_size_type: e.target.value })} className="filter-input-box">
								<option value="Select Type">Select Type</option>
								<option value="3 Bhk">3 Bhk</option>
								<option value="4 Bhk">4 Bhk</option>
							</select>
							<div className="chevron-filter-icon">
								<img src="/images/icons/chevron-down-black.svg" alt="chevron-down-black" />
							</div>
						</div>
					</div>

					<div className="button_home_flex">
						<button className="aashray-button button-style-secondary uppercase btn-search w100" onClick={change_filter}>
							<p>Search</p>
						</button>
						{deleteF && (
							<button className="anmol-button button-style-black btn-padding-filter" onClick={remove_filters}>
								<span className="material-symbols-outlined">delete</span>
							</button>
						)}
					</div>
				</div>

				{projects_full_list_filtered?.length === 0 ? (
					<div className="section-title">
						<h2 style={{ textAlign: "center", padding: "5rem 0 0 0" }}>No Projects Found!</h2>
					</div>
				) : (
					<div className="section4-grid-container">
						{projects_full_list_filtered?.map((project, index) => (
							<div className="box box1 inner-flex inner-flex-common" key={index}>
								<a href={project.slug}>
									<div className="inner-flex">
										<div className="sec4-grid-img-container" style={{ backgroundColor: "#DEDEDE" }}>
											<Image
												src={project?.banner_data?.image_web_full ? `${project?.banner_data?.image_web_full}&h=800&w=800&q=100` : "/images/dummy-image/dummy-image-760X540.png"}
												alt={project.project_title}
												width={800}
												height={800}
												className="image-cover"
											/>
										</div>
										<div className="sec4-grid-text-container">
											<div className="subtitle-container flex-between">
												<div className="section-subtitle">
													<h4>{project.project_title}</h4>
												</div>
												<div className="explore-button">
													<p className="uppercase">explore now</p>
												</div>
											</div>
											<div className="section-content flex">
												<div className="desc">
													<div className="sec4-icon-container">
														<img src="/images/building-icon.svg" alt="" />
													</div>
													<p className="medium-sans-family gray-color">{project?.size_price}</p>
												</div>
												<div className="desc">
													<div className="sec4-icon-container">
														<img src="/images/location-icon.svg" alt="" />
													</div>
													<p className="medium-sans-family gray-color">{project?.location}</p>
												</div>
												<div className="desc">
													<div className="sec4-icon-container">
														{project?.construction?.progress_percent > 0 ? (
															<div className="progress">
																<span className="progress-left">
																	<span className="progress-bar"></span>
																</span>
																<span className="progress-right">
																	<span className="progress-bar"></span>
																</span>
																<div className="progress-value value_get">
																	<p>{project.construction.progress_percent}</p>
																</div>
															</div>
														) : (
															<div className="progress-consctruction progress_banner">
																<Image src="/images/icon/construction.svg" alt="" width={32} height={32} />
															</div>
														)}
													</div>
													<p className="medium-sans-family gray-color capitalize" style={{ paddingLeft: "0.1rem" }}>
														{project.project_id === 566 ? "Completed" : project.status}
													</p>
												</div>
											</div>
										</div>
									</div>
								</a>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default OurProjects
