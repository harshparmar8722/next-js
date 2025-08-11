import PrivacyPolicy from "@/components/PrivacyPolicy/PrivacyPolicy"
import { api } from "@/helper/api.interceptor"
import React from "react"

async function page() {
	const contdetail = await api.fetchpagelist()
	const contactdetail = contdetail?.data?.[7]
	return (
		<div className="reecosys-main-wrapper" id="reecosys-main-wrapper">
			<div className="relative" id="reecosys-aboutus-wrapper">
				<PrivacyPolicy common_page_list={contactdetail} />
			</div>
		</div>
	)
}

export default page
