"use client"
import React from "react"
import CountUp from "react-countup"

function Countersec({ home_list }) {
	return (
		<div className="main-container">
			<div className="num-box-container">
				{home_list?.highlights_array.map((data, index) => (
					<div className="box1 box inner-flex inner-flex-smallest" key={index}>
						<h1 className="counter-value plus-icon" id={`counter-${index}`}>
							<CountUp end={parseInt(data?.name) || 0} duration={2} />
						</h1>
						<p>{data?.tag_line}</p>
					</div>
				))}
			</div>
		</div>
	)
}

export default Countersec
