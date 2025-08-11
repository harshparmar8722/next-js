"use client"

import { api } from "@/helper/api.interceptor"
import React, { useState } from "react"

export default function JointForm({ country_list }) {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		plot: "",
		contact_no_display: "",
		country: "",
		flag: "",
		comunicationaddress: "",
		permissible: "",
		plot_l: "",
		town: "",
		road: "",
		landmark: "",
		fplot_n: "",
		market_rate: "",
		remarks: "",
		agree_tandc_display: false,
	})

	const [countryDropdownOpen, setCountryDropdownOpen] = useState(false)
	const [projectDropdownOpen, setProjectDropdownOpen] = useState(false)
	const [search, setSearch] = useState("")
	const [loading, setLoading] = useState(false)

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData({
			...formData,
			[name]: type === "checkbox" ? checked : value,
		})
	}

	const handleCountrySelect = (phonecode, flag) => {
		setFormData({ ...formData, country: phonecode, flag })
		setCountryDropdownOpen(false)
	}

	const handleProjectSelect = (project) => {
		setFormData({ ...formData, permissible: project })
		setProjectDropdownOpen(false)
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setLoading(true)
		try {
			const res = await api.Contactdetailform()
			console.log("Form submitted successfully:", res.data)
			alert("Form submitted successfully!")
		} catch (err) {
			console.error("Error submitting form:", err)
			alert("Failed to submit form")
		}
		setLoading(false)
	}

	return (
		<div className="container">
			<form id="jointform" name="jointform" autoComplete="off" onSubmit={handleSubmit}>
				<div className="form_wrapper contact_form joint_form_flex">
					<div className="contact_lable">
						<input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="form-control" tabIndex="1" />
						<label className="md-lable" htmlFor="name">
							Name
						</label>
					</div>

					<div className="contact_lable">
						<input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="off" className="form-control" tabIndex="2" />
						<label className="md-lable" htmlFor="email">
							Email
						</label>
					</div>

					<div className="contact_lable">
						<input id="plot" name="plot" type="text" value={formData.plot} onChange={handleChange} required className="form-control" tabIndex="3" />
						<label className="md-lable" htmlFor="plot">
							Plot Size sq.yard.*
						</label>
					</div>

					<div className="contact_lable relative">
						<input
							id="contact_no"
							name="contact_no_display"
							type="tel"
							value={formData.contact_no_display}
							onChange={handleChange}
							required
							autoComplete="off"
							className="form-control contact-form"
							tabIndex="4"
						/>
						<label className="md-lable contact_code" htmlFor="contact_no">
							Mobile Number
						</label>
						<div className="conatct_number_input" onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}>
							<div className="country_code_data">
								<div className="contact_country_flag">{formData.flag && <img src={formData.flag} alt="reecosys" />}</div>
								<div>&nbsp; +{formData.country}</div>
								<div>
									<i className="fa fa-angle-down" aria-hidden="true"></i>
								</div>
							</div>
						</div>

						{countryDropdownOpen && (
							<div className="country_code_list_data active" onClick={(e) => e.stopPropagation()}>
								<div className="search_c-code">
									<input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
								</div>
								<ul>
									{country_list
										?.filter((c) => c.nicename.toLowerCase().includes(search.toLowerCase()))
										.map((country, idx) => (
											<li key={idx} onClick={() => handleCountrySelect(country.phonecode, country.flag)}>
												<div>
													<div className="contact_country_flag">
														<img src={country.flag} alt="reecosys" />
													</div>
													<span className="display_country_code">+{country.phonecode}</span>
													{country.nicename}
												</div>
											</li>
										))}
								</ul>
							</div>
						)}
					</div>

					<div className="contact_lable commentbox">
						<input
							id="comunicationaddress"
							name="comunicationaddress"
							type="text"
							value={formData.comunicationaddress}
							onChange={handleChange}
							required
							autoComplete="off"
							className="form-control"
							tabIndex="5"
						/>
						<label className="md-lable" htmlFor="comunicationaddress">
							Comunication Address
						</label>
					</div>

					<div className="contact_lable relative">
						<select
							id="permissible"
							name="permissible"
							value={formData.permissible}
							onChange={(e) => handleProjectSelect(e.target.value)}
							required
							autoComplete="off"
							className="form-control"
							tabIndex="6">
							<option value="Residential">Residential</option>
							<option value="Commercial">Commercial</option>
							<option value="Multi Purpose">Multi Purpose</option>
						</select>

						<label className="md-lable" htmlFor="permissible">
							Project
						</label>
					</div>

					<div className="contact_lable">
						<input id="plot_l" name="plot_l" type="text" value={formData.plot_l} onChange={handleChange} required className="form-control" tabIndex="7" />
						<label className="md-lable" htmlFor="plot_l">
							Plot Location
						</label>
					</div>

					<div className="contact_lable">
						<input id="town" name="town" type="text" value={formData.town} onChange={handleChange} required className="form-control" tabIndex="8" />
						<label className="md-lable" htmlFor="town">
							Town Planning Number(TP)*
						</label>
					</div>

					<div className="contact_lable">
						<input id="road" name="road" type="text" value={formData.road} onChange={handleChange} required className="form-control" tabIndex="9" />
						<label className="md-lable" htmlFor="road">
							Road Width*
						</label>
					</div>

					<div className="contact_lable">
						<input id="landmark" name="landmark" type="text" value={formData.landmark} onChange={handleChange} required className="form-control" tabIndex="10" />
						<label className="md-lable" htmlFor="landmark">
							Near by Landmark
						</label>
					</div>

					<div className="contact_lable">
						<input id="fplot_n" name="fplot_n" type="text" value={formData.fplot_n} onChange={handleChange} required className="form-control" tabIndex="11" />
						<label className="md-lable" htmlFor="fplot_n">
							Final Ploat Number
						</label>
					</div>

					<div className="contact_lable">
						<input id="market_rate" name="market_rate" type="text" value={formData.market_rate} onChange={handleChange} required className="form-control" tabIndex="11" />
						<label className="md-lable" htmlFor="market_rate">
							Market Rate of Land(per sq. yard.)
						</label>
					</div>

					<div className="contact_lable commentbox">
						<input id="remarks" name="remarks" type="text" value={formData.remarks} onChange={handleChange} required autoComplete="off" className="form-control" tabIndex="12" />
						<label className="md-lable" htmlFor="remarks">
							Message
						</label>
					</div>

					<p className="relative check_box_error get_update_text align_center">
						<input
							type="checkbox"
							id="AgreeTandC"
							name="agree_tandc_display"
							checked={formData.agree_tandc_display}
							onChange={handleChange}
							tabIndex="13"
							className="get_update_checkbox"
						/>
						<label className="darkgray-font" htmlFor="AgreeTandC">
							Keep me updated.
						</label>
					</p>

					{!loading ? (
						<div className="submit-button form_button submit-button-contact button-div filled-div-button">
							<button className="button-style orange-button" type="submit" tabIndex="14">
								<p>Submit</p>
							</button>
						</div>
					) : (
						<div className="submit-button form_button submit-button-contact button-div filled-div-button form_loading_btn">
							<button className="button-style orange-button" type="submit" disabled tabIndex="14">
								<div className="loading_btn"></div>
								<p>Please wait..</p>
							</button>
						</div>
					)}
				</div>
			</form>
		</div>
	)
}
