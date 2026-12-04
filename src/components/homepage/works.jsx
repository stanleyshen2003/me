import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";
import withBase from "../../shared/utils/asset";

import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work"
				body={
					<div className="works-body">
						<div className="work">
							<img
								src={withBase("asml.webp")}
								alt="ASML"
								loading="lazy"
								decoding="async"
								className="work-image"
							/>
							<div className="work-details">
								<div className="work-header-row">
									<div className="work-title">ASML</div>
									<div className="work-duration">
										2025 Jan. - 2025 Jul.
									</div>
								</div>
								<div className="work-subtitle">
									Software Engineer Intern
								</div>
							</div>
						</div>

						<div className="work">
							<img
								src={withBase("cloudmile.webp")}
								alt="CloudMile"
								loading="lazy"
								decoding="async"
								className="work-image"
							/>
							<div className="work-details">
								<div className="work-header-row">
									<div className="work-title">CloudMile</div>
									<div className="work-duration">
										2024 Jul. - 2024 Dec.
									</div>
								</div>
								<div className="work-subtitle">
									Technical Account Manager Intern
								</div>
							</div>
						</div>
					</div>
				}
			/>
		</div>
	);
};

export default Works;
