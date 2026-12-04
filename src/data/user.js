import withBase from "../shared/utils/asset";

const INFO = {
	main: {
		title: "Stanley Shen",
		name: "Stanley Shen",
		email: "stanley.shen2003@gmail.com",
		logo: withBase("logo.webp"),
	},

	socials: {
		github: "https://github.com/stanleyshen2003",
		linkedin: "https://linkedin.com/in/yuhongshen",
		instagram: "https://www.instagram.com/stanley_shen__2003/",
		facebook: "https://www.facebook.com/stanley.shen.908",
	},

	homepage: {
		title: "A dedicated learner exploring the wonders of Computer Science",
		description:
			"I am Yu-Hong (Stanley) Shen, an M.S. Computer Science student at NYCU (Wireless Internet Lab, GPA 4.23/4.3) and Product Development Engineer (Full-Stack) at Synology. Previously an intern at Microsoft (Azure Maps), AMD, TSMC, ASML, and CloudMile, with research published at ACM SIGCOMM, USENIX NSDI, IEEE ICASI, and CoRL Workshop.",
	},

	education: [
		{
			school: "NYCU",
			degree: "M.S. Computer Science",
			period: "Sep. 2025 – Present",
			meta: "GPA 4.23/4.3 · Wireless Internet Lab",
		},
		{
			school: "NYCU",
			degree: "B.S. Computer Science",
			period: "Sep. 2021 – Jun. 2025",
			meta: "GPA 4.2/4.3 · Rank 17/168 (Top 10%) · HCIS Lab",
		},
	],

	works: [
		{
			company: "Synology",
			role: "Product Development Engineer (Full-Stack)",
			period: "Dec. 2026 – Present",
			logo: withBase("synology.webp"),
		},
		{
			company: "Microsoft",
			role: "Azure Maps Backend Intern",
			period: "Sep. 2026 – Dec. 2026",
			logo: withBase("microsoft.svg"),
		},
		{
			company: "AMD",
			role: "Foundry Product Operation Intern",
			period: "Jun. 2026 – Aug. 2026",
			logo: withBase("amd.svg"),
		},
		{
			company: "TSMC",
			role: "IT BSID DevOps Engineer Intern",
			period: "Jul. 2025 – Aug. 2025",
			logo: withBase("tsmc.svg"),
		},
		{
			company: "ASML",
			role: "D&E Software Engineer Intern",
			period: "Jan. 2025 – Jun. 2025",
			logo: withBase("asml.webp"),
		},
		{
			company: "CloudMile",
			role: "Technical Account Manager Intern",
			period: "Jul. 2024 – Dec. 2024",
			logo: withBase("cloudmile.webp"),
		},
	],

	publications: [
		{
			title: "Rate-Assured GPU Inference for 5G AI Slices",
			authors:
				"Yu-Hong Shen, Wen-Ju Chiang, Hsiang-Ming Hung, Yen-Ting Kuo, Chien-Chao Tseng, Meng-Hsun Tsai",
			venue: "ACM SIGCOMM (Poster)",
			year: "2026",
			summary:
				"Extended 5G network slicing with GPU-side scheduling to enforce end-to-end latency guarantees for edge AI.",
			link: "https://dl.acm.org/doi/10.1145/3789240.3830291",
			linkLabel: "ACM DL",
		},
		{
			title: "AgentOps: A Kubernetes-based DevOps Framework for Managing Agentic AI Lifecycle",
			authors:
				"Yu-Hong Shen, Wen-Ju Chiang, Yong-Xiang Zhan, Chien-Chao Tseng",
			venue: "IEEE ICASI",
			year: "2026",
			summary:
				"Designed a Kubernetes-based framework decoupling agent artifacts for independent CI/CD and observability.",
		},
		{
			title: "Hybrid L7/eBPF Proxy: User Space Classification with Kernel-Space Socket Splicing",
			authors:
				"Wen-Ju Chiang, Hsiang-Ming Hung, Yu-Hong Shen, Yen-Ting Kuo, Chien-Chao Tseng, Meng-Hsun Tsai",
			venue: "USENIX NSDI (Poster)",
			year: "2026",
			summary:
				"Designed a hybrid L7/eBPF proxy that achieves near kernel-level performance with full L7 visibility.",
		},
		{
			title: "Mitigating Cross-Modal Distraction and Ensuring Geometric Feasibility via Affordance-Guided and Self-Consistent MLLMs for Task Planning in Instruction-Following Manipulation",
			authors:
				"Yu-Hong Shen, Chuan-Yu Wu, Yi-Ru Yang, Yen-Ling Tai, Yi-Ting Chen",
			venue: "CoRL 2025 Workshop iCare",
			year: "2025",
			summary:
				"Developed an affordance-guided, self-consistent MLLM planner to reduce cross-modal distraction and enforce geometric feasibility.",
			link: "https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/",
			linkLabel: "Project Page",
		},
	],

	timeline: [
		{
			id: "synology",
			category: "Work",
			period: "Dec. 2026 – Present",
			title: "Synology",
			subtitle: "Product Development Engineer (Full-Stack)",
			logo: withBase("synology.webp"),
			highlights: [
				"Joining Synology as a Full-Stack Product Development Engineer.",
			],
		},
		{
			id: "microsoft",
			category: "Work",
			period: "Sep. 2026 – Dec. 2026",
			title: "Microsoft",
			subtitle: "Azure Maps Backend Intern",
			logo: withBase("microsoft.svg"),
			highlights: [
				"Backend engineering internship on Microsoft Azure Maps services.",
			],
		},
		{
			id: "amd",
			category: "Work",
			period: "Jun. 2026 – Aug. 2026",
			title: "AMD",
			subtitle: "Foundry Product Operation Intern · Hsinchu, Taiwan",
			logo: withBase("amd.svg"),
			highlights: [
				"Built parser and visualizer for SMT8 specs, flagging misconfigurations against profiling data and diffing across versions.",
				"Trained a DL model detecting wafer map patterns, cutting LLM labeling tokens by 80% via semi-supervised learning.",
			],
		},
		{
			id: "pub-sigcomm",
			category: "Publications",
			period: "2026",
			title: "Rate-Assured GPU Inference for 5G AI Slices",
			subtitle: "ACM SIGCOMM (Poster) · First Author",
			link: "https://dl.acm.org/doi/10.1145/3789240.3830291",
			linkLabel: "ACM DL",
			highlights: [
				"Extended 5G network slicing with GPU-side scheduling to enforce end-to-end latency guarantees for edge AI.",
			],
		},
		{
			id: "pub-icasi",
			category: "Publications",
			period: "2026",
			title: "AgentOps: A Kubernetes-based DevOps Framework for Managing Agentic AI Lifecycle",
			subtitle: "IEEE ICASI · First Author",
			highlights: [
				"Designed a Kubernetes-based framework decoupling agent artifacts for independent CI/CD and observability.",
			],
		},
		{
			id: "pub-nsdi",
			category: "Publications",
			period: "2026",
			title: "Hybrid L7/eBPF Proxy: User Space Classification with Kernel-Space Socket Splicing",
			subtitle: "USENIX NSDI (Poster) · Co-Author",
			highlights: [
				"Designed a hybrid L7/eBPF proxy achieving near kernel-level performance with full L7 visibility.",
			],
		},
		{
			id: "nycu-ms",
			category: "Education",
			period: "Sep. 2025 – Present",
			title: "National Yang Ming Chiao Tung University (NYCU)",
			subtitle: "M.S. Computer Science · Wireless Internet Lab",
			highlights: [
				"Overall GPA: 4.23 / 4.3.",
				"Researching GPU inference QoS, 5G AI slicing, eBPF proxies, and Kubernetes AgentOps.",
			],
		},
		{
			id: "pub-corl",
			category: "Publications",
			period: "2025",
			title: "Affordance-Guided and Self-Consistent MLLMs for Instruction-Following Manipulation",
			subtitle: "CoRL 2025 Workshop iCare · First Author",
			link: "https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/",
			linkLabel: "Project Page",
			highlights: [
				"Developed an affordance-guided, self-consistent MLLM planner to reduce cross-modal distraction and enforce geometric feasibility.",
			],
		},
		{
			id: "tsmc",
			category: "Work",
			period: "Jul. 2025 – Aug. 2025",
			title: "TSMC",
			subtitle: "IT BSID DevOps Engineer Intern · Hsinchu, Taiwan",
			logo: withBase("tsmc.svg"),
			highlights: [
				"Designed and implemented frontend and backend services using Java and Next.js.",
				"Deployed containerized services to a Kubernetes cluster with Azure DevOps pipelines.",
			],
		},
		{
			id: "asml",
			category: "Work",
			period: "Jan. 2025 – Jun. 2025",
			title: "ASML Holding N.V.",
			subtitle: "D&E Software Engineer Intern · Taipei, Taiwan",
			logo: withBase("asml.webp"),
			highlights: [
				"Conducted a comprehensive survey on Java 8 to 11 migration using OpenRewrite.",
				"Implemented an automated performance analysis pipeline across test tooling.",
			],
		},
		{
			id: "cloudmile",
			category: "Work",
			period: "Jul. 2024 – Dec. 2024",
			title: "CloudMile Inc.",
			subtitle: "Technical Account Manager Intern · Taipei, Taiwan",
			logo: withBase("cloudmile.webp"),
			highlights: [
				"Validated cloud solution PoCs and deployed client solutions to production.",
				"Earned GCP Professional Cloud Architect certification during the internship.",
			],
		},
		{
			id: "nycu-bs",
			category: "Education",
			period: "Sep. 2021 – Jun. 2025",
			title: "National Yang Ming Chiao Tung University (NYCU)",
			subtitle: "B.S. Computer Science · HCIS Lab",
			highlights: [
				"Overall GPA: 4.2 / 4.3 · Rank 17 / 168 (Top 10%).",
				"Conducted robotics & MLLM manipulation research in the Human-centered Intelligent Systems Lab.",
			],
		},
	],

	certificates: [
		{
			name: "GCP Professional Cloud Architect",
			detail: "Certified during internship at CloudMile",
		},
		{
			name: "TOEIC 965",
			detail: "Reading 485 / Listening 480",
		},
		{
			name: "GEPT High-Intermediate",
			detail: "Total 225 / Reading 117 / Listening 108",
		},
	],

	about: {
		title: "Hi, I'm Stanley Shen.",
		description:
			"I am currently an M.S. student in NYCU CS (GPA 4.23/4.3) in the Wireless Internet Lab and a Product Development Engineer (Full-Stack) at Synology. My research spans networking QoS for GPU services, 5G AI slicing, eBPF proxies, and Kubernetes-based AgentOps — with work published at ACM SIGCOMM (Poster), USENIX NSDI (Poster), IEEE ICASI, and CoRL 2025 Workshop iCare. Previously, I interned across Microsoft (Azure Maps Backend), AMD, TSMC, ASML, and CloudMile, and graduated in the top 10% (Rank 17/168, GPA 4.2/4.3) from B.S. CS at NYCU.\n\nI'm a disciplined and determined person with a deep passion for computer science. I've always enjoyed working on collaborative projects where ideas flow, people support each other, and the team grows together. My long-term involvement in orchestra and swimming since childhood has also shaped my teamwork, discipline, and perseverance — values I carry into every challenge I take on. I also hold the GCP Professional Cloud Architect certification and scored 965 on TOEIC.",
	},
	articles: {
		title: "Thoughts Compiled",
		description:
			"中英夾雜區",
	},

	albums: {
		title: "Captured Moments",
		description:
			"Cool & Fun pictures of my life.",
	},

	pj: {
		title: "Lines of Code, Layers of Effort",
		description:
			"I've worked on a variety of projects over the years and I'm proud of the progress I've made. Many of these projects are open-source and available for others to explore and contribute to. If you're interested in any of the projects I've worked on, please feel free to check out the code and suggest any improvements or enhancements you might have in mind. Collaborating with others is a great way to learn and grow, and I'm always open to new ideas and feedback.",
	},

	projects: [
		{
			id: "robotics-research",
			title: "Robotics Research (CoRL 2025 Workshop Oral)",
			description:
				"CoRL 2025 Workshop iCare (Oral): Mitigating Cross-Modal Distraction and Ensuring Geometric Feasibility via Affordance-Guided and Self-Consistent MLLMs for Task Planning in Instruction-Following Manipulation.",
			logo: withBase("robot.webp"),
			linkText: "View Research Page",
			link: "https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/",
		},

		{
			id: "nycu-cs-hw",
			title: "NYCU CS HWs",
			description:
				"This is a collection of my homework assignments during Bachelor in NYCU CS. The assignments are organized by course, and you can find the code for each assignment in the corresponding folder.",
			logo: withBase("homework.webp"),
			linkText: "View Assignments",
			link: "https://github.com/stanleyshen2003/NYCU-CS-HW",
		},

		{
			id: "multispeaker-transcription",
			title: "Multispeaker Transcription",
			description:
				"Meichu Hackathon Project. Won 3rd place in Google group - Android accessibility. We implemented an application that identify the speacker, transcript, and display the result on a cellphone.",
			logo: withBase("android.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/multispeaker_transcription",
		},

		{
			id: "moddpo",
			title: "MODDPO",
			description:
				"Deep Learning Course Project. Project title: Multi-Objective Denoising Diffusion Policy Optimization. We combine DDPO and PGMORL to finetune diffusion model for multi-objective RL.",
			logo: withBase("moddpo.webp"),
			linkText: "View Project",
			link: "https://github.com/KJLdefeated/MODDPO",
		},

		{
			id: "lab-management",
			title: "Lab Requirements Management",
			description:
				"Cloud Native Course Project. We built a lab requirements management system using Next.js, Express.js, and MongoDB. The system allows users to manage lab requirements, track progress, and update requests.",
			logo: withBase("lab.webp"),
			linkText: "View Project",
			link: "https://github.com/kobslbj/Lab_Requirements_Management",
		},

		{
			id: "rl-quant-trading",
			title: "RL on Quantitative Trading",
			description:
				"Introduction to Artificial Intelligence Course Project. We built a training environment, web-scrapped the dataset, and implemented DQN, DDQN, Policy Gradient and Trajectory Transformer on stock trading.",
			logo: withBase("trading.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/Trajectory-Transformer-for-Quatitative-Trading",
		},

		{
			id: "rl-car-racing",
			title: "RL on Car Racing",
			description:
				"Selected Topics for RL Course Project. I implemented TD3 / PPO on a first person view car racing game. I designed the reward function for the game and ranked 5th and 9th on two maps in the car racing competition.",
			logo: withBase("car.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/Selected-Topics-for-Reinforcement-Learning",
		},

		{
			id: "wordle-game",
			title: "Wordle game",
			description:
				"This is a wordle game without out daily limit. I web-scrapped the dictionary and implemented the game with p5.js. Almost all the features in the original game were implemented.",
			logo: withBase("wordle.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/infinite_wordle",
		},
	],
};

export default INFO;
