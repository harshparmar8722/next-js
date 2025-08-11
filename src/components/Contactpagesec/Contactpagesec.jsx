"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import DOMPurify from "dompurify"
import { useRouter } from "next/navigation"
import WOW from "wowjs"
import "animate.css/animate.min.css"

function Contactpagesec({ common_page_list = {}, country_list, loggedInUserId = 243 }) {
	useEffect(() => {
		new WOW.WOW().init()
	}, [])

	const address = common_page_list?.contact_list?.[0]?.address
	const mapUrl = common_page_list?.contact_list?.[0]?.map_url
	const pageName = common_page_list?.page_name
	const primaryText = common_page_list?.primary_text_display

	const router = useRouter()

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		contact_no_display: "",
		contact_no: "",
		message: "",
		agree_tandc_display: false,
		country: "91",
		flag: "https://flagcdn.com/w40/in.webp",
		from_app: "true",
		logged_in_master_user_id: loggedInUserId,
		master_user_id: loggedInUserId,
		department: "Contact",
	})

	const [loading, setLoading] = useState(false)
	const [search, setSearch] = useState("")
	const [showCountryList, setShowCountryList] = useState(false)
	const [openToast, setOpenToast] = useState(false)

	useEffect(() => {
		setFormData((prev) => ({
			...prev,
			contact_no: `${prev.country} ${prev.contact_no_display}`,
		}))
	}, [formData.contact_no_display, formData.country])

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData({
			...formData,
			[name]: type === "checkbox" ? checked : value,
		})
	}

	const handleCountrySelect = (phonecode, flag) => {
		setFormData((prev) => ({
			...prev,
			country: phonecode,
			flag: flag,
		}))
		setShowCountryList(false)
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setLoading(true)
		try {
			const payload = {
				...formData,
				agree_tandc: formData.agree_tandc_display ? "1" : "0",
			}
			const response = await api.Contactdetailform(payload)
			if (response.success) {
				setOpenToast(true)
				setFormData({
					name: "",
					email: "",
					contact_no_display: "",
					contact_no: "",
					message: "",
					agree_tandc_display: false,
					country: "91",
					flag: "https://flagcdn.com/w40/in.webp",
					from_app: "true",
					logged_in_master_user_id: loggedInUserId,
					master_user_id: loggedInUserId,
					department: "Contact",
				})
				setSearch("")
				sessionStorage.setItem("formSubmitted", "true")
				Cookies.set("formSubmitted", "true")
				// setTimeout(() => {
				// 	router.push(`/contact/thankyou`)
				// }, 200)
			}
		} catch (err) {
			console.error("Error submitting form:", err)
		} finally {
			setLoading(false)
		}
	}

	const filteredCountryList = Array.isArray(country_list) ? country_list.filter((c) => c.phonecode.includes(search) || c.nicename.toLowerCase().includes(search.toLowerCase())) : []

	return (
		<section className="reecosys-section commonpage_form_section" id="reecosys-contact-section-1">
			<div className="container">
				<div className="commonpage_grid content-size-div-padding-top">
					<div className="inner-flex-commonpage">
						{primaryText && (
							<div className="content-size-div banner-content-size-div comonpage_discription">
								<p
									dangerouslySetInnerHTML={{
										__html: DOMPurify.sanitize(primaryText),
									}}></p>
							</div>
						)}

						{address && (
							<>
								<div className="content-size-div">
									<p className="title-color medium-sans-family capitalize wow fade_top" data-wow-delay="1s" data-wow-duration="0.3s">
										Address
									</p>
								</div>

								<div className="content-size-div wow FadeIn" data-wow-delay="1s" data-wow-duration="0.5s">
									<p>{address}</p>
								</div>

								<div className="outline-div-button button-div content-size-div-padding-top">
									<a href={mapUrl} target="_blank" rel="noopener noreferrer" style={{ width: "fit-content", display: "block" }}>
										<button className="the-palm-button view-map-btn button-style-primary-inverted">
											<div className="map-icon">
												<Image src="/images/icons/location-green.svg" alt={pageName || "map-icon"} width={20} height={20} />
											</div>
											<p>View on map</p>
										</button>
									</a>
								</div>
							</>
						)}
					</div>
					<div>
						<form onSubmit={handleSubmit} autoComplete="off">
							<div className="form_wrapper contact_form">
								<div className="contact_lable">
									<input id="name" name="name" type="text" className="form-control" required value={formData.name} onChange={handleChange} />
									<label className="md-lable" htmlFor="name">
										Name
									</label>
								</div>

								<div className="contact_lable">
									<input id="email" name="email" type="email" className="form-control" required value={formData.email} onChange={handleChange} />
									<label className="md-lable" htmlFor="email">
										Email
									</label>
								</div>

								<div className="contact_lable relative">
									<input
										id="contact_no"
										name="contact_no_display"
										type="tel"
										className="form-control contact-form"
										required
										value={formData.contact_no_display}
										onChange={handleChange}
									/>
									<label className="md-lable contact_code" htmlFor="contact_no">
										Mobile Number
									</label>
									<div className="conatct_number_input">
										<div
											className="country_code_data"
											onClick={(e) => {
												e.stopPropagation()
												setShowCountryList(!showCountryList)
											}}>
											<div className="contact_country_flag">
												<Image src={formData.flag} alt="flag" width={24} height={18} />
											</div>
											<div>&nbsp;+{formData.country}</div>
											<div>
												<i className="fa fa-angle-down" aria-hidden="true"></i>
											</div>
										</div>
									</div>
									{showCountryList && (
										<div className="country_code_list_data active" onClick={(e) => e.stopPropagation()}>
											<div className="search_c-code">
												<input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
											</div>
											<ul>
												{filteredCountryList.map((country, index) => (
													<li key={index} onClick={() => handleCountrySelect(country.phonecode, country.flag)}>
														<div className="contact_country_flag">
															<Image src={country.flag} alt="flag" width={24} height={18} />
														</div>
														<span className="display_country_code">+{country.phonecode}</span> {country.nicename}
													</li>
												))}
											</ul>
										</div>
									)}
								</div>

								<div className="contact_lable commentbox">
									<textarea id="message" name="message" className="form-control" required value={formData.message} onChange={handleChange} rows="4"></textarea>
									<label className="md-lable" htmlFor="message">
										Comment
									</label>
								</div>

								<p className="relative check_box_error get_update_text align_center">
									<input className="get_update_checkbox" type="checkbox" id="agree_tandc" name="agree_tandc_display" checked={formData.agree_tandc_display} onChange={handleChange} />
									<label className="darkgray-font" htmlFor="agree_tandc">
										Keep me updated.
									</label>
								</p>

								<div className="submit-button form_button submit-button-contact button-div filled-div-button">
									<button className="button-style orange-button" type="submit" disabled={loading}>
										<p>{loading ? "Please wait.." : "Submit"}</p>
									</button>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Contactpagesec
