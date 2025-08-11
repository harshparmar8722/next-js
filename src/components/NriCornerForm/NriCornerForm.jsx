"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import WOW from "wowjs"
import DOMPurify from "dompurify"
import "animate.css/animate.min.css"
import { api } from "@/helper/api.interceptor"
import "./NriCornerForm.css"
import TextField from "@mui/material/TextField"

function NriCornerForm({ common_page_list = {}, country_list, loggedInUserId = 243 }) {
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
		const newErrors = {}

		if (!formData.name.trim()) newErrors.name = "Please enter Name"
		if (!formData.contact_no_display.trim()) newErrors.contact_no_display = "Please enter Mobile Number"
		if (!formData.email.trim()) newErrors.email = "Please enter Email"
		if (!formData.message.trim()) newErrors.message = "Please enter Message"

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors)
			return
		}

		setErrors({})
		setLoading(true)
		try {
			const payload = {
				...formData,
				agree_tandc: formData.agree_tandc_display ? "1" : "0",
			}
			const response = await api.Nridetailform(payload)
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
			}
		} catch (err) {
			console.error("Error submitting form:", err)
		} finally {
			setLoading(false)
		}
	}

	const filteredCountryList = Array.isArray(country_list) ? country_list.filter((c) => c.phonecode.includes(search) || c.nicename.toLowerCase().includes(search.toLowerCase())) : []
	return (
		<div>
			<section className="reecosys-section commonpage_form_section form_padding" id="reecosys-contact-section-1">
				<div className="main-container mobile_width">
					<div class="inner-flex" ng-if="common_page_list.title">
						<div class="section-information">
							<div class="section-title">
								<h2 class="capitalize">{common_page_list?.title}</h2>
							</div>
						</div>
					</div>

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
						</div>
						<div>
							<form onSubmit={handleSubmit} autoComplete="off">
								<div className="form_wrapper contact_form">
									<div className="contact_lable">
										{/* <input
											id="name"
											name="name"
											type="text"
											className="form-control"
											value={formData.name}
											onChange={handleChange}
											tabIndex={1}
											aria-required="true"
											aria-invalid="true"
										/>
										<label className="md-lable" htmlFor="name">
											Name
										</label> */}
										<TextField id="outlined-basic" label="Outlined" variant="outlined" className="form-control" />
									</div>

									<div className="contact_lable relative">
										<input
											id="contact_no"
											name="contact_no_display"
											type="tel"
											className="form-control contact-form"
											value={formData.contact_no_display}
											onChange={handleChange}
											minLength={6}
											maxLength={15}
											tabIndex={2}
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
													<img src={formData.flag} alt="flag" />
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
																<img src={country.flag} alt="flag" />
															</div>
															<span className="display_country_code">+{country.phonecode}</span> {country.nicename}
														</li>
													))}
												</ul>
											</div>
										)}
									</div>

									<div className="contact_lable">
										<input id="email" name="email" type="email" className="form-control" value={formData.email} onChange={handleChange} tabIndex={3} />
										<label className="md-lable" htmlFor="email">
											Email
										</label>
									</div>

									{/* Message Field */}
									<div className="contact_lable commentbox">
										<input id="message" name="message" type="text" className="form-control" value={formData.message} onChange={handleChange} tabIndex={4} />
										<label className="md-lable" htmlFor="message">
											Message
										</label>
									</div>

									{/* Agree to T&C */}
									<p className="relative check_box_error get_update_text align_center">
										<input
											className="get_update_checkbox"
											type="checkbox"
											id="AgreeTandC"
											name="agree_tandc_display"
											checked={formData.agree_tandc_display}
											onChange={handleChange}
											tabIndex={5}
										/>
										<label className="darkgray-font" htmlFor="AgreeTandC">
											Keep me updated.
										</label>
									</p>

									{/* Submit Button */}
									<div className="submit-button form_button submit-button-contact button-div filled-div-button">
										<button className="button-style orange-button" type="submit" disabled={loading} tabIndex={6}>
											{loading ? (
												<>
													<div className="loading_btn"></div>
													<p>Please wait..</p>
												</>
											) : (
												<p>Submit</p>
											)}
										</button>
									</div>
								</div>
							</form>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default NriCornerForm
