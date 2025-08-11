import React from "react"
import { api } from "@/helper/api.interceptor"
import NriCornerheroBanner from "@/components/NriCornerheroBanner/NriCornerheroBanner"
import NriCornerTabDetail from "@/components/NriCornerTabDetail/NriCornerTabDetail"
import "./nricorner.css"
import NriCornerForm from "@/components/NriCornerForm/NriCornerForm"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[3]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const channelpartnerdetail = await api.fetchpagelist()
	const pagelisting = channelpartnerdetail?.data?.[3]
	return (
		<div className="reecosys-main-wrapper" id="reecosys-main-wrapper">
			<div id="reecosys-contact-wrapper" class="relative">
				<NriCornerheroBanner common_page_list={pagelisting} />

				<div className="main-container">
					<NriCornerTabDetail />

					<NriCornerForm common_page_list={pagelisting} />
				</div>
			</div>
		</div>
	)
}

export default page
