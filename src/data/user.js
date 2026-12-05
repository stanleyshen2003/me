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
		title: "Hi! I'm Yu-Hong Shen\n(Stanley)",
		// TODO(onboarding): Restore Synology wording after onboarding:
		// description:
		// 	"I'm currently a Full-Stack Engineer at Synology and an NYCU Computer Science B.S. & M.S. graduate. During school, I spent a lot of time exploring networks: neural networks (deep learning) and computer networks (administration and acceleration). Along the way, I also interned at Microsoft, AMD, TSMC, ASML, and CloudMile. Feel free to connect!",
		description:
			"I'm an NYCU Computer Science B.S. & M.S. graduate. During school, I spent a lot of time exploring networks: neural networks (deep learning) and computer networks (administration and acceleration). Along the way, I also interned at Microsoft, AMD, TSMC, ASML, and CloudMile. Feel free to connect!",
	},

	skills: [
		{ id: "swimming", name: "Swimming", level: 90 },
		{ id: "badminton", name: "Badminton", level: 60 },
		{ id: "table-tennis", name: "Table Tennis", level: 35 },
		{ id: "tennis", name: "Tennis", level: 20 },
		{ id: "cello", name: "Cello", level: 30 },
		{ id: "coding", name: "Coding", level: 40 },
	],

	education: [
		{
			school: "NYCU",
			degree: "M.S. Computer Science",
			period: "Sep. 2025 – Dec. 2026",
			meta: "GPA 4.23/4.3 · Wireless Internet Lab",
		},
		{
			school: "NYCU",
			degree: "B.S. Computer Science",
			period: "Sep. 2021 – Jun. 2025",
			meta: "GPA 4.2/4.3 · Rank 17/168 · HCIS Lab",
		},
	],

	works: [
		// TODO(onboarding): Uncomment Synology after onboarding
		// {
		// 	company: "Synology",
		// 	role: "Product Development Engineer (Full-Stack)",
		// 	period: "Dec. 2026 – Present",
		// 	logo: withBase("synology.webp"),
		// },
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
			venue: "ACM SIGCOMM 2026 (Poster)",
			year: "Aug. 2026",
			date: "2026-08",
			summary:
				"Extended 5G network slicing with GPU-side scheduling to enforce end-to-end latency guarantees for edge AI.",
			link: "https://dl.acm.org/doi/10.1145/3789240.3830291",
			linkLabel: "ACM DL",
		},
		{
			title: "Hybrid L7/eBPF Proxy: User Space Classification with Kernel-Space Socket Splicing",
			authors:
				"Wen-Ju Chiang, Hsiang-Ming Hung, Yu-Hong Shen, Yen-Ting Kuo, Chien-Chao Tseng, Meng-Hsun Tsai",
			venue: "USENIX NSDI '26 (Poster)",
			year: "May 2026",
			date: "2026-05",
			summary:
				"Designed a hybrid L7/eBPF proxy that achieves near kernel-level performance with full L7 visibility.",
		},
		{
			title: "AgentOps: A Kubernetes-based DevOps Framework for Managing Agentic AI Lifecycle",
			authors:
				"Yu-Hong Shen, Wen-Ju Chiang, Yong-Xiang Zhan, Chien-Chao Tseng",
			venue: "IEEE ICASI 2026",
			year: "Apr. 2026",
			date: "2026-04",
			summary:
				"Designed a Kubernetes-based framework decoupling agent artifacts for independent CI/CD and observability.",
		},
		{
			title: "Mitigating Cross-Modal Distraction and Ensuring Geometric Feasibility via Affordance-Guided and Self-Consistent MLLMs for Task Planning in Instruction-Following Manipulation",
			authors:
				"Yu-Hong Shen, Chuan-Yu Wu, Yi-Ru Yang, Yen-Ling Tai, Yi-Ting Chen",
			venue: "CoRL 2025 Workshop iCARE",
			year: "Sep. 2025",
			date: "2025-09",
			summary:
				"Developed an affordance-guided, self-consistent MLLM planner to reduce cross-modal distraction and enforce geometric feasibility.",
			link: "https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/",
			linkLabel: "Project Page",
		},
	],

	openSource: [
		{
			repo: "dotnet/machinelearning",
			pr: "#7761",
			title: "Preserve LightGBM validation groups after dataset loading",
			tag: "C# / ML",
			link: "https://github.com/dotnet/machinelearning/pull/7761",
		},
		{
			repo: "nodejs/userland-migrations",
			pr: "#417",
			title: "Add codemod for DEP0159 ERR_INVALID_CALLBACK replacement",
			tag: "Node.js",
			link: "https://github.com/nodejs/userland-migrations/pull/417",
		},
		{
			repo: "Effect-TS/effect",
			pr: "#6147",
			title: "Preserve fiber context in HttpLayerRouter.addHttpApi for API-level middleware",
			tag: "TypeScript",
			link: "https://github.com/Effect-TS/effect/pull/6147",
		},
		{
			repo: "argoproj/argo-workflows",
			pr: "#15827",
			title: "Delete stale TaskGroup children on retry with parameter override",
			tag: "Go / K8s",
			link: "https://github.com/argoproj/argo-workflows/pull/15827",
		},
		{
			repo: "apache/airflow",
			pr: "#64300",
			title: "Fix Starlette 1.0.0 compatibility in TemplateResponse calls",
			tag: "Python",
			link: "https://github.com/apache/airflow/pull/64300",
		},
		{
			repo: "pyrefly-org/pyrefly",
			pr: "#2962",
			title: "Emit error when @dataclass is applied to a Protocol class",
			tag: "Rust / Python",
			link: "https://github.com/pyrefly-org/pyrefly/pull/2962",
		},
	],

	timeline: [
		// TODO(onboarding): Uncomment Synology after onboarding
		// {
		// 	id: "synology",
		// 	category: "Work",
		// 	type: "interval",
		// 	start: "2026-12",
		// 	end: "2026-12",
		// 	ongoing: true,
		// 	period: "Dec. 2026 – Present",
		// 	shortLabel: "Synology",
		// 	title: "Synology",
		// 	subtitle: "Product Development Engineer (Full-Stack)",
		// 	logo: withBase("synology.webp"),
		// 	highlights: [
		// 		"Joining Synology as a Full-Stack Product Development Engineer.",
		// 	],
		// },
		{
			id: "microsoft",
			category: "Work",
			type: "interval",
			start: "2026-09",
			end: "2026-12",
			ongoing: false,
			period: "Sep. 2026 – Dec. 2026",
			shortLabel: "Microsoft",
			title: "Microsoft",
			subtitle: "Azure Maps Backend Intern",
			logo: withBase("microsoft.svg"),
			highlights: [
				"Backend engineering internship on Microsoft Azure Maps services.",
			],
		},
		{
			id: "pub-sigcomm",
			category: "Publications",
			type: "point",
			date: "2026-08",
			period: "Aug. 2026",
			shortLabel: "ACM SIGCOMM 2026 (Poster)",
			title: "Rate-Assured GPU Inference for 5G AI Slices",
			subtitle: "ACM SIGCOMM 2026 (Poster) · First Author",
			link: "https://dl.acm.org/doi/10.1145/3789240.3830291",
			linkLabel: "ACM DL",
			highlights: [
				"Extended 5G network slicing with GPU-side scheduling to enforce end-to-end latency guarantees for edge AI.",
			],
		},
		{
			id: "amd",
			category: "Work",
			type: "interval",
			start: "2026-06",
			end: "2026-08",
			ongoing: false,
			period: "Jun. 2026 – Aug. 2026",
			shortLabel: "AMD",
			title: "AMD",
			subtitle: "Foundry Product Operation Intern · Hsinchu, Taiwan",
			logo: withBase("amd.svg"),
			highlights: [
				"Built parser and visualizer for SMT8 specs, flagging misconfigurations against profiling data and diffing across versions.",
				"Trained a DL model detecting wafer map patterns, cutting LLM labeling tokens by 80% via semi-supervised learning.",
			],
		},
		{
			id: "pub-nsdi",
			category: "Publications",
			type: "point",
			date: "2026-05",
			period: "May 2026",
			shortLabel: "USENIX NSDI '26 (Poster)",
			title: "Hybrid L7/eBPF Proxy: User Space Classification with Kernel-Space Socket Splicing",
			subtitle: "USENIX NSDI '26 (Poster) · Co-Author",
			highlights: [
				"Designed a hybrid L7/eBPF proxy achieving near kernel-level performance with full L7 visibility.",
			],
		},
		{
			id: "pub-icasi",
			category: "Publications",
			type: "point",
			date: "2026-04",
			period: "Apr. 2026",
			shortLabel: "IEEE ICASI 2026",
			title: "AgentOps: A Kubernetes-based DevOps Framework for Managing Agentic AI Lifecycle",
			subtitle: "IEEE ICASI 2026 · First Author",
			highlights: [
				"Designed a Kubernetes-based framework decoupling agent artifacts for independent CI/CD and observability.",
			],
		},
		{
			id: "pub-corl",
			category: "Publications",
			type: "point",
			date: "2025-09",
			period: "Sep. 2025",
			shortLabel: "CoRL 2025 Workshop iCARE",
			title: "Mitigating Cross-Modal Distraction and Ensuring Geometric Feasibility via Affordance-Guided and Self-Consistent MLLMs for Task Planning in Instruction-Following Manipulation",
			subtitle: "CoRL 2025 Workshop iCARE · First Author",
			link: "https://hcis-lab.github.io/Affordance-Guided-Self-Consistent-MLLM/",
			linkLabel: "Project Page",
			highlights: [
				"Developed an affordance-guided, self-consistent MLLM planner to reduce cross-modal distraction and enforce geometric feasibility.",
			],
		},
		{
			id: "nycu-ms",
			category: "Education",
			type: "interval",
			start: "2025-09",
			end: "2026-12",
			ongoing: false,
			period: "Sep. 2025 – Dec. 2026",
			shortLabel: "NYCU M.S. CS",
			title: "National Yang Ming Chiao Tung University (NYCU)",
			subtitle: "M.S. Computer Science · Wireless Internet Lab",
			highlights: [
				"Overall GPA: 4.23 / 4.3.",
				"Researched GPU inference QoS, 5G AI slicing, eBPF proxies, and Kubernetes AgentOps.",
			],
		},
		{
			id: "tsmc",
			category: "Work",
			type: "interval",
			start: "2025-07",
			end: "2025-08",
			ongoing: false,
			period: "Jul. 2025 – Aug. 2025",
			shortLabel: "TSMC",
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
			type: "interval",
			start: "2025-01",
			end: "2025-06",
			ongoing: false,
			period: "Jan. 2025 – Jun. 2025",
			shortLabel: "ASML",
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
			type: "interval",
			start: "2024-07",
			end: "2024-12",
			ongoing: false,
			period: "Jul. 2024 – Dec. 2024",
			shortLabel: "CloudMile",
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
			type: "interval",
			start: "2022-09",
			end: "2025-06",
			ongoing: false,
			period: "Sep. 2022 – Jun. 2025",
			shortLabel: "NYCU B.S. CS",
			title: "National Yang Ming Chiao Tung University (NYCU)",
			subtitle: "B.S. Computer Science · HCIS Lab",
			highlights: [
				"Overall GPA: 4.2 / 4.3 · Rank 17 / 168.",
				"Conducted robotics & MLLM manipulation research in the Human-centered Intelligent Systems Lab.",
			],
		},
		{
			id: "nycu-imf",
			category: "Education",
			type: "interval",
			start: "2021-09",
			end: "2022-06",
			ongoing: false,
			period: "Sep. 2021 – Jun. 2022",
			shortLabel: "NYCU IMF",
			title: "National Yang Ming Chiao Tung University (NYCU)",
			subtitle: "Information Management and Finance (IMF)",
			highlights: [
				"Completed freshman year before transferring to Computer Science.",
			],
		},
		{
			id: "chenggong-hs",
			category: "Education",
			type: "interval",
			start: "2018-09",
			end: "2021-06",
			ongoing: false,
			period: "Sep. 2018 – Jun. 2021",
			shortLabel: "Chenggong High School",
			title: "Taipei Municipal Chenggong High School",
			subtitle: "Senior High School",
			highlights: [],
		},
		{
			id: "zhongzheng-jhs",
			category: "Education",
			type: "interval",
			start: "2015-09",
			end: "2018-06",
			ongoing: false,
			period: "Sep. 2015 – Jun. 2018",
			shortLabel: "Zhongzheng Junior High",
			title: "Taipei Municipal Zhongzheng Junior High School",
			subtitle: "Junior High School",
			highlights: [],
		},
		{
			id: "mandarin-es",
			category: "Education",
			type: "interval",
			start: "2009-09",
			end: "2015-06",
			ongoing: false,
			period: "Sep. 2009 – Jun. 2015",
			shortLabel: "Mandarin Elementary",
			title: "Taipei Mandarin Experimental Elementary School",
			subtitle: "Elementary School",
			highlights: [],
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
		// TODO(onboarding): Restore Synology wording after onboarding
		// description:
		// 	"I am a Product Development Engineer (Full-Stack) at Synology with an M.S. in Computer Science from NYCU (Wireless Internet Lab, GPA 4.23/4.3). My research spans networking QoS for GPU services, 5G AI slicing, eBPF proxies, and Kubernetes-based AgentOps — with work published at ACM SIGCOMM (Poster), USENIX NSDI (Poster), IEEE ICASI, and CoRL 2025 Workshop iCare. Previously, I interned across Microsoft (Azure Maps Backend), AMD, TSMC, ASML, and CloudMile, and graduated with a B.S. in CS from NYCU (Rank 17/168, GPA 4.2/4.3).\n\nI'm a disciplined and determined person with a deep passion for computer science. I've always enjoyed working on collaborative projects where ideas flow, people support each other, and the team grows together. My long-term involvement in orchestra and swimming since childhood has also shaped my teamwork, discipline, and perseverance — values I carry into every challenge I take on. I also hold the GCP Professional Cloud Architect certification and scored 965 on TOEIC.",
		description:
			"I hold an M.S. in Computer Science from NYCU (Wireless Internet Lab, GPA 4.23/4.3). My research spans networking QoS for GPU services, 5G AI slicing, eBPF proxies, and Kubernetes-based AgentOps — with work published at ACM SIGCOMM (Poster), USENIX NSDI (Poster), IEEE ICASI, and CoRL 2025 Workshop iCare. Previously, I interned across Microsoft (Azure Maps Backend), AMD, TSMC, ASML, and CloudMile, and graduated with a B.S. in CS from NYCU (Rank 17/168, GPA 4.2/4.3).\n\nI'm a disciplined and determined person with a deep passion for computer science. I've always enjoyed working on collaborative projects where ideas flow, people support each other, and the team grows together. My long-term involvement in orchestra and swimming since childhood has also shaped my teamwork, discipline, and perseverance — values I carry into every challenge I take on. I also hold the GCP Professional Cloud Architect certification and scored 965 on TOEIC.",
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
			"Here's a collection of my research publications, open-source contributions, and engineering projects. My work spans networking and cloud-native systems (5G/GPU scheduling, eBPF proxies, and Kubernetes AgentOps), machine learning and robotics, as well as merged pull requests to community tools. Feel free to explore the papers, PRs, and repositories below — feedback and collaborations are always welcome!",
	},

	projects: [
		{
			id: "nycu-cs-hw",
			title: "NYCU CS HWs",
			description:
				"This is a collection of my homework assignments during my Bachelor's in NYCU CS. The assignments are organized by course, and you can find the code for each assignment in the corresponding folder.",
			logo: withBase("homework.webp"),
			linkText: "View Assignments",
			link: "https://github.com/stanleyshen2003/NYCU-CS-HW",
		},

		{
			id: "multispeaker-transcription",
			title: "Multispeaker Transcription",
			description:
				"Meichu Hackathon Project. Won 3rd place in the Google group (Android accessibility). Built an application that identifies the speaker, transcribes speech, and displays the result on a mobile device.",
			logo: withBase("android.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/multispeaker_transcription",
		},

		{
			id: "moddpo",
			title: "MODDPO",
			description:
				"Deep Learning Course Project. Project title: Multi-Objective Denoising Diffusion Policy Optimization. We combine DDPO and PGMORL to fine-tune diffusion models for multi-objective RL.",
			logo: withBase("moddpo.webp"),
			linkText: "View Project",
			link: "https://github.com/KJLdefeated/MODDPO",
		},

		{
			id: "rl-quant-trading",
			title: "RL on Quantitative Trading",
			description:
				"Introduction to Artificial Intelligence Course Project. We built a training environment, web-scraped the dataset, and implemented DQN, DDQN, Policy Gradient and Trajectory Transformer on stock trading.",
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
			title: "Wordle Game",
			description:
				"This is a Wordle game without a daily limit. I web-scraped the dictionary and implemented the game with p5.js, recreating nearly all features of the original game.",
			logo: withBase("wordle.webp"),
			linkText: "View Project",
			link: "https://github.com/stanleyshen2003/infinite_wordle",
		},
	],
};

export default INFO;
