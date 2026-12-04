import React from "react";

import INFO from "../../data/user";
import SwimmingArt from "./skills/SwimmingArt";
import BadmintonArt from "./skills/BadmintonArt";
import TableTennisArt from "./skills/TableTennisArt";
import TennisArt from "./skills/TennisArt";
import CelloArt from "./skills/CelloArt";
import CodingArt from "./skills/CodingArt";

import "./styles/skills.css";

const SKILL_ART_MAP = {
	swimming: SwimmingArt,
	badminton: BadmintonArt,
	"table-tennis": TableTennisArt,
	tennis: TennisArt,
	cello: CelloArt,
	coding: CodingArt,
};

const Skills = () => {
	return (
		<div className="skills-section">
			<div className="skills-header">
				<h2 id="homepage-skills-heading" className="skills-heading">
					Skills
				</h2>
				<span className="skills-hint">Hover to play</span>
			</div>

			<div className="skills-grid">
				{INFO.skills.map((skill) => {
					const ArtComponent = SKILL_ART_MAP[skill.id];
					return (
						<article
							key={skill.id}
							className={`skill-card skill-card-${skill.id}`}
							tabIndex={0}
							aria-label={`${skill.name}: ${skill.level}%`}
						>
							<div className="skill-art-stage">
								{ArtComponent && <ArtComponent />}
							</div>

							<div className="skill-info">
								<div className="skill-row">
									<h3 className="skill-name">{skill.name}</h3>
									<span className="skill-percent">
										{skill.level}%
									</span>
								</div>

								<div
									className="skill-bar-track"
									role="progressbar"
									aria-label={`${skill.name} proficiency`}
									aria-valuenow={skill.level}
									aria-valuemin={0}
									aria-valuemax={100}
								>
									<div
										className="skill-bar-fill"
										style={{ width: `${skill.level}%` }}
									/>
								</div>
							</div>
						</article>
					);
				})}
			</div>
		</div>
	);
};

export default Skills;
