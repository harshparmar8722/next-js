import Aboutbannerinfo from "@/components/Aboutbannerinfo/Aboutbannerinfo"
import { api } from "@/helper/api.interceptor"
import React from "react"
import AboutInnovating from "@/components/AboutInnovating/AboutInnovating"
import AboutElevateLife from "@/components/AboutElevateLife/AboutElevateLife"
import WeaverBirdSection from "@/components/WeaverBirdSection/WeaverBirdSection"

export async function generateMetadata() {
	const homePageData = await api.fetchpagelist()
	const pageTitle = homePageData?.data?.[4]?.seo_title
	return { title: pageTitle }
}

async function page() {
	const aboutdetail = await api.fetchpagelist()
	const pagelisting = aboutdetail?.data?.[4]
	return (
		<div className="reecosys-main-wrapper about_new_design" id="reecosys-main-wrapper">
			<section className="palmDetailBannerSection the-palm-section relative" id="the-palm-detail-section-1">
				<Aboutbannerinfo common_page_list={pagelisting} />
			</section>
			<section className="the-palm-section relative section-padding f9_bg" id="">
				<AboutInnovating />
			</section>

			<section className="the-palm-section relative section-padding mobilepdb0" id="">
				<AboutElevateLife />
			</section>

			<WeaverBirdSection />
		</div>
	)
}

export default page
