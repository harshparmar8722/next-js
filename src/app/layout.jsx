import Headers from "../components/Header/Header"
import Footer from "../components/Footer/Footer"
import Head from "next/head"
import "./globals.css"
import { api } from "@/helper/api.interceptor"

export const metadata = {
	title: "Next Js",
	description: "Next Js",
}

export default async function RootLayout({ children }) {
	const headerdata = await api.fetchHomePage()
	const homepagelist = headerdata?.data
	const headerlistingdata = await api.fetchHeaderListing()
	const projects_full_list = headerlistingdata?.data || []

	const homepagelisting = await api.fetchHomepagelisting()
	const socialurl = homepagelisting?.data

	return (
		<>
			<html lang="en">
				<Head>
					<link rel="icon" href="/favicon.svg" type="image" />
				</Head>
				<body>
					<Headers headerdata={headerdata.data} projectsFullList={headerlistingdata.data} />
					{children}
					<Footer projects_full_list={projects_full_list} base_url="/path" activePath="/page" home_list={socialurl} />
				</body>
			</html>
		</>
	)
}
