// Profile content from the supplied resume; publication resources verified against official sources.
window.PROFILE = {
  "name": "Zhihao Zhan",
  "avatar": "./assets/avatar.png",
  "avatarCrop": { "x": 0.5, "y": 0.65, "zoom": 1.75 },
  "tagline": "Intelligence that acts in the physical world.",
  "intro": "M.Sc. student at Sun Yat-sen University, HCP Lab. Exploring embodied intelligence, robot learning, and the connection between perception and action.",
  "about": "I am a master’s student in the School of Computer Science at Sun Yat-sen University, working in the Human Cyber Physical Intelligence Integration (HCP) Lab, advised by Associate Professor Guangrun Wang and Professor Liang Lin. I received my bachelor’s degree in Intelligent Science and Technology from Sun Yat-sen University. My research focuses on vision–language–action models and world–action modeling, with an emphasis on action generation, language guidance, spatial generalization, and real-world robot evaluation.",
  "interests": [
    "Embodied AI",
    "Robot Learning",
    "VLA",
    "World-Action Model"
  ],
  "email": "zhanzhh6@mail2.sysu.edu.cn",
  "github": "https://github.com/Doo-mon",
  "news": [
    {
      "date": "2026.12",
      "text": "TAG accepted to AAAI 2027."
    },
    {
      "date": "2026.10",
      "text": "E0.5 released: a world–action model with future 3D geometry prediction.",
      "linkText": "E0.5",
      "linkUrl": "https://www.x-era.ai/e05/index.html",
      "icon": "🔥"
    },
    {
      "date": "2026.09",
      "text": "E0 accepted to NeurIPS 2026.",
      "linkText": "E0",
      "linkUrl": "https://doo-mon.github.io/e0web/"
    },
    {
      "date": "2026.05",
      "text": "JoyAI-RA 0.1 released: a robotic foundation model for cross-embodiment generalization.",
      "icon": "🔥",
      "linkText": "JoyAI-RA 0.1",
      "linkUrl": "https://joyai-ra.github.io/"
    },
    {
      "date": "2026.04",
      "text": "Stable Language Guidance accepted to ACL 2026."
    },
    {
      "date": "2026.03",
      "text": "AtomicVLA accepted to CVPR 2026."
    }
  ],
  "education": [
    {
      "date": "SEP 2024 — PRESENT",
      "title": "Sun Yat-sen University · M.Sc. in Computer Science and Technology",
      "detail": "School of Computer Science, HCP Lab. Advisors: Associate Professor Guangrun Wang and Professor Liang Lin."
    },
    {
      "date": "SEP 2020 — JUN 2024",
      "title": "Sun Yat-sen University · B.Eng. in Intelligent Science and Technology",
      "detail": "School of Intelligent Engineering. 🏅 National Scholarship, University Scholarship, and 🎓 Outstanding Graduate."
    }
  ],
  "internships": [
    {
      "date": "OCT 2026 — PRESENT",
      "title": "X-Era AI",
      "detail": "Large Model Algorithm Researcher. Research on embodied foundation models and world–action modeling, focusing on algorithm development, model training, and experimental evaluation.",
      "url": "https://www.ex-ai.cn/"
    },
    {
      "date": "JAN 2026 — SEP 2026",
      "title": "JD Explore Academy · Nuwa Lab",
      "detail": "Embodied AI Algorithm Intern. Contributed to JoyAI-RA 0.1 foundation model training through large-scale data processing, filtering, and dataset construction. Built video processing pipelines to support joint training on human manipulation videos and robot data."
    }
  ],
  "awards": [
    "2026 · Third Prize, Huawei Cup China Graduate Mathematical Contest in Modeling",
    "2025 · Third Prize, China Robotics and Artificial Intelligence Competition; Third Prize, Huawei Cup China Graduate Mathematical Contest in Modeling",
    "2023 · Second Prize, National University Students Transportation Science and Technology Competition",
    "2022 · First Prize, China Collegiate Big Data Challenge; Second Prize, Chinese Mathematics Competitions; Third Prize, National University Students Smart Car Competition",
    "2021 · First Prize, Asia and Pacific Mathematical Contest in Modeling (APMCM); Second Prize, Chinese Mathematics Competitions"
  ],
  "projects": [
    {
      "title": "E0",
      "fullTitle": "E0: Expressive Fine-Grained Discrete Action Prediction for Vision-Language-Action Models via Tweedie Discrete Diffusion",
      "category": "NeurIPS 2026",
      "authors": "First author",
      "summary": "Tweedie discrete diffusion for expressive, fine-grained action prediction in VLA models.",
      "description": "Represents robot actions as discrete tokens and learns complex action distributions through Tweedie discrete diffusion. I led method design, implementation, and experimental validation, including real-world data collection, evaluation pipeline development, and robot experiments.",
      "url": "https://doo-mon.github.io/e0web/",
      "tags": [
        "First author",
        "Discrete Diffusion",
        "VLA"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2511.21542"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2511.21542"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Doo-mon/e0"
        },
        {
          "label": "Project",
          "url": "https://doo-mon.github.io/e0web/"
        }
      ],
      "image": "./assets/papers/e0.png",
      "imageAlt": "E0 — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2511.21542v3#S3.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 1328,
      "imageHeight": 697
    },
    {
      "title": "TAG",
      "fullTitle": "TAG: Target-Agnostic Guidance for Stable Object-Centric Inference in Vision-Language-Action Models",
      "category": "AAAI 2027",
      "authors": "Co-first author",
      "summary": "Target-agnostic guidance for stable object-centric inference and spatial generalization.",
      "description": "Uses a target-agnostic reference branch to estimate the contribution of visual conditioning to action generation. Residual guidance strengthens target-relevant information for stable perception and spatial generalization. I contributed to method design and experimental analysis, studying how reference construction affects model stability. Accepted to AAAI 2027.",
      "url": "https://arxiv.org/abs/2603.24584",
      "tags": [
        "Co-first author",
        "Visual Guidance",
        "VLA"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2603.24584"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2603.24584"
        }
      ],
      "image": "./assets/papers/tag.png",
      "imageAlt": "TAG — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2603.24584v1#S3.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 1361,
      "imageHeight": 777
    },
    {
      "title": "Stable Language Guidance",
      "fullTitle": "Stable Language Guidance for Vision-Language-Action Models",
      "category": "ACL 2026",
      "authors": "First author",
      "summary": "Residual language guidance for more reliable instruction following in VLA models.",
      "description": "Introduces the RSS framework to model the independent contribution of language conditioning to action generation through residual guidance. MCSI expands the language semantic space, while RAS reduces interference from visual priors. I led algorithm design, experimental validation, and model analysis.",
      "url": "https://arxiv.org/abs/2601.04052",
      "tags": [
        "First author",
        "Language Guidance",
        "VLA"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2601.04052"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2601.04052"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Doo-mon/RSS"
        },
        {
          "label": "ACL Anthology",
          "url": "https://aclanthology.org/2026.acl-long.190/"
        }
      ],
      "image": "./assets/papers/rss.png",
      "imageAlt": "Stable Language Guidance — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2601.04052v2#S3.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 1435,
      "imageHeight": 873
    },
    {
      "title": "E0.5",
      "fullTitle": "E0.5: Scalable World-Action Modeling on 3D Foundation Models through Future Geometry Prediction and Backbone Mixtures",
      "category": "Under review",
      "authors": "Co-first author",
      "summary": "From reconstructive 3D foundations to future-predictive world–action modeling.",
      "description": "Builds on VGGT-Omega to jointly predict actions and the depth, point maps, and camera parameters of the final frame in an action chunk. Future geometry supervision and action learning transform a reconstruction foundation into a predictive world–action model. I contributed to algorithm design and model training.",
      "url": "https://www.x-era.ai/e05/index.html",
      "tags": [
        "Co-first author"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2610.36011"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2610.36011"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/X-EraAI/e05"
        },
        {
          "label": "Project",
          "url": "https://www.x-era.ai/e05/index.html"
        }
      ],
      "image": "./assets/papers/e05.png",
      "imageAlt": "E0.5 — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2610.36011v2#S3.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 1905,
      "imageHeight": 1210
    },
    {
      "title": "JoyAI-RA 0.1",
      "fullTitle": "JoyAI-RA 0.1: A Foundation Model for Robotic Autonomy",
      "category": "Technical Report",
      "authors": "Core Contributor",
      "summary": "A robotic foundation model trained on web, human manipulation, simulation, and real-robot data for cross-embodiment generalization.",
      "description": "JoyAI-RA 0.1 combines heterogeneous data sources through multi-level pretraining and action-space unification. During my internship at JD Explore Academy, I contributed to model training, large-scale data processing, filtering, and training-set construction. I built video processing pipelines to support joint training on human manipulation videos and robot data, and analyzed how different data sources affect generalization.",
      "url": "https://joyai-ra.github.io/",
      "tags": [
        "Core Contributor",
        "Robotic Foundation Model"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2604.20100"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2604.20100"
        },
        {
          "label": "Project",
          "url": "https://joyai-ra.github.io/"
        }
      ],
      "image": "./assets/papers/joyai-ra.png",
      "imageAlt": "JoyAI-RA 0.1 overview showing four data sources and multi-level pretraining, from the original technical report",
      "imageSource": "https://arxiv.org/html/2604.20100v1#S2.F1",
      "imageCredit": "arXiv · Figure 1",
      "imageWidth": 1155,
      "imageHeight": 768
    },
    {
      "title": "AtomicVLA",
      "fullTitle": "AtomicVLA: Unlocking the Potential of Atomic Skill Learning in Robots",
      "category": "CVPR 2026",
      "authors": "Third author",
      "summary": "Unifying task planning, atomic skill abstraction, and action generation for long-horizon manipulation.",
      "description": "Combines task planning, atomic skill abstraction, and action generation through a Skill-Guided Mixture-of-Experts and dynamic routing. I was responsible for real-world robot task setup, data collection, and evaluation.",
      "url": "https://zhanglk9.github.io/atomicvla-web/",
      "tags": [
        "Third author"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2603.07648"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2603.07648"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/zhanglk9/AtomicVLA"
        },
        {
          "label": "Project",
          "url": "https://zhanglk9.github.io/atomicvla-web/"
        }
      ],
      "image": "./assets/papers/atomicvla.png",
      "imageAlt": "AtomicVLA — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2603.07648v1#S2.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 1544,
      "imageHeight": 735
    },
    {
      "title": "AtomicRL",
      "fullTitle": "AtomicRL: Atomic Reinforcement Learning for Long-Horizon Robotic Manipulation",
      "category": "Under review",
      "authors": "Third author",
      "summary": "Atomic reinforcement learning for credit assignment and exploration in long-horizon robotic tasks.",
      "description": "Addresses credit assignment interference and uneven subtask mastery using SAPO semantic gating, BATE bottleneck-adaptive exploration, and PCC progress–completion evaluation. A Real2Sim2Real pipeline connects simulation reinforcement learning with real-world deployment. I was responsible for real-world data collection and evaluation.",
      "url": "https://arxiv.org/abs/2610.30097",
      "tags": [
        "Third author"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2610.30097"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2610.30097"
        }
      ],
      "image": "./assets/papers/atomicrl.png",
      "imageAlt": "AtomicRL — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2610.30097v1#S2.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 2042,
      "imageHeight": 822
    },
    {
      "title": "RADAR",
      "fullTitle": "RADAR: Benchmarking Vision-Language-Action Generalization via Real-World Dynamics, Spatial-Physical Intelligence, and Autonomous Evaluation",
      "category": "Under review",
      "authors": "Co-first author",
      "summary": "Evaluating VLA generalization through real-world dynamics and spatial–physical intelligence.",
      "description": "Introduces a real-world evaluation framework covering physical perturbations, spatial relationships, and physical reasoning. Combines three-dimensional evaluation metrics with automated, scalable robot assessment. I contributed to benchmark design and experimental evaluation.",
      "url": "https://arxiv.org/abs/2602.10980",
      "tags": [
        "Co-first author"
      ],
      "demo": false,
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2602.10980"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2602.10980"
        }
      ],
      "image": "./assets/papers/radar.png",
      "imageAlt": "RADAR — method overview from the original paper",
      "imageSource": "https://arxiv.org/html/2602.10980v1#S1.F2",
      "imageCredit": "arXiv · Figure 2",
      "imageWidth": 671,
      "imageHeight": 814
    },
    {
      "title": "DisCo",
      "fullTitle": "DisCo: Discovering Common Affordance from Large Models for Actionable Part Perception",
      "category": "WACV 2025",
      "authors": "Third author",
      "summary": "Discovering transferable affordances from large models for actionable part perception.",
      "description": "Investigates generalizable perception of actionable object parts such as handles, buttons, and knobs using knowledge from large models. I was responsible for ControlNet-based data generation, simulation pipeline construction, and validation.",
      "url": "https://openaccess.thecvf.com/content/WACV2025/papers/Wen_DisCo_Discovering_Common_Affordance_from_Large_Models_for_Actionable_Part_WACV_2025_paper.pdf",
      "tags": [
        "Third author"
      ],
      "demo": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/WACV2025/papers/Wen_DisCo_Discovering_Common_Affordance_from_Large_Models_for_Actionable_Part_WACV_2025_paper.pdf"
        }
      ],
      "image": "./assets/papers/disco.png",
      "imageAlt": "DisCo — method overview from the original paper",
      "imageSource": "https://openaccess.thecvf.com/content/WACV2025/papers/Wen_DisCo_Discovering_Common_Affordance_from_Large_Models_for_Actionable_Part_WACV_2025_paper.pdf#page=4",
      "imageCredit": "CVF · Figure 2",
      "imageWidth": 994,
      "imageHeight": 412
    },
    {
      "title": "SC-NAFSSR",
      "fullTitle": "SC-NAFSSR: Perceptual-Oriented Stereo Image Super-Resolution Using Stereo Consistency Guided NAFSSR",
      "category": "CVPRW 2023",
      "authors": "Third author",
      "summary": "Stereo consistency guidance for perceptual stereo image super-resolution.",
      "description": "Investigates stereo consistency-guided image super-resolution to improve texture recovery while preserving geometric consistency between left and right views. I contributed to model training and experimental analysis.",
      "url": "https://openaccess.thecvf.com/content/CVPR2023W/NTIRE/papers/Qiu_SC-NAFSSR_Perceptual-Oriented_Stereo_Image_Super-Resolution_Using_Stereo_Consistency_Guided_NAFSSR_CVPRW_2023_paper.pdf",
      "tags": [
        "Third author"
      ],
      "demo": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/CVPR2023W/NTIRE/papers/Qiu_SC-NAFSSR_Perceptual-Oriented_Stereo_Image_Super-Resolution_Using_Stereo_Consistency_Guided_NAFSSR_CVPRW_2023_paper.pdf"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/FVL2020/SC-NAFSSR"
        }
      ],
      "image": "./assets/papers/scnafssr.png",
      "imageAlt": "SC-NAFSSR — method overview from the original paper",
      "imageSource": "https://openaccess.thecvf.com/content/CVPR2023W/NTIRE/papers/Qiu_SC-NAFSSR_Perceptual-Oriented_Stereo_Image_Super-Resolution_Using_Stereo_Consistency_Guided_NAFSSR_CVPRW_2023_paper.pdf#page=3",
      "imageCredit": "CVF · Figure 2",
      "imageWidth": 896,
      "imageHeight": 480
    }
  ]
};
