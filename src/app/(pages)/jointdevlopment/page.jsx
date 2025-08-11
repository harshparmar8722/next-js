import React from "react"
import { api } from "@/helper/api.interceptor"
import JointDevlopmentHeroBanner from "@/components/JointDevlopmentHeroBanner/JointDevlopmentHeroBanner"
import JointDevlopmentForm from "@/components/JointDevlopmentForm/JointDevlopmentForm"

export async function generateMetadata() {
	const homePageData = await api.fetchJointVentures()
	const pageTitle = homePageData?.data?.[0]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const channelpartnerdetail = await api.fetchJointVentures()
	const pagelisting = channelpartnerdetail?.data?.[0]
	return (
		<>
			<div class="reecosys-main-wrapper" id="reecosys-main-wrapper">
				<div id="reecosys-contact-wrapper" class="relative">
					<JointDevlopmentHeroBanner common_page_list={pagelisting} />
					<JointDevlopmentForm common_page_list={pagelisting} />
				</div>
			</div>
		</>
	)
}

export default page
