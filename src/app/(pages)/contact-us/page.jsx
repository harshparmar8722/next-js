import Contactherobanner from "@/components/Contactherobanner/Contactherobanner"
import Contactpagesec from "@/components/Contactpagesec/Contactpagesec"
import { api } from "@/helper/api.interceptor"
import React from "react"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[5]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const contdetail = await api.fetchpagelist()
	const contactdetail = contdetail?.data?.[5]

	const countrylisting = await api.fetchcountrylist()
	console.log("countrylisting", countrylisting)
	return (
		<div className="reecosys-main-wrapper" id="reecosys-main-wrapper">
			<div id="reecosys-contact-wrapper" className="relative">
				<Contactherobanner common_page_list={contactdetail} />

				<Contactpagesec common_page_list={contactdetail} country_list={countrylisting?.data} />
			</div>
		</div>
	)
}

export default page
