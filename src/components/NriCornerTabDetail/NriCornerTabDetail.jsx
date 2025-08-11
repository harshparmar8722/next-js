"use client"
import React, { useState } from "react"

function NriCornerTabDetail() {
	const [openId, setOpenId] = useState("all")
	const [activeAccordion, setActiveAccordion] = useState(null)

	const toggleAccordion = (index) => {
		setActiveAccordion((prevIndex) => (prevIndex === index ? null : index))
	}

	const handleTabClick = (id) => {
		setOpenId(id)
	}

	const faqSections = [
		{
			title: "NRI / PIO / OCI Definition and general guidelines",
			content: (
				<>
					<p>
						The Palm secure is an assistance programme, specially designed for people like you and your family. It is designed to keep your family worry-free from all the issues of
						repair/replacement/insurance.
					</p>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 01. Who is NRI? </h3>
							</div>
							<p>
								{" "}
								Non Resident Indian (NRI) is a citizen of India, who stays abroad for employment/carrying on business or vocation outside India or stays abroad under circumstances
								indicating an intention for an uncertain duration of stay abroad is a non-resident. Non-resident foreign citizens of Indian Origin are treated at par with Non Resident
								Indian (NRIs).
							</p>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 02. Who is PIO?</h3>
							</div>
							<p>
								Person of Indian Origin (PIO) (not being a citizen of Pakistan or Bangladesh or Sri Lanka or Afghanistan or China or Iran or Nepal or Bhutan), who At any time, held an
								Indian passport, or Whose father or grandfather was a citizen of India by virtue of the Constitution of India or the Citizenship Act, 1955 (57 of 1955).
							</p>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 03. Who is OCI? </h3>
							</div>
							<p>Any person of full age and capacity:</p>
							<p>
								- Who is a citizen of another country, but was a citizen of India at the time of, or at any time after, the commencement of the constitution, or <br />
								- Who is a citizen of another country, but was eligible to become a citizen of India at the time of the commencement of the constitution, or <br />
								- Who is a citizen of another country, but belongs to a territory that became part of India after the 15th of August, 1947. <br />
								- Who is a child of such a citizen, or <br />{" "}
							</p>
							<p>A person, who is minor child of a person mentioned in clause (1)</p>
							<p>Provided that no person, who is or had been a citizen of Pakistan, Bangladesh shall be eligible for registration as an Overseas Citizen of India.</p>
						</div>

						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 04. Documents required for buying property </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p> Person of Indian Origin (PIO) (not being a citizen of Pakistan or Bangladesh or Sri Lanka or Afghanistan or China or Iran or Nepal or Bhutan), who </p>

									<p>
										- AN card (Permanent account number)
										<br />
										- OCI / PIO card (In case of OCI / PIO)
										<br />
										- Passport (In case of NRI)
										<br />
										- Passport size photographs
										<br />- Address proof
									</p>
								</div>
							</div>
						</div>

						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 05. Who can purchase immovable property in India? </h3>
							</div>
							<div className="">
								<div className="card-body">
									<p> Under the general permission granted by RBI, the following categories can freely purchase immovable property in India: </p>
									<ul className="nri_ul">
										<li>- Non-Resident Indian (NRI)- who is a citizen of India residing outside India</li>
										<li>
											- Person of Indian Origin (PIO)- who is an individual (not being a citizen of Pakistan or Bangladesh or Sri Lanka or Afghanistan or China or Iran or Nepal
											or Bhutan), who
											<ul>
												<li>- At any time, held Indian passport or</li>
												<li>- Whose father or grandfather was a citizen of India by virtue of the Constitution of India or the Citizenship Act, 1955 (57 of 1955).</li>
											</ul>
										</li>
									</ul>
									<p>
										The general permission, however, covers only purchase of residential and commercial property and not for the purchase of agricultural land/plantation
										property/farm house in India. OCIs can purchase immovable property in India except agricultural land/plantation property/farmhouse.
									</p>
								</div>
							</div>
						</div>

						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> 06. Can an NRI / PIO acquire agricultural land/plantation property/farm house in India? </h3>
							</div>
							<div className="">
								<p>
									Since general permission is not available to NRI / PIO to acquire agricultural land/plantation property/farm house in India, such proposals will require specific
									approval from the Reserve Bank and the proposals are considered in consultation with the Government of India.
								</p>
							</div>
						</div>
					</div>
				</>
			),
		},

		{
			title: "Tax on income from immovable property selling/renting",
			content: (
				<>
					<p>
						The Palm secure is an assistance programme, specially designed for people like you and your family. It is designed to keep your family worry-free from all the issues of
						repair/replacement/insurance.
					</p>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> What is the Tax treatment for income generated from property selling or renting for NRI/PIO/OCI? </h3>
							</div>
							<div className="">
								<p>
									The mere acquisition of property does not attract income tax. However, any income accruing from the ownership of it, in the form of rent (if it is let out)/annual
									value of the house (if is not let out and it is not the only residential property owned by that person in India) and/or capital gains (short term or long term)
									arising on the sale of this house or part thereof is taxable in the hands of the owner.
								</p>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Do NRIs / PIOs / OCIs have to file returns in India for their property rental income and Capital Gains Tax? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										The Government of India has granted general permission to NRI / PIO / OCI to buy property in India and they do not have to pay any taxes even while acquiring
										the property in India. However, taxes have to be paid if they are selling this property. Rental income earned is taxable in India, and they will have to obtain
										a PAN and file a return of the income if they have rented this property. On sale of the property, the profit on sale shall be subject to capital gains. If they
										have held the property for less than or equal to 3 years after taking actual possession then the gains would be short term capital gains, which are to be
										included in their total income and will be taxed in the normal bracket. However, if the property has been held for more than 3 years, then the resulting gain
										would be labeled as long term capital gains subject to 20% tax and some additional levy (cess)
									</p>
								</div>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize">
									{" "}
									How does the Double Taxation Avoidance Agreement (DTAA) work in the context of tax on income and Capital Gains tax paid in India by NRI?{" "}
								</h3>
							</div>
							<div className="">
								<p>
									India has DTAAs with several countries which give a favorable tax treatment in respect of certain heads of income. However, in case of sale of immovable property,
									the DTAA with most countries provide that the capital gains will be taxed in the country where the immovable property is located. Hence, the non-resident will be
									subject to tax in India on the capital gains which arise on the sale of immovable property in India. Letting of immovable property in India would be taxed in India
									under most tax treaties in view of the fact that the property is in India.
								</p>
							</div>
						</div>
					</div>
				</>
			),
		},

		{
			title: "Capital Gains Tax on NRI / PIO / OCI",
			content: (
				<>
					<p>Capital Gains Tax on NRI / PIO / OCI </p>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Does Capital Gains Tax (CGT) apply to NRI / PIO / OCI?</h3>
							</div>
							<div className="">
								<p>Yes. Long-term and short-term capital gains are taxable in the hands of non-residents.</p>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Do NRIs / PIOs / OCIs have to file returns in India for their property rental income and Capital Gains Tax? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										The rental income, being a current account transaction, is repatriable, subject to the appropriate deduction of tax and the certification thereof by a Chartered
										Accountant in practice. Repatriation of sale proceeds is subject to certain conditions. The amount of repatriation cannot exceed the amount paid for acquisition
										of the immovable property in foreign exchange.
									</p>
								</div>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> How is rate of CGT computed? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										<strong>Type of asset: </strong>like house property, land and building, jewelry, development rights, etc.
									</p>
									<p>
										<strong>Rate of tax deduction at source (TDS)</strong>
									</p>
									<p>
										<strong>Long term </strong>20.6%
									</p>
									<p>
										<strong>Short term </strong>30.9%
									</p>
									<p>
										<strong>Exemption available (only for long term capital gains)</strong>
									</p>
									<p>
										The long term capital gains arising on sale of a residential house can be invested in buying/constructing another residential house, within the prescribed time.
										The exemption is restricted to the amount of capital gains or the amount invested in new residential house, whichever is lower. If the amount of capital gains
										is invested in bonds of National Highways Authority of India (NHAI) or Rural Electrification Corporation, then the entire capital gains is exempted, or the
										proportionate gain is exempted. As per the financial budget 2007-08, a cap of INR. 50 lakhs has been imposed on investment that can be made in capital tax
										saving bonds.
									</p>
								</div>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> How does Double Taxation Avoidance Agreement work in the context of CGT paid in India on the foreign tax treatment? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										In case the non-resident pays any tax on capital gains arising in India, he would normally be able to obtain a tax credit with respect to the taxes paid in
										India/ home country, because the income in India would also be included in the country of tax residence. The amount of tax credit is also on the basis of
										computing the tax credit that can be claimed as specified in the respective country’s DTAA and is also dependent on the laws of the home country where the
										taxpayer is a tax resident.
									</p>
								</div>
							</div>
						</div>
					</div>
				</>
			),
		},

		{
			title: "Capital Gains Tax on NRI / PIO / OCI",
			content: (
				<>
					<p>Repatriation of funds </p>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> What is the Tax treatment for income generated from property selling or renting for NRI/PIO/OCI?</h3>
							</div>
							<div className="">
								<p>
									The mere acquisition of property does not attract income tax. However, any income accruing from the ownership of it, in the form of rent (if it is let out)/annual
									value of the house (if is not let out and it is not the only residential property owned by that person in India) and/or capital gains (short term or long term)
									arising on the sale of this house or part thereof is taxable in the hands of the owner.
								</p>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Is the rental income from property repatriable and what are the RBI rules? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										The rental income, being a current account transaction, is repatriable, subject to the appropriate deduction of tax and the certification thereof by a Chartered
										Accountant in practice. Repatriation of sale proceeds is subject to certain conditions. The amount of repatriation cannot exceed the amount paid for acquisition
										of the immovable property in foreign exchange.
									</p>
								</div>
							</div>
						</div>
					</div>
				</>
			),
		},

		{
			title: "NRI / PIO / OCI Home loans",
			content: (
				<>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Are NRI / PIO / OCI eligible for Housing loans to buy property from any Indian Bank?</h3>
							</div>
							<div className="">
								<ul className="nri_ul">
									<li>
										- The quantum of loans, margin money and the period of repayment shall be at par with those applicable to housing finance provided to a person residing in
										India.
									</li>
									<li>
										- The loan amount shall not be credited to Non-Resident External (NRE)/Foreign Currency Non-Resident (FCNR)/Non-Resident non-Repatriable (NRNR) account of the
										borrower.
									</li>
									<li>
										- The loan shall be fully secured by an equitable mortgage by deposit of title deal on the property proposed to be acquired, and if necessary, also be lien on
										the borrower's other assets in India.
									</li>
									<li>
										- The installment of loan, interest and other charges, if any, shall be paid by the borrower by remittances from outside India through normal banking channels
										or out of funds in his Non-Resident External (NRE)/Foreign Currency Non-Resident (FCNR)/Non-Resident Non-Repatriable (NRNR)/Non-Resident Ordinary
										(NRO)/non-Resident Special Rupee (NRSR) account in India, or out of rental income derived from renting out the property acquired by utilization of the loan or
										by any relative of the borrower in India by crediting the borrower's loan account through the bank account of such relative (The word 'relative' means
										'relative' as defined in section 6 of the Companies Act, 1956.)
									</li>
									<li>
										- The rate of interest on the loan shall conform to the directives issued by the Reserve Bank of India or, by as the case may be, the National Housing Bank.
									</li>
								</ul>
							</div>
						</div>
					</div>
				</>
			),
		},

		{
			title: "Income Tax",
			content: (
				<>
					<br className="pd" />
					<div className="inner-flex2">
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Who should file tax returns?</h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>If you are an NRI / OCI / PIO, you would have to file your income tax returns if you fulfill either of these conditions:</p>
									<ul className="nri_ul">
										<li>- Your taxable income in India during the year was above the basic exemption limit of INR.1.6 lakh OR</li>
										<li>
											- You have earned short-term or long-term capital gains from sale of any investments or assets, even if the gains are less than the basic exemption limit.
										</li>
										<p>
											<strong>Note:</strong> - The enhanced exemption limit for senior citizens and women is applicable only to Residents and not to Non-Residents.
										</p>
									</ul>
								</div>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> Are there any exceptions? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>Yes, there are two exceptions:</p>
									<ul className="nri_ul">
										<li>
											- If your taxable income consisted only of investment income (interest) and/or capital gains income and if tax has been deducted at source from such income,
											you do not have to file your tax return.
										</li>
										<li>
											- If you earned long term capital gains from the sale of equity shares or equity mutual funds, you do not have to pay any tax and therefore you do not have
											to include that in your tax return.
										</li>
									</ul>
									<p>
										Tip: You may also file a tax return if you have to claim a refund. This may happen where the tax deducted at source is more than the actual tax liability.
										Suppose your taxable income for the year was below INR.1.6 lakh but the bank deducted tax at source on your interest amount, you can claim a refund by filing
										your tax return. Another instance is when you have a capital loss that can be set-off against capital gains. Tax may have been deducted at source on the capital
										gains, but you can set-off (or carry forward) capital loss against the gain and lower your actual tax liability. In such cases, you would need to file a tax
										return.
									</p>
								</div>
							</div>
						</div>
						<div className="inner-flex">
							<div className="nri_title  wmcx w100 relative">
								<h3 className="capitalize"> What’s the best way to file tax returns? </h3>
							</div>
							<div className="">
								<div className="card-bodyx">
									<p>
										Traditionally, you could file your tax return either by giving a power of attorney to someone in India or by sending your form and documents to a tax expert in
										India who would then file the return on your behalf.
									</p>
									<p>But nowadays, the easiest option for NRIs to file their Indian tax returns is by using the online platform. There are several options to file online.</p>
								</div>
							</div>
						</div>
					</div>
				</>
			),
		},
	]

	return (
		<>
			<div className="tab_pannel_link_container samll-content tab_flex">
				<div className={openId === "all" ? "active" : ""} onClick={() => handleTabClick("all")}>
					<div className="project-filter-div wmcx w100 relative title">
						<h3 className="capitalize">Legal Information</h3>
					</div>
				</div>

				<div className={openId === "exterior" ? "active" : ""} onClick={() => handleTabClick("exterior")}>
					<div className="project-filter-div wmcx w100 relative title">
						<h3 className="capitalize">Loan for NRIS</h3>
					</div>
				</div>

				<div className={openId === "interior" ? "active" : ""} onClick={() => handleTabClick("interior")}>
					<div className="project-filter-div wmcx w100 relative title">
						<h3 className="capitalize">NRI FAQs</h3>
					</div>
				</div>
			</div>

			<div className={`gallery_interior_wrapper ${openId === "all" ? "active" : ""}`}>
				<div className="tab_tb_padding">
					<div className="inner-flex">
						<div className="section-information">
							<div className="section-title relative">
								<h2 className="capitalize">Legal Information</h2>
							</div>
						</div>

						<div className="content-size-div">
							<div className="inner-flex">
								<div>
									<p>
										At times, navigating the legalities of a new home purchase can be a daunting task. To make the process easier, we have compiled the basic legal considerations
										of acquiring a property in India. Additionally, you can get in touch with us with any specific queries.
									</p>
								</div>
							</div>

							<div>
								<div className="inner-flex">
									<p>
										<span className="fwbold">1:-</span>&nbsp; Non-resident Indians holding an Indian passport do not require any permission from RBI to acquire an immovable
										property for bonafide residential purposes.
									</p>

									<p>
										<span className="fwbold">2:-</span>&nbsp; Non-resident Indians holding an Indian passport may pay the purchase consideration either by remittance of funds from
										abroad through normal banking channels or out of their NRO/ NRE/ FCNR account.
									</p>

									<p>
										<span className="fwbold">3:-</span>&nbsp; Ensure that the title report of the property contains no conditions written in fine print and that there are no
										specific reservations by the State Government.
									</p>

									<p>
										<span className="fwbold">4:-</span>&nbsp; Look for specific clearance reports. For instance, if the construction is near a seafront, you will need to check for
										a Coastal Regulation Zone (CRZ) clearance. If the project is being constructed over or in close vicinity of a heritage building, you must check for any heritage
										reservations for the premises. The idea is to ensure that you do not get stuck with a property that is or may get caught in any sort of a dispute. Lack of
										clearance of titles also means that you will not be able to avail home loans.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className={`gallery_exterior_wrapper ${openId === "exterior" ? "active" : ""}`}>
				<div className="tab_tb_padding">
					<div className="tab-pane content-size-div inner-flex2">
						<div className="nri-home-loan inner-flex">
							<div className="section-title relative">
								<h2 className="capitalize">Home Loans</h2>
							</div>
							{/* loan rules start */}
							<div className="loan-rules-content">
								<p>
									The Non-Resident Indians (NRIs) are recognized under the Foreign Exchange Regulation Act, 1973. Every bank and housing finance company follows the RBI guidelines to
									define an NRI - "An Indian citizen who holds a valid document like an Indian passport and who stays abroad for employment or for carrying on business or vocation
									outside India or stays abroad under circumstances indicating an intention for an uncertain duration of stay abroad is an NRI."
								</p>
							</div>
							<div className="loan-rules-pointwise">
								<p>
									<strong>Broadly categorized, Non-Resident Indians qualifying for NRI housing loans are:</strong>
								</p>
								<ul className="nri_li">
									<li>
										Indian citizens who stay abroad for employment or for carrying on business or vocation outside India or for any other purpose in circumstances indicating an
										indefinite period of stay abroad
									</li>
									<li>
										Government servants who are posted abroad on duty with the Indian missions and similar other agencies set up abroad by the Government of India, where the
										officials draw their salaries out of Government resources
									</li>
									<li>
										Government servants deputed abroad on assignments with foreign Governments or regional/international agencies like the World Bank, International Monetary Fund
										(IMF), World Health Organization (WHO), Economic and Social Commission for Asia and the Pacific (ESCAP)
									</li>
									<li>Officials of the State Government and Public Sector undertakings deputed abroad on temporary assignments or posted to their branches or offices abroad</li>
								</ul>
								<div className="loan-rules-content">
									<p>
										Documents required for Resident Indians and NRIs for getting home loans are different in some respects. Home loans for NRIs are available for construction of
										new houses/flats, purchase of old house/flat, addition/alteration to an existing house and repairs/renovation etc. NRIs can avail of loans by mortgaging an
										existing residential property. However, for availing home loans, NRIs have to fulfill certain conditions, according to the provisions of the Income Tax Act.
										They should have stayed in India for a period of 182 days or more within an assessment year or they should have stayed in India for at least a total of one year
										or more.
									</p>
									<p>
										The FDI policy that permits FDI up to 100% from a foreign/NRI investor under the automatic route has boosted NRI confidence. Banks have attractive NRI housing
										schemes to accommodate the housing needs of NRIs. From the stables of HFCs, NRI housing finance plans with suitable repayment options are available.
									</p>
									<p>
										Last but not the least, NRIs should take due care while selecting their home loan provider companies or HFCs. Considering the geographical distances involved,
										it is significant that loan seekers associate with a proactive and responsive HFC.
									</p>
								</div>
							</div>
							{/* loan rules end */}
						</div>

						{/* eligibility start */}
						<div className="eligibilty-main">
							<div className="section-title relative">
								<h2 className="capitalize">Eligibility For NRI</h2>
							</div>

							<p>The eligibility criterias for NRIs differ from Resident Indians based on a few parameters. The parameters include:</p>

							<div className="inner-flex">
								<p>
									<span className="fwbold">Age</span> The loan applicant has to be 21 years of age.
								</p>
								<p>
									<span className="fwbold">Qualification</span> The NRI loan seeker has to be a graduate.
								</p>
								<p>
									<span className="fwbold">Income</span> The loan applicant has to have a minimum monthly income of $2,000 (although, this criterion may differ across HFCs). The
									eligibility is also determined by the stability and continuity of employment or business.
								</p>
								<p>
									<span className="fwbold">Payment options</span> The NRI also has to route his EMI (Equated Monthly Instalment) cheques through his NRE/NRO account. He cannot make
									payments from another source such as his savings account in India.
								</p>
								<p>
									<span className="fwbold">Number of dependants</span> The eligibility of the applicant is also determined by the number of dependents, assets and liabilities.
								</p>
							</div>

							<div className="rbi-directive-loans">
								<div className="section-title relative">
									<h2 className="capitalize">RBI Directive Loans</h2>
								</div>

								<p>
									The Reserve Bank of India (RBI) has clarified that Non-Resident Indians (NRIs) and Persons of Indian Origin (PIO), purchasing immovable property in India must pay
									for the acquisition by funds received in India through normal banking channels by way of inward remittance from outside the country.
								</p>
								<p>
									The NRIs and Resident Indians can also acquire immovable property in India other than agricultural property, plantation or a farmhouse. It has issued certain
									directives for sanctioning home loans to Non-Resident Indians.
								</p>

								<div className="guidelines">
									<p>
										<strong>The guidelines provided are:</strong>
									</p>
									<ul className="nri_li">
										<li>
											The home loan amount should not exceed 85% of the cost of the dwelling unit, As the remaining 15% needs to be provided by one's own contribution towards the
											cost of unit financed
										</li>
										<li>
											The cost of dwelling unit which is by own contribution financed less the loan amount, can be met from direct remittances from abroad through normal banking
											channels, the Non-Resident (External) [NR(E)] Account and/or Non-Resident (Ordinary) [NR(O)] account in India
										</li>
										<li>
											However, repayment of the loan, comprising of the principal and interest including all the charges are to be remitted to the HFC from abroad through normal
											banking channels, the Non-Resident (External) [NR(E)] Account and/or Non-Resident (Ordinary) [NR(O)] account in India
										</li>
									</ul>
								</div>

								<p>
									The repayment option for NRIs is that they can pay through the funds held in any non-resident account maintained in accordance with the provisions of the Foreign
									Exchange Management Act, 1999, and the regulations made by the RBI from time to time.
								</p>
							</div>

							<div>
								<div className="section-title relative">
									<h2 className="capitalize">Documents Required for Loan</h2>
								</div>

								<p>
									Apart from the documents mentioned below, a vital document required while processing any NRI home loan is the ‘Power of Attorney’ (POA). Since the borrower is not
									based in India, the POA is important because HFCs would need a 'representative' 'in lieu of' the NRI to deal with if necessary. Although not obligatory, the POA is
									usually drawn on the NRI's parents/wife/children.
								</p>

								<div className="document-pointwise">
									<p>
										<strong>The documents needed for obtaining NRI home loans are:</strong>
									</p>
									<ul className="nri_li">
										<li>Passport and Visa</li>
										<li>A copy of the appointment letter and contract from the company employing the applicant</li>
										<li>
											The labor card/ identity card (translated in English and countersigned by the consulate) if the person is employed in the Middle East Salary certificate (in
											English) specifying name, date of joining, designation and salary details
										</li>
										<li>Bank Statements for the last six months</li>
									</ul>
								</div>
								<br />
								<div className="list-of-documents">
									<p>
										<strong>List of Classified documents for Salaried and Self Employed NRI Applicants:</strong>
									</p>
									<br />
									<div className="inner-flex2">
										<div className="property-documents">
											<div className="section-title relative">
												<p>Salaried NRI Applicants</p>
											</div>
											<ul className="nri_li">
												<li>Copy of a valid passport showing visa stamps</li>
												<li>Copy of valid visa/ work permit/ equivalent document supporting the NRI status of the proposed account holder</li>
												<li>Overseas bank A/C for the last 3 months showing salary credits</li>
												<li>Latest contract copy evidencing salary/ salary certificate/wage slips</li>
											</ul>
										</div>
										<div className="property-documents">
											<div className="section-title relative">
												<p>Self-Employed NRI Applicants</p>
											</div>
											<ul className="nri_li">
												<li>Passport copy with valid visa stamps</li>
												<li>Brief profile of the applicant and business/ Trade license or an equivalent document</li>
												<li>6 months overseas bank account statements and NRE/ NRO account</li>
												<li>
													Computation of income, P&L account and B/Sheet for last 3 years certified by the C.A. / CPA or any other relevant authority as the case may be (or
													equivalent company accounts)
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>

							<div className="property-documents">
								<div className="section-title relative">
									<h2 className="capitalize">Property Documents</h2>
								</div>

								<ul className="nri_li">
									<li>Original title deeds tracing the title of the property for at least a period of last 13 years</li>
									<li>Encumbrance Certificate for the last 13 years</li>
									<li>Agreement of sale/ construction, if any</li>
									<li>Receipts for payments made for purchase of the dwelling unit</li>
									<li>Approved plan/license</li>
									<li>ULC clearance/conversion order, etc.</li>
									<li>
										Receipts for having invested the margin money through normal banking channels from the Non-Resident (External) account in India and/or the Non-Resident
										(Ordinary) account in India
									</li>
									<li>Latest tax paid receipt</li>
									<li>Allotment letter from the co-operative society/ association of apartment owners</li>
									<li>Agreement for sale/ sale deed/ detailed cost estimate from the Architect/ Engineer for property to be purchased/ constructed/ extended/ improved</li>
									<li>Copy of approved drawings of proposed construction/ purchase/ extension</li>
								</ul>
							</div>
							<br />

							<div className="additional-documents">
								<p>
									<strong>Additional Documents to be Submitted by Person of Indian Origin</strong>
								</p>
								<br />
								<p>
									<strong>Photocopy of PIO Card</strong>
								</p>
								<p>If the PIO card is not available, photocopies of any of the following documents:</p>
								<br />
								<ul className="nri_li">
									<li>The current passport with birthplace as 'INDIA'</li>
									<li>The Indian passport, if held by the individual earlier</li>
									<li>Parent’s/Grandparent’s Indian passport/ Birth Certificate/ Marriage Certificate substantiating the individuals claim as a person of Indian origin</li>
								</ul>
							</div>
							{/* additional document section end */}
						</div>
					</div>
					{/* tab 2 */}
				</div>
			</div>

			<div className={`gallery_interior_wrapper ${openId === "interior" ? "active" : ""}`}>
				<div className="tab_tb_padding">
					<div className="inner-flex">
						<div className="career_position_block">
							<div className="inner-flex2">
								{faqSections.map((section, index) => (
									<div key={index} className="career_position_list">
										<div className="inner-flex accordion_click" onClick={() => toggleAccordion(index)} style={{ cursor: "pointer" }}>
											<div className="project-filter-div wmcx w100 relative">
												<h3>{section.title}</h3>
											</div>
											<div className="career_arrow_new">
												<img src="/images/icon/down_arrow.svg" alt={section.title} width={20} height={20} className={activeAccordion === index ? "rotate-180" : ""} />
											</div>
										</div>
										<div
											className="content_accordian"
											style={{
												display: activeAccordion === index ? "block" : "none",
											}}>
											<div className="content-size-div" style={{ paddingTop: "10px" }}>
												<div className="inner-flex">{section.content}</div>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default NriCornerTabDetail
