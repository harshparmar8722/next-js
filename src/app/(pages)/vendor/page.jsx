import VendorForm from "@/components/VendorForm/VendorForm"
import VendorHerobanner from "@/components/VendorHerobanner/VendorHerobanner"
import { api } from "@/helper/api.interceptor"
import React from "react"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[1]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const channelpartnerdetail = await api.fetchpagelist()
	const pagelisting = channelpartnerdetail?.data?.[1]
	return (
		<div class="reecosys-main-wrapper" id="reecosys-main-wrapper">
			<div id="reecosys-contact-wrapper" class="relative">
				<VendorHerobanner common_page_list={pagelisting} />

				<VendorForm common_page_list={pagelisting} />
			</div>
		</div>
	)
}

export default page
