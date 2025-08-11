import React from "react"
import { api } from "@/helper/api.interceptor"
import HomeBanner from "@/components/Homebanner/HomeBanner"
import ElevateLife from "@/components/ElevateLife/ElevateLife"
import Countersec from "@/components/Countersec/Countersec"
import OurProjects from "@/components/OurProjects/OurProjects"
import BecomePart from "@/components/BecomePart/BecomePart"
import LifeGandhinagar from "@/components/LifeGandhinagar/LifeGandhinagar"
import TriCityAdvantage from "@/components/TriCityAdvantage/TriCityAdvantage"
import KnowledgeCorridor from "@/components/KnowledgeCorridor/KnowledgeCorridor"

export async function generateMetadata() {
	const homePageData = await api.fetchHomepagelisting()
	const pageTitle = homePageData?.data?.seo_title
	return { title: pageTitle }
}

export default async function Page() {
	const homebannerapi = await api.fetchHeaderListing()
	const projects_full_list = homebannerapi?.data || []

	const homepageDetail = await api.fetchHomepagelisting()
	const homesecondsecdata = homepageDetail?.data

	const PropertiesSubCategory = await api.fetchPropertiesSubCategory()
	const projects_category = PropertiesSubCategory?.data

	return (
		<>
			<div className="the-palm-page-wrapper" id="home-page-wrapper-the-palm">
				<section className="the-palm-section relative h100vh" id="the-palm-home-section-1">
					{projects_full_list?.length > 0 && <HomeBanner projects_full_list={projects_full_list} />}
				</section>

				<section className="the-palm-section the-palm-section-mobile relative h100vh" id="the-palm-home-section-2">
					<ElevateLife home_list={homesecondsecdata} />
				</section>

				<section className="the-palm-section relative section-padding" id="the-palm-home-section-3">
					<Countersec home_list={homesecondsecdata} />
				</section>

				<section className="the-palm-section relative section-padding f9_bg" id="the-palm-home-section-4">
					<OurProjects projects_category={projects_category} projects_status={projects_full_list} projects_full_list_filtered={projects_full_list} />
				</section>

				<section className="the-palm-section relative section-padding" id="the-palm-home-section-5">
					<BecomePart other_banner_list_get={projects_full_list} homeOtherPage={projects_full_list} venture_full_list={projects_full_list} />
				</section>

				<section className="the-palm-section relative section-padding" id="the-palm-home-section-6">
					<LifeGandhinagar />
				</section>

				<section className="the-palm-section section-padding relative" id="the-palm-home-section-7">
					<TriCityAdvantage />
				</section>

				<section className="the-palm-section relative section-padding" id="the-palm-home-section-8">
					<KnowledgeCorridor />
				</section>
			</div>
		</>
	)
}
