import React from "react"

function TriCityAdvantage({ subtitle, title, content, imageUrl }) {
	return (
		<div className="section7-wrapper main-container flex-between">
			<div className="sec7-text-container">
				<div className="inner-flex inner-flex-small">
					<div className="inner-flex inner-flex-smallest">
						<div className="section-subtitle" data-aos="fade-up" data-aos-delay="300">
							<h4>Gandhinagar | Ahmedabad | GIFT City</h4>
						</div>
						<div className="section-title" data-aos="fade-up" data-aos-delay="500">
							<h2>Tri-city Advantage</h2>
						</div>
					</div>
					<div className="section-content" data-aos="fade-up" data-aos-delay="700">
						<p>
							Gandhinagar, Ahmedabad, and GIFT city have a unique symbiotic cooperation among them because of their diverse characters and seamless connectivity via road and metro. This
							has tremendous potential not only at the state and the national level but also at the international level creating a lot of opportunities for businesses.
						</p>
					</div>
				</div>
			</div>
			<div className="sec7-img-container" data-aos="fade-up" data-aos-delay="500">
				<img src="/images/sec7-main-image.webp" alt="tri-city-map" />
			</div>
		</div>
	)
}

export default TriCityAdvantage
