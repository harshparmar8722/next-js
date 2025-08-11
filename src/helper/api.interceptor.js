const basePath = process.env.NEXT_PUBLIC_API_URL
export const uploadPath = process.env.NEXT_PUBLIC_UPLOAD_PATH
const apiKey = process.env.NEXT_PUBLIC_API_KEY

export const fetchData = {
	post: async (url, data) => {
		try {
			const response = await fetch(basePath + url, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					authorization: apiKey,
				},
				body: JSON.stringify(data),
			})

			if (!response.ok) {
				const errorText = await response.text()
				console.error("API error response:", errorText)
				throw new Error("POST request failed")
			}

			return await response.json()
		} catch (error) {
			console.error("Error with POST request:", error)
			return null
		}
	},
}

export const api = {
	fetchHomePage: async () => {
		const body = {
			logged_in_master_user_id: 243,
			master_user_id: 243,
			all_detail: 1,
		}
		const data = await fetchData.post(`/Admin/properties/list`, body)
		return data
	},
	fetchHeaderListing: async () => {
		const body = {
			logged_in_master_user_id: 243,
			master_user_id: 243,
			all_detail: 1,
		}
		const data = await fetchData.post(`/Services/properties/list`, body)
		return data
	},
	fetchHomepagelisting: async () => {
		const body = {
			logged_in_master_user_id: 243,
			master_user_id: 243,
			all_detail: 1,
		}
		const data = await fetchData.post(`/Admin/home/details`, body)
		return data
	},
	fetchPropertiesSubCategory: async () => {
		const body = {
			logged_in_master_user_id: 243,
		}
		const data = await fetchData.post(`/Admin/properties/get_sub_category`, body)
		return data
	},
	fetchJointVentures: async () => {
		const body = {
			logged_in_master_user_id: 243,
			master_user_id: 243,
			group_id: 526,
		}
		const data = await fetchData.post(`/Admin/joint_ventures/list`, body)
		return data
	},

	fetchpagelist: async () => {
		const body = {
			master_user_id: 243,
			logged_in_master_user_id: 243,
			all_detail: 1,
		}
		const data = await fetchData.post(`/Admin/pages/list`, body)
		return data
	},

	Contactdetailform: async (postData) => {
		const body = postData
		const data = await fetchData.post(`/Services/contact_web/save`, body)
		return data
	},

	Nridetailform: async (postData) => {
		const body = postData
		const data = await fetchData.post(`/Services/nri/save`, body)
		return data
	},

	fetchcountrylist: async () => {
		const body = {
			logged_in_master_user_id: "243",
			master_user_id: "243",
		}
		const data = await fetchData.post(`/Admin/country/list`, body)
		return data
	},
}
