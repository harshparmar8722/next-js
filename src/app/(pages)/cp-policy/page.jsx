import CPPolicy from "@/components/CPPolicy/CPPolicy"
import { api } from "@/helper/api.interceptor"
import React from "react"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[0]?.seo_title
	return { title: pageTitle }
}

function page() {
	return (
		<>
			<div class="reecosys-main-wrapper" id="reecosys-main-wrapper">
				<div id="reecosys-contact-wrapper" class="relative">
					<CPPolicy />
				</div>
			</div>
		</>
	)
}

export default page
