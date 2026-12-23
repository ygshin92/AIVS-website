/* AIVS Lab news data. All dates use YYYY.MM.
   Publication dates use the first verifiable official online/publication month when available;
   conference entries use the conference month; project and service entries use their start month. */

globalThis.AIVS_NEWS = [
   /* 2026.12.23 update */ 
  {
    "date": "2026.12",
    "category": "Preprint",
    "title": "HazeCDG released on arXiv",
    "highlight": false,
    "paperTitle": "Reusing Learned Degradation Models via Counter-Degradation Guidance for Diffusion Dehazing",
    "venue": "arXiv:2612.28660 (2026)",
    "body": "AIVS Lab introduces HazeCDG, a training-free diffusion dehazing framework that reuses a learned degradation model to guide image restoration at inference time without retraining the restoration model.",
    "links": [
      {
        "label": "Paper",
        "url": "https://arxiv.org/abs/2612.28660"
      },
      {
        "label": "Code",
        "url": "https://github.com/KU-AIVS/HAZECDG"
      }
    ]
  },
  {
    "date": "2026.12",
    "category": "Preprint",
    "title": "SIFT-VLA released on arXiv",
    "highlight": false,
    "paperTitle": "SIFT-VLA: Attention-Map-Free Relevance-Diversity Pruning for FlashAttention-Compatible Vision-Language-Action Inference",
    "venue": "arXiv:2612.23894 (2026)",
    "body": "AIVS Lab introduces SIFT-VLA, a training-free visual-token pruning framework that selects instruction-relevant and diverse visual tokens without attention-map extraction, enabling efficient VLA inference compatible with FlashAttention.",
    "links": [
      {
        "label": "Paper",
        "url": "https://arxiv.org/abs/2612.23894"
      },
      {
        "label": "Code",
        "url": "https://github.com/KU-AIVS/SIFT-VLA"
      }
    ]
  },

   
      {
  "date": "2026.12",
  "category": "Project",
  "title": "New VTLA research project with ETRI",
  "highlight": false,
  "body": "AIVS Lab has secured a research service contract with the Electronics and Telecommunications Research Institute (ETRI) to support robotic hand tactile data collection, labeling, and quality assurance. This project aims to establish a reliable data foundation for Vision–Tactile–Language–Action (VTLA) technologies and tactile-aware robotic manipulation.",
  "links": [
    {
      "label": "Projects",
      "url": "projects.html"
    }
  ]
},
   
    {
    "date": "2026.12",
    "category": "Award",
    "title": "Outstanding Paper Award at CEIC 2026",
    "highlight": true,
    "paperTitle": "IWC-VLA: Instruction-Weighted Representativeness-Based Visual Token Pruning",
    "venue": "CEIC 2026, Jeju, South Korea",
    "body": "AIVS Lab received an Outstanding Paper Award for its research on efficient visual token pruning for Vision-Language-Action (VLA) models. IWC-VLA adaptively balances instruction relevance and visual representativeness to retain task-critical information. Experiments on LIBERO using OpenVLA demonstrate effective robotic manipulation with substantially reduced visual tokens.",
    "links": [
      {
        "label": "News",
        "url": "https://www.m-i.kr/news/articleView.html?idxno=2034207"
      },
      {
        "label": "University News",
        "url": "https://kusemicon.korea.ac.kr/bbs/news/678/275498/artclView.do"
      }
    ]
  },
  {
    "date": "2026.10",
    "category": "Award",
    "title": "Excellent Poster Award at IEEE GCCE 2026",
    "highlight": true,
    "paperTitle": "Region-Biased Attention for MM-DiT-Based Text-to-Video Object Control",
    "venue": "2026 IEEE 15th Global Conference on Consumer Electronics (GCCE), Kobe, Japan",
    "body": "AIVS Lab received the Excellent Poster Award (Outstanding Prize) for its research on spatial object control in text-to-video diffusion models. The proposed region-biased attention mechanism enables precise object placement in user-specified regions without additional training or architectural modifications.",
    "links": [
      {
        "label": "Paper",
        "url": "https://ieeexplore.ieee.org/abstract/document/11819791"
      },
      {
        "label": "News",
        "url": "https://www.veritas-a.com/news/articleView.html?idxno=640792"
      },
      {
        "label": "University News",
        "url": "https://aisemi.korea.ac.kr/bbs/news/678/275073/artclView.do"
      },
      {
        "label": "Award Winners",
        "url": "https://www.ieee-gcce.org/2026/awards.html"
      }
    ]
  }, 
   
   /* Before */ 
   {
    "date": "2026.09",
    "category": "Publication",
    "title": "New paper published in Machine Vision and Applications",
    "highlight": false,
    "paperTitle": "FSPGD: Rethinking Black-Box Attacks on Semantic Segmentation",
    "venue": "Machine Vision and Applications 37, 151 (2026)",
    "body": "This work introduces Feature Similarity Projected Gradient Descent (FSPGD), a feature-space black-box attack for semantic segmentation that disrupts both clean-adversarial feature alignment and same-class spatial feature consistency. Experiments on PASCAL VOC 2012 and Cityscapes across CNN- and Transformer-based backbones demonstrate strong transferability against unseen target models, while FSPGD-based adversarial training also improves robustness to unseen attacks.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1007/s00138-026-01919-5"
      },
      {
        "label": "Code",
        "url": "https://github.com/KU-AIVS/FSPGD"
      }
    ]
  },
   {
    "date": "2026.09",
    "category": "Appointment",
    "title": "Prof. Yong-Goo Shin appointed Associate Dean for Academic Affairs",
    "highlight": false,
    "body": "Prof. Yong-Goo Shin begins a two-year term as Associate Dean for Academic Affairs of the College of Science and Technology, Korea University Sejong Campus. The term runs from September 2026 through August 2028.",
    "links": []
  },
  {
    "date": "2026.09",
    "category": "Service",
    "title": "Prof. Yong-Goo Shin appointed to the Daejeon City Informatization Committee",
    "highlight": false,
    "body": "Prof. Yong-Goo Shin begins a two-year term as a member of the Daejeon Metropolitan City Informatization Committee, contributing expert advice on the city's informatization projects. The term runs from September 2026 through August 2028.",
    "links": []
  },
  {
    "date": "2026.09",
    "category": "Project",
    "title": "AIVS Lab joins the AI Graduate School of Convergence Security program",
    "highlight": false,
    "body": "AIVS Lab participates in Korea University Sejong Campus's AI-focused Graduate School of Convergence Security under the national Convergence Security Core Talent Development program. Prof. Yong-Goo Shin participates as faculty, with AIVS contributing to graduate-level talent development from September 2026 through December 2031.",
    "links": [
      {
        "label": "Official announcement",
        "url": "https://gpa.korea.ac.kr/bbs/news/241/270924/artclView.do"
      }
    ]
  },
  {
    "date": "2026.06",
    "category": "Publication",
    "title": "New paper published in Scientific Reports",
    "highlight": false,
    "paperTitle": "Feature selection methodology based on explainable AI: application in predicting extubation success in the intensive care unit",
    "venue": "Scientific Reports 16, 26582 (2026)",
    "body": "This study proposes a model-agnostic feature-selection framework that combines SHAP, LIME, and layer-wise relevance propagation into a consensus ranking and refines the ranking with true-positive-specific attributions. The method is evaluated for extubation-success prediction using MIMIC-IV and additional medical prediction datasets.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1038/s41598-026-53622-0"
      }
    ]
  },
  {
    "date": "2026.04",
    "category": "Conference",
    "title": "Two papers presented at JCCI 2026",
    "highlight": false,
    "body": "AIVS presented two studies at JCCI 2026: a Transformer-based method that classifies joint attention in children from time-series head-pose information, and a multisensory Vision-Language-Action framework that integrates visual, language, olfactory, and tactile information for real-world social-robot control.",
    "papers": [
      "Transformer-based Classification of Joint Attention in Children Using Time-Series Head Pose Information",
      "Multisensory Convergence Vision-Language-Action (VLA) Model for Real-World Social Robotic Control"
    ],
    "links": [
      {
        "label": "Joint-attention paper",
        "url": "https://d2j16w31g89z0j.cloudfront.net/site/jcci2026/presentation/REG4-3.pdf"
      },
      {
        "label": "Multisensory VLA paper",
        "url": "https://d2j16w31g89z0j.cloudfront.net/site/jcci2026/presentation/REG5-1.pdf"
      }
    ]
  },
  {
    "date": "2026.04",
    "category": "Project",
    "title": "Physical AI fire-response research project launched",
    "highlight": false,
    "body": "A new IITP-funded project begins on Physical AI for autonomous fire response and active holographic evacuation guidance in unmanned subway stations. The project targets real-time fire and anomaly detection together with evacuation-route generation and visualization, and runs through December 2027.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2026.01",
    "category": "Service",
    "title": "Prof. Yong-Goo Shin begins serving in the KICS Finance Division",
    "highlight": false,
    "body": "Prof. Yong-Goo Shin begins a two-year term as a board member in the Finance Division of the Korean Institute of Communications and Information Sciences (KICS), from January 2026 through December 2027.",
    "links": []
  },
  {
    "date": "2025.11",
    "category": "Publication",
    "title": "New paper published in Advanced Science",
    "highlight": true,
    "paperTitle": "An Ultrathin, Cyano-Functionalized Copolymeric Memristor by iCVD Process for Driving Convolutional Neural Networks of High-Resolution Images",
    "venue": "Advanced Science",
    "body": "This work develops an ultrathin cyano-functionalized copolymeric memristor using a solvent-free initiated chemical vapor deposition process. Its conductance modulation supports multi-level weight mapping for convolutional neural networks and high-resolution image classification.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1002/advs.202511801"
      }
    ]
  },
  {
    "date": "2025.08",
    "category": "Publication",
    "title": "New paper published on rail surface defect detection",
    "highlight": false,
    "paperTitle": "Construction and Optimization of Machine Learning Networks for Rail Surface Defect Detection",
    "venue": "Journal of the Korean Society for Railway, 28(8), 783-801",
    "body": "Using rail-surface images collected with a portable inspection device, this study compares UNet, PSPNet, and DeepLabV3+ semantic-segmentation models under different dataset and batch-size settings. DeepLabV3+ shows strong and stable overall performance for defect detection.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.7782/JKSR.2025.28.8.783"
      }
    ]
  },
  {
    "date": "2025.06",
    "category": "Conference",
    "title": "Four papers presented at the KICS Summer Conference 2025",
    "highlight": false,
    "body": "AIVS presented four studies spanning CNN-based stool-image analysis for gut-health assessment, Transformer-based stereotyped-behavior classification using gaze information, similarity-weighted FSPGD attacks, and stochastic learning for stable training of ReRAM neuromorphic devices.",
    "papers": [
      "CNN-based stool-image analysis for gut-health assessment",
      "Transformer-based stereotyped-behavior classification in children using gaze information",
      "Improving FSPGD attack performance with similarity weighting",
      "A Study on Stochastic Learning Techniques for Stable Training of ReRAM Neuromorphic Devices"
    ],
    "links": [
      {
        "label": "Conference program",
        "url": "https://conf.kics.or.kr/2025s/program"
      },
      {
        "label": "FSPGD paper",
        "url": "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12361408"
      },
      {
        "label": "ReRAM paper",
        "url": "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12361094"
      }
    ]
  },
  {
    "date": "2025.04",
    "category": "Publication",
    "title": "New paper published in ICT Express",
    "highlight": false,
    "paperTitle": "GRB-Sty: Redesign of Generative Residual Block for StyleGAN",
    "venue": "ICT Express 11(2), 223-227",
    "body": "GRB-Sty redesigns the Generative Residual Block for contemporary StyleGAN-based generators. Experiments across multiple benchmark datasets show that the revised block consistently improves StyleGAN-based generative models.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1016/j.icte.2025.02.007"
      }
    ]
  },
  {
    "date": "2025.04",
    "category": "Project",
    "title": "Multisensory social-robot VLA research project launched",
    "highlight": false,
    "body": "AIVS begins an IITP-funded project on a general-purpose artificial-intelligence platform for multisensory integrated control of next-generation social robots. The work develops a Vision-Language-Action model for robust robot decision-making across real-world interactions.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2025.03",
    "category": "Project",
    "title": "On-device personalized generative AI research project launched",
    "highlight": false,
    "body": "A National Research Foundation of Korea project begins on next-generation generative AI for on-device environments. The project studies diffusion models and 3D neural representations for personalized, efficient, and high-fidelity content generation under limited computing resources, and runs through February 2030.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2025.03",
    "category": "Project",
    "title": "AIVS Lab joins the BK21 Smart Energy Program",
    "highlight": false,
    "body": "AIVS Lab begins participating in the BK21 Smart Energy Program, contributing to advanced research and graduate education. The laboratory's participation runs through August 2027.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2025.01",
    "category": "Publication",
    "title": "New paper published in Frontiers in Medicine",
    "highlight": false,
    "paperTitle": "Transformer-based model for predicting length of stay in intensive care unit in sepsis patients",
    "venue": "Frontiers in Medicine, Volume 11",
    "body": "This study develops a Transformer-based model for predicting intensive-care-unit length of stay in patients with sepsis. The model uses global and local token representations designed around clinical severity information.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.3389/fmed.2024.1473533"
      }
    ]
  },
  {
    "date": "2024.11",
    "category": "Publication",
    "title": "New paper published online in IEEE TNNLS",
    "highlight": true,
    "paperTitle": "Rethinking Image Skip Connections in StyleGAN2",
    "venue": "IEEE Transactions on Neural Networks and Learning Systems",
    "body": "This work revisits image skip connections in StyleGAN2 and analyzes how they affect synthesis. It introduces an image squeeze connection designed to improve image synthesis while reducing model parameters.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TNNLS.2024.3495633"
      }
    ]
  },
  {
    "date": "2024.10",
    "category": "Publication",
    "title": "New paper published in Pattern Recognition Letters",
    "highlight": false,
    "paperTitle": "A unified framework to stereotyped behavior detection for screening Autism Spectrum Disorder",
    "venue": "Pattern Recognition Letters 186, 156-163",
    "body": "This paper proposes a two-stage pipeline for autism-screening support that first localizes repetitive actions in video and then classifies stereotyped behavior types. The framework is evaluated on SSBD and ESBD datasets.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1016/j.patrec.2024.10.001"
      }
    ]
  },
  {
    "date": "2024.04",
    "category": "Project",
    "title": "Smart-city multimodal healthcare AI research project launched",
    "highlight": false,
    "body": "AIVS begins an IITP-funded project on ultra-large AI for smart-city healthcare using multimodal biometric data. The project focuses on personalized health-state prediction and GPT-based interpretable explanations for health-risk assessment and decision support, and runs through December 2031.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2024.02",
    "category": "Publication",
    "title": "New paper published online in IEEE TNNLS",
    "highlight": true,
    "paperTitle": "A Novel Generator with Auxiliary Branch for Improving GAN Performance",
    "venue": "IEEE Transactions on Neural Networks and Learning Systems",
    "body": "This paper introduces a generator architecture with main and auxiliary branches and a gated feature-fusion mechanism. The auxiliary branch helps propagate coarse information to improve generative-adversarial-network performance.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TNNLS.2024.3361087"
      }
    ]
  },
  {
    "date": "2024.02",
    "category": "Publication",
    "title": "New paper published online in Artificial Intelligence in Medicine",
    "highlight": false,
    "paperTitle": "Prognostic prediction of sepsis patient using transformer with skip connected token for tabular data",
    "venue": "Artificial Intelligence in Medicine 149, 102804",
    "body": "This study proposes a Transformer model with a skip-connected token that combines local feature-wise information and global representation for prognosis prediction from tabular clinical data in patients with sepsis.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1016/j.artmed.2024.102804"
      }
    ]
  },
  {
    "date": "2023.07",
    "category": "Conference",
    "title": "Paper presented at ICUFN 2023",
    "highlight": false,
    "paperTitle": "Structured medical dataset analysis tool based on ChatGPT",
    "venue": "14th International Conference on Ubiquitous and Future Networks (ICUFN 2023)",
    "body": "The paper presents a ChatGPT-based tool for analyzing structured medical datasets and supporting AI-model selection and interpretation workflows, including the use of explainability tools such as SHAP.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ICUFN57995.2023.10200095"
      }
    ]
  },
  {
    "date": "2023.04",
    "category": "Publication",
    "title": "New paper published in Applied Intelligence",
    "highlight": false,
    "paperTitle": "Image generation with self pixel-wise normalization",
    "venue": "Applied Intelligence 53(8), 9409-9423",
    "body": "This work proposes self pixel-wise normalization for image generation. The normalization module derives pixel-adaptive affine parameters from the model's own latent representation rather than relying on external spatial guidance.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1007/s10489-022-04007-z"
      }
    ]
  },
  {
    "date": "2023.03",
    "category": "Project",
    "title": "Developmental-disorder early-screening AI project launched",
    "highlight": false,
    "body": "AIVS begins an ETRI-funded project on behavioral-response-based psycho-cognitive AI for early screening of developmental disorders in infants and children. The work focuses on objective, data-driven assessment of autism-spectrum-disorder-related behaviors and runs through December 2025.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2023.03",
    "category": "Project",
    "title": "Rail surface defect detection research project launched",
    "highlight": false,
    "body": "AIVS begins a Korea Railroad Research Institute project on improving neural networks for automatic rail surface defect detection. The work studies semantic-segmentation methods for accurate and robust inspection under real railway conditions and runs through December 2025.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2023.01",
    "category": "Conference",
    "title": "Paper presented at IEEE ICCE 2023",
    "highlight": false,
    "paperTitle": "A BERT-based artificial intelligence to analyze free-text clinical notes for binary classification in papillary thyroid carcinoma recurrence",
    "venue": "IEEE International Conference on Consumer Electronics (ICCE 2023)",
    "body": "This work applies BERT-based natural-language processing to free-text clinical notes for binary classification of papillary thyroid carcinoma recurrence.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ICCE56470.2023.10043578"
      }
    ]
  },
  {
    "date": "2023.01",
    "category": "Publication",
    "title": "New paper published in Applied Intelligence",
    "highlight": false,
    "paperTitle": "Effective shortcut technique for generative adversarial networks",
    "venue": "Applied Intelligence 53(2), 2055-2067",
    "body": "This study introduces a gated shortcut for generative adversarial networks. The shortcut is designed to retain relevant information while suppressing less useful features as information passes through the generator.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1007/s10489-022-03666-2"
      }
    ]
  },
  {
    "date": "2022.10",
    "category": "Conference",
    "title": "Paper presented at ICTC 2022",
    "highlight": false,
    "paperTitle": "Improved Generative Convolution Method for Image Generation",
    "venue": "13th International Conference on Information and Communication Technology Convergence (ICTC 2022)",
    "body": "This paper extends generative convolution by making pixel-wise convolution kernels depend jointly on the latent vector and feature information for image generation.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ICTC55196.2022.9952596"
      }
    ]
  },
  {
    "date": "2022.08",
    "category": "Publication",
    "title": "New paper published in Neural Networks",
    "highlight": true,
    "paperTitle": "Generative convolution layer for image generation",
    "venue": "Neural Networks 152, 370-379",
    "body": "This work proposes a generative convolution layer that selects and combines convolution kernels according to a latent vector, allowing the generator to construct latent-specific kernels for image synthesis.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1016/j.neunet.2022.05.006"
      }
    ]
  },
  {
    "date": "2022.05",
    "category": "Publication",
    "title": "New paper published online in IEEE TNNLS",
    "highlight": true,
    "paperTitle": "Conditional Convolution Projecting Latent Vectors on Condition-Specific Space",
    "venue": "IEEE Transactions on Neural Networks and Learning Systems",
    "body": "The paper proposes conditional convolution for generative models. Instead of applying conditional normalization after convolution, the method conditions convolutional kernels through filter-wise scaling and channel-wise shifting in a condition-specific space.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TNNLS.2022.3172512"
      }
    ]
  },
  {
    "date": "2022.05",
    "category": "Publication",
    "title": "New paper published in Applied Intelligence",
    "highlight": false,
    "paperTitle": "Generative residual block for image generation",
    "venue": "Applied Intelligence 52(7), 7808-7817",
    "body": "This work introduces a Generative Residual Block with an additional residual path designed to emphasize informative features and suppress less useful ones in image generators.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1007/s10489-021-02858-6"
      }
    ]
  },
  {
    "date": "2022.05",
    "category": "Publication",
    "title": "New paper published in Neural Computing and Applications",
    "highlight": false,
    "paperTitle": "PConv: simple yet effective convolutional layer for generative adversarial network",
    "venue": "Neural Computing and Applications 34(9), 7113-7124",
    "body": "PConv augments conventional convolution with perturbation-based regularization to improve GAN training and reduce discriminator memorization while remaining easy to integrate into existing generators.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1007/s00521-021-06846-2"
      }
    ]
  },
  {
    "date": "2022.04",
    "category": "Publication",
    "title": "Paper published in IEEE TNNLS on improving GAN performance",
    "highlight": true,
    "paperTitle": "Simple Yet Effective Way for Improving the Performance of GAN",
    "venue": "IEEE Transactions on Neural Networks and Learning Systems 33(4), 1811-1818",
    "body": "This paper introduces a cascading rejection module that extracts diverse, non-overlapping discriminator features and uses them to improve generative-adversarial-network training with limited additional overhead.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TNNLS.2020.3045000"
      }
    ]
  },
  {
    "date": "2022.03",
    "category": "Project",
    "title": "Core GAN technology research project launched",
    "highlight": false,
    "body": "A National Research Foundation of Korea project begins on core generative-adversarial-network technologies for high-quality video generation. The project studies generator components and training methods for improved visual fidelity and runs through February 2025.",
    "links": [
      {
        "label": "Projects",
        "url": "projects.html"
      }
    ]
  },
  {
    "date": "2021.01",
    "category": "Publication",
    "title": "PEPSI++ published in IEEE TNNLS",
    "highlight": true,
    "paperTitle": "PEPSI++: Fast and Lightweight Network for Image Inpainting",
    "venue": "IEEE Transactions on Neural Networks and Learning Systems 32(1), 252-265",
    "body": "PEPSI++ uses a shared encoder with parallel coarse and inpainting paths to improve efficiency for image completion. The work also introduces a lighter Diet-PEPSI configuration to reduce model size while retaining inpainting quality.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TNNLS.2020.2978501"
      }
    ]
  },
  {
    "date": "2020.11",
    "category": "Publication",
    "title": "New paper published in IEEE Access on X-ray image enhancement",
    "highlight": false,
    "paperTitle": "Detail Restoration and Tone Mapping Networks for X-ray Security Inspection",
    "venue": "IEEE Access 8, 197473-197483",
    "body": "This work combines a detail-restoration network with a tone-mapping network for X-ray security imagery, aiming to recover local details while mapping high-dynamic-range content without introducing strong halo artifacts.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ACCESS.2020.3035086"
      }
    ]
  },
  {
    "date": "2020.11",
    "category": "Publication",
    "title": "New paper published in IEEE Signal Processing Letters on depth super-resolution",
    "highlight": false,
    "paperTitle": "Simple Yet Effective Way for Improving the Performance of Depth Map Super-Resolution",
    "venue": "IEEE Signal Processing Letters 27, 2099-2103",
    "body": "The paper introduces self-selective concatenation, which learns when to use color-image features for depth-map super-resolution so that edges can be sharpened while texture-copying in flat regions is reduced.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/LSP.2020.3039429"
      }
    ]
  },
  {
    "date": "2020.11",
    "category": "Conference",
    "title": "Paper presented at IEEE TENCON 2020",
    "highlight": false,
    "paperTitle": "Self-Attentive Normalization for Automated Gleason Grading System",
    "venue": "IEEE Region 10 Conference (TENCON 2020)",
    "body": "This paper studies self-attentive normalization for automated Gleason grading, using learned element-wise affine transformations to emphasize informative regions in prostate histopathology images.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TENCON50793.2020.9293775"
      }
    ]
  },
  {
    "date": "2020.06",
    "category": "Publication",
    "title": "New paper published in IEEE Access on 3D hand pose estimation",
    "highlight": false,
    "paperTitle": "Fast and Accurate 3D Hand Pose Estimation via Recurrent Neural Network for Capturing Hand Articulations",
    "venue": "IEEE Access 8, 114010-114019",
    "body": "This work presents a recurrent neural-network architecture that explicitly models hand articulation with separate palm and finger branches for fast and accurate 3D hand-pose estimation.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ACCESS.2020.3001637"
      }
    ]
  },
  {
    "date": "2020.03",
    "category": "Publication",
    "title": "New paper published in IEEE Signal Processing Letters on lossy compression",
    "highlight": false,
    "paperTitle": "Simple Yet Effective Way for Improving the Performance of Lossy Image Compression",
    "venue": "IEEE Signal Processing Letters 27, 530-534",
    "body": "This paper introduces an auxiliary shortcut that bypasses quantization during training to improve gradient flow in learned lossy image compression, together with a residual refinement unit after the quantizer.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/LSP.2020.2982561"
      }
    ]
  },
  {
    "date": "2019.11",
    "category": "Publication",
    "title": "New paper published online in IEEE Transactions on Image Processing",
    "highlight": true,
    "paperTitle": "Unsupervised Deep Contrast Enhancement with Power Constraint for OLED Displays",
    "venue": "IEEE Transactions on Image Processing 29, 2834-2844",
    "body": "This work develops an unsupervised deep contrast-enhancement framework for OLED displays that jointly considers visual enhancement and display power consumption, targeting improved image quality under a power constraint.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TIP.2019.2953352"
      }
    ]
  },
  {
    "date": "2019.11",
    "category": "Publication",
    "title": "New paper published in IEEE Access on contrast enhancement",
    "highlight": false,
    "paperTitle": "Contrast Enhancement Using Sensitivity Model-Based Sigmoid Function",
    "venue": "IEEE Access 7, 161573-161583",
    "body": "This paper derives a sigmoid contrast-enhancement function from a model of human brightness sensitivity and optimizes its parameters to improve contrast while preserving mean brightness and image details.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ACCESS.2019.2951583"
      }
    ]
  },
  {
    "date": "2019.09",
    "category": "Conference",
    "title": "Paper presented at IEEE ICCE-Berlin 2019",
    "highlight": false,
    "paperTitle": "Deep Fashion Recommendation System with Style Feature Decomposition",
    "venue": "IEEE International Conference on Consumer Electronics - Berlin (ICCE-Berlin 2019)",
    "body": "This paper proposes a style feature extraction layer that decomposes clothing representations into style and category information to improve visual compatibility for fashion recommendation.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ICCE-Berlin47944.2019.8966228"
      }
    ]
  },
  {
    "date": "2019.06",
    "category": "Publication",
    "title": "New paper published in Electronics Letters",
    "highlight": false,
    "paperTitle": "Context-aware encoding for clothing parsing",
    "venue": "Electronics Letters 55(12), 692-693",
    "body": "This work introduces a context-aware outfit encoder as a side branch for clothing parsing, allowing a segmentation network to exploit stylish-match information among clothing items.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1049/el.2019.1213"
      }
    ]
  },
  {
    "date": "2019.06",
    "category": "Conference",
    "title": "PEPSI presented at CVPR 2019",
    "highlight": true,
    "paperTitle": "PEPSI: Fast Image Inpainting with Parallel Decoding Network",
    "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2019)",
    "body": "PEPSI introduces a shared encoder with parallel coarse and inpainting decoders to reduce redundant computation in image inpainting while maintaining competitive reconstruction quality.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/CVPR.2019.01162"
      },
      {
        "label": "CVF Open Access",
        "url": "https://openaccess.thecvf.com/content_CVPR_2019/html/Sagong_PEPSI_Fast_Image_Inpainting_With_Parallel_Decoding_Network_CVPR_2019_paper.html"
      }
    ]
  },
  {
    "date": "2018.12",
    "category": "Conference",
    "title": "Paper presented at DICTA 2018",
    "highlight": false,
    "paperTitle": "Adversarial Context Aggregation Network for Low-Light Image Enhancement",
    "venue": "Digital Image Computing: Techniques and Applications (DICTA 2018)",
    "body": "This paper proposes an adversarial context-aggregation network for low-light enhancement that combines contextual information from intermediate features and multiple gamma-corrected inputs to restore visibility in dark images.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/DICTA.2018.8615848"
      }
    ]
  },
  {
    "date": "2017.01",
    "category": "Conference",
    "title": "Paper presented at IEEE ICCE 2017",
    "highlight": false,
    "paperTitle": "A Novel Burn-in Potential Region Detection Method Using Image Processing Technique",
    "venue": "IEEE International Conference on Consumer Electronics (ICCE 2017)",
    "body": "This work detects OLED burn-in potential regions by estimating the remaining lifetime of pixels and applying level-set-based image segmentation to regions containing vulnerable pixels.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ICCE.2017.7889289"
      }
    ]
  },
  {
    "date": "2016.08",
    "category": "Publication",
    "title": "New paper published in Optical Engineering",
    "highlight": false,
    "paperTitle": "Remote Eye-Gaze Tracking Method Robust to the Device Rotation",
    "venue": "Optical Engineering 55(8), 083108",
    "body": "This paper presents a remote eye-gaze tracking method that compensates for errors caused by device rotation. It models the rotation-induced gaze error and estimates a rotation-invariant point of gaze.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1117/1.OE.55.8.083108"
      }
    ]
  },
  {
    "date": "2015.06",
    "category": "Conference",
    "title": "Paper presented at ISCE 2015",
    "highlight": false,
    "paperTitle": "A Novel Iris Center Localization Based on Circle Fitting Using Radially Sampled Features",
    "venue": "International Symposium on Consumer Electronics (ISCE 2015)",
    "body": "This paper proposes iterative circle fitting for iris-center localization using feature points sampled from radial sectors. The method is evaluated on the public GI4E eye-gaze dataset.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/ISCE.2015.7177823"
      }
    ]
  },
  {
    "date": "2015.05",
    "category": "Publication",
    "title": "New paper published in IEEE Transactions on Consumer Electronics",
    "highlight": false,
    "paperTitle": "A Novel Single IR Light Based Gaze Estimation Method Using Virtual Glints",
    "venue": "IEEE Transactions on Consumer Electronics 61(2), 254-260",
    "body": "This work proposes a remote eye-gaze tracking method that uses virtual glints to support accurate, head-pose-robust gaze estimation with only one infrared light source.",
    "links": [
      {
        "label": "Paper",
        "url": "https://doi.org/10.1109/TCE.2015.7150601"
      }
    ]
  },
  {
    "date": "2015.01",
    "category": "Conference",
    "title": "Two papers presented at IEEE ICCE 2015",
    "highlight": false,
    "body": "Two papers were presented at IEEE ICCE 2015: one on two-dimensional mapping-based remote eye-gaze tracking using two infrared light sources, and another on camera-based color calibration for multiple flat-panel display systems.",
    "papers": [
      "A Novel 2-D Mapping-Based Remote Eye Gaze Tracking Method Using Two IR Light Sources",
      "Camera-Based Color Calibration Method for Multiple Flat-Panel Display System"
    ],
    "links": [
      {
        "label": "Eye-gaze paper",
        "url": "https://doi.org/10.1109/ICCE.2015.7066375"
      },
      {
        "label": "Color-calibration paper",
        "url": "https://doi.org/10.1109/ICCE.2015.7066332"
      }
    ]
  }
];
