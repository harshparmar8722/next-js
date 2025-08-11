import ChannelpartnerHerobanner from "@/components/ChannelpartnerHerobanner/ChannelpartnerHerobanner"
import { api } from "@/helper/api.interceptor"
import React from "react"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[0]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const channelpartnerdetail = await api.fetchpagelist()
	const pagelisting = channelpartnerdetail?.data?.[0]
	return (
		<div className="reecosys-main-wrapper" id="reecosys-main-wrapper">
			<div id="reecosys-contact-wrapper" className="relative" style={{ backgroundColor: "#fff" }}>
				<ChannelpartnerHerobanner common_page_list={pagelisting} />
			</div>
		</div>
	)
}

export default page
