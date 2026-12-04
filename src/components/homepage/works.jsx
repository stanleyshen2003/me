import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";
import INFO from "../../data/user";

import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work"
				body={
					<div className="works-body">
						{INFO.works.map((item) => (
							<div className="work" key={item.company}>
								<img
									src={item.logo}
									alt={item.company}
									loading="lazy"
									decoding="async"
									className="work-image"
								/>
								<div className="work-details">
									<div className="work-header-row">
										<div className="work-title">
											{item.company}
										</div>
										<div className="work-duration">
											{item.period}
										</div>
									</div>
									<div className="work-subtitle">
										{item.role}
									</div>
								</div>
							</div>
						))}
					</div>
				}
			/>
		</div>
	);
};

export default Works;
