"use client"
import React, { useEffect } from "react"
import DOMPurify from "dompurify"
import WOW from "wowjs"
import "animate.css/animate.min.css"

function VendorForm({ common_page_list }) {
	useEffect(() => {
		new WOW.WOW().init()
	}, [])

	const primaryText = common_page_list?.primary_text_display
	return (
		<section class="reecosys-section commonpage_form_section" id="reecosys-contact-section-1">
			<div className="main-container">
				{common_page_list?.title && (
					<div className="inner-flex">
						<div className="section-information">
							<div className="section-title wow fade_top" data-wow-delay="1s" data-wow-duration="0.3s">
								<h2 className="capitalize">{common_page_list.title}</h2>
							</div>
						</div>
					</div>
				)}

				<div className="commonpage_grid content-size-div-padding-top">
					<div className="content-size-div banner-content-size-div contact_detail comonpage_discription wow fade_top" data-wow-delay="1s" data-wow-duration="0.5s">
						{common_page_list?.primary_text_display && (
							<>
								<p
									dangerouslySetInnerHTML={{
										__html: DOMPurify.sanitize(primaryText),
									}}></p>
							</>
						)}
					</div>
					<div>form</div>
				</div>
			</div>
		</section>
	)
}

export default VendorForm
