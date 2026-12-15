// M. Affan Abbas — portfolio content
// Dates are left as null where the CV/LinkedIn profile did not state a project year.
// Place the accompanying SVGs in assets/portfolio/ before opening the website.

const projects = [
  {
    "id": "mimic-bp-physfusion",
    "title": "Cuffless Blood Pressure Estimation with ECG/PPG",
    "year": 2026,
    "kind": "Research · Under review",
    "featured": true,
    "teaser": "Subject-independent blood-pressure estimation from multimodal physiological signals.",
    "summary": "A PyTorch research pipeline for calibration-free systolic and diastolic blood-pressure estimation from ECG and PPG waveforms using MIMIC-BP. The study compares ResNet1D and the PFF ResNet/PhysFusion approach, including PPG derivative channels and physiological descriptors. It uses subject-disjoint evaluation, multi-seed experiments and computational profiling. The associated manuscript was submitted to Heliyon and is under review (November 2026). The CV reports a five-seed MAE of 10.77 ± 0.08 mmHg.",
    "keywords": [
      "Biomedical Signals",
      "ECG/PPG",
      "MIMIC-BP",
      "ResNet1D",
      "Multimodal Fusion",
      "Multi-Seed Evaluation"
    ],
    "categories": [
      "Models",
      "Data",
      "Analysis"
    ],
    "image": "assets/portfolio/biomedical-signals.svg",
    "caption": "Conceptual overview of ECG/PPG inputs, physiological feature fusion and blood-pressure estimation.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/pff-resnet-cuffless-bp"
  },
  {
    "id": "advskip-gnn",
    "title": "Trainable Residual Pathways for Graph Node Classification",
    "year": 2026,
    "kind": "Research · Under review",
    "featured": true,
    "teaser": "A controlled comparison of trainable residual pathways and feature-level adversarial training.",
    "summary": "An experimental study built around a common GCNII backbone. It evaluates an unconstrained trainable residual pathway (UTRP) and feature-level FGSM adversarial training across Cora, CiteSeer, PubMed, Chameleon, Wisconsin, Texas and Cornell. The protocol covers four model configurations, 10 predefined splits per dataset, three seeds and 840 runs. GCNII + UTRP reached 78.83 ± 0.31% macro-average clean accuracy, a 4.17-point gain over GCNII, with a 32.5% lower aggregate runtime. The combined AdvSkip-GNN (UTRP + FGSM) configuration is reported separately at 74.42 ± 0.45%; it should not be confused with the 78.83% result. The manuscript is under review at Concurrency and Computation: Practice and Experience (November 2026).",
    "keywords": [
      "Graph Neural Networks",
      "GCNII",
      "Residual Pathways",
      "FGSM",
      "Node Classification",
      "Reproducibility"
    ],
    "categories": [
      "Models",
      "Analysis",
      "Data"
    ],
    "image": "assets/portfolio/graph-learning.svg",
    "caption": "Conceptual diagram of GCNII variants with trainable residual pathways and feature-level adversarial training.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/AdvSkip-GNN"
  },
  {
    "id": "grnformer-benchmark",
    "title": "Benchmarking Gene Regulatory Network Inference Methods",
    "year": 2026,
    "kind": "Research benchmark",
    "featured": true,
    "teaser": "A shared evaluation of GRNFormer, AutoGERN, UGRN and GENIE3 across BEELINE test splits.",
    "summary": "A reproducible benchmark comparing GRNFormer with AutoGERN, UGRN and GENIE3 on 19 BEELINE test splits. Each method is converted to a common transcription-factor/target score matrix and evaluated with a shared scoring procedure rather than relying on method-specific metrics. The repository reports a mean sampled AUROC of 0.884 for GRNFormer, compared with 0.767 for UGRN and 0.639 for GENIE3. The README also documents memorization controls, paired statistical tests and implementation fixes needed to run comparison methods fairly.",
    "keywords": [
      "Gene Regulatory Networks",
      "Computational Biology",
      "GRNFormer",
      "BEELINE",
      "Benchmarking",
      "Statistical Evaluation"
    ],
    "categories": [
      "Analysis",
      "Models",
      "Data"
    ],
    "image": "assets/portfolio/gene-network.svg",
    "caption": "Illustrative gene-regulatory network and shared benchmark comparison.",
    "action": "View GitHub benchmark",
    "url": "https://github.com/Affanabbbas/grnformer-benchmark"
  },
  {
    "id": "explanation-faithfulness",
    "title": "Explanation Faithfulness for ECG/PPG Models",
    "year": 2026,
    "kind": "Independent research · In progress",
    "featured": false,
    "teaser": "Testing whether model explanations remain faithful when signal evidence is changed.",
    "summary": "An in-progress independent study of explanation faithfulness in ECG/PPG blood-pressure models. It examines attribution-based and LLM-generated explanations under sensor-noise and representation-ablation interventions. The planned evaluation uses Integrated Gradients, a frozen evaluation protocol, subject-level aggregation and an untouched held-out test split. This work is ongoing; no completed result is claimed here.",
    "keywords": [
      "Explainable AI",
      "Integrated Gradients",
      "Explanation Faithfulness",
      "ECG/PPG",
      "Intervention Testing",
      "LLM Explanations"
    ],
    "categories": [
      "Analysis",
      "Models"
    ],
    "image": "assets/portfolio/explainability.svg",
    "caption": "Conceptual view of model predictions, feature attributions and intervention-based explanation checks.",
    "action": "View GitHub profile",
    "url": "https://github.com/Affanabbbas"
  },
  {
    "id": "cyber-threat-detection",
    "title": "Explainable Cyber-Threat Detection on UNSW-NB15",
    "year": null,
    "kind": "Applied ML project",
    "featured": false,
    "teaser": "A defensive network-intrusion detection pipeline with permutation-importance explanations.",
    "summary": "A defensive machine-learning pipeline using an MLP classifier on the official UNSW-NB15 train/test partition, with permutation-importance analysis. The repository reports an F1-score of 0.8854 and ROC-AUC of 0.9755 for a single run with seed 42. Its README explicitly documents limitations: one seed, one model, no baseline comparison yet, and potential dataset-specific influence in the leading TTL-related features. These results are therefore presented as an initial benchmark, not as a fully validated general-purpose detector.",
    "keywords": [
      "Cybersecurity",
      "UNSW-NB15",
      "Intrusion Detection",
      "Explainable ML",
      "Permutation Importance",
      "Anomaly Analysis"
    ],
    "categories": [
      "Models",
      "Analysis",
      "Data"
    ],
    "image": "assets/portfolio/cybersecurity.svg",
    "caption": "Illustrative defensive ML pipeline from network-flow data to classification and feature-importance analysis.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/explainable-cyber-threat-detection"
  },
  {
    "id": "advanced-rag-system",
    "title": "Advanced RAG System for Book Retrieval and Question Answering",
    "year": null,
    "kind": "Applied AI system",
    "featured": false,
    "teaser": "A modular book-focused question-answering system using semantic retrieval and grounded LLM responses.",
    "summary": "A modular Retrieval-Augmented Generation system with document ingestion, text chunking, SentenceTransformer embeddings, FAISS vector search and retrieval. The public repository includes optional reranking, a FastAPI backend and a Streamlit interface. Your CV and LinkedIn describe the related book-information retrieval work as supporting more than 3,000 books/documents and context-grounded question answering. I have consolidated those descriptions into one portfolio item rather than showing what appears to be the same RAG project twice.",
    "keywords": [
      "Retrieval-Augmented Generation",
      "FAISS",
      "SentenceTransformers",
      "LangChain",
      "FastAPI",
      "Streamlit"
    ],
    "categories": [
      "Tools",
      "Models",
      "Data"
    ],
    "image": "assets/portfolio/rag-pipeline.svg",
    "caption": "System overview of document ingestion, embeddings, vector retrieval, reranking and answer generation.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/advanced-rag-system"
  },
  {
    "id": "ml-deployment-pipeline",
    "title": "Machine Learning Deployment Pipeline",
    "year": null,
    "kind": "ML engineering project",
    "featured": false,
    "teaser": "A model-training and serving workflow with experiment tracking and containerization.",
    "summary": "A modular machine-learning deployment project covering model training, preprocessing, evaluation and inference serving. The repository documents MLflow experiment tracking, a FastAPI REST API, Pydantic input validation, versioned prediction and health-check endpoints, request logging, Docker packaging and Nginx reverse-proxy support. It is structured as an AWS EC2-ready deployment example.",
    "keywords": [
      "MLflow",
      "FastAPI",
      "Pydantic",
      "Docker",
      "Nginx",
      "Model Serving"
    ],
    "categories": [
      "Tools",
      "Models"
    ],
    "image": "assets/portfolio/deployment.svg",
    "caption": "Illustrative model lifecycle from training and tracking to API serving and deployment.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/ml-deployment-pipeline"
  },
  {
    "id": "llm-finetuning-lora",
    "title": "Domain-Specific LLM Fine-Tuning with LoRA",
    "year": null,
    "kind": "Generative AI project",
    "featured": false,
    "teaser": "A modular parameter-efficient fine-tuning workflow using Hugging Face and PEFT.",
    "summary": "A modular LoRA fine-tuning project using Hugging Face Transformers and PEFT. The repository separates model, data loading, configuration, training and inference code. The related LinkedIn project description discusses adapting a pretrained language model to domain-specific question-answering and instruction-following tasks using curated instruction-response data and parameter-efficient updates.",
    "keywords": [
      "Large Language Models",
      "LoRA",
      "PEFT",
      "Hugging Face",
      "Fine-Tuning",
      "Inference"
    ],
    "categories": [
      "Models",
      "Tools"
    ],
    "image": "assets/portfolio/lora-finetuning.svg",
    "caption": "Conceptual LoRA setup with a frozen base model and trainable low-rank adapter layers.",
    "action": "View GitHub repository",
    "url": "https://github.com/Affanabbbas/llm-finetuning-lora"
  },
  {
    "id": "vision-language-ai",
    "title": "Vision-Language AI Pipeline",
    "year": null,
    "kind": "Computer vision project",
    "featured": false,
    "teaser": "An image-text pipeline combining vision-language models with LLM and OpenCV components.",
    "summary": "A vision-language project listed in the CV, combining CLIP/BLIP image-text components with LLM and OpenCV elements. It is included based on the CV description. I could not verify a public repository with the exact project name, so the link opens your GitHub profile rather than pointing visitors to a potentially incorrect repository.",
    "keywords": [
      "Computer Vision",
      "CLIP",
      "BLIP",
      "Vision-Language Models",
      "OpenCV",
      "LLMs"
    ],
    "categories": [
      "Models",
      "Tools"
    ],
    "image": "assets/portfolio/vision-language.svg",
    "caption": "Conceptual image-text pipeline linking visual encoders and language-model reasoning.",
    "action": "View GitHub profile",
    "url": "https://github.com/Affanabbbas"
  },
  {
    "id": "person-reid-reranking",
    "title": "Person Re-Identification with Cross-Neighborhood Re-Ranking",
    "year": 2018,
    "kind": "Computer vision research",
    "featured": false,
    "teaser": "Person retrieval using synchronized features and expanded cross-neighborhood re-ranking.",
    "summary": "Research on person re-identification framed as an image-retrieval problem. The work applies expanded cross-neighborhood re-ranking to refine similarity-based retrieval. It is connected to the published 2018 IEEE PIC conference paper, Synchronized ReID with Expanded Cross Neighborhood Re-ranking.",
    "keywords": [
      "Person Re-Identification",
      "Computer Vision",
      "Feature Representation",
      "Image Retrieval",
      "Re-Ranking"
    ],
    "categories": [
      "Models",
      "Analysis"
    ],
    "image": "assets/portfolio/reidentification.svg",
    "caption": "Conceptual person re-identification and cross-neighborhood retrieval workflow.",
    "action": "Read IEEE conference paper",
    "url": "https://doi.org/10.1109/PIC.2018.8706289"
  },
  {
    "id": "real-time-face-recognition",
    "title": "Real-Time Facial Recognition System",
    "year": null,
    "kind": "Computer vision project",
    "featured": false,
    "teaser": "A live-camera recognition pipeline using face detection, embeddings and similarity matching.",
    "summary": "A LinkedIn-described computer-vision implementation using DLIB for face detection and alignment, facial embeddings for identity representation, and distance-based similarity matching. The project description also covers integration with a live camera feed and evaluation under changes in lighting and pose. Two similar LinkedIn entries are consolidated here to avoid duplicate cards.",
    "keywords": [
      "Face Detection",
      "DLIB",
      "OpenCV",
      "Face Embeddings",
      "Similarity Matching",
      "Real-Time Vision"
    ],
    "categories": [
      "Models",
      "Tools"
    ],
    "image": "assets/portfolio/face-recognition.svg",
    "caption": "Conceptual face-detection, embedding and identity-matching workflow.",
    "action": "View LinkedIn project details",
    "url": "https://www.linkedin.com/in/affan-abbas-dev888/"
  },
  {
    "id": "traffic-flow-yolo",
    "title": "Traffic Flow Monitoring with YOLO",
    "year": null,
    "kind": "Computer vision project",
    "featured": false,
    "teaser": "Vehicle detection, tracking and counting in video streams.",
    "summary": "A LinkedIn-described traffic-monitoring pipeline using YOLO-based vehicle detection, tracking and counting in video streams. The project is presented as an applied computer-vision approach for monitoring vehicle movement and traffic flow.",
    "keywords": [
      "YOLO",
      "Object Detection",
      "Multi-Object Tracking",
      "Vehicle Counting",
      "Video Analytics"
    ],
    "categories": [
      "Models",
      "Analysis"
    ],
    "image": "assets/portfolio/traffic-monitoring.svg",
    "caption": "Conceptual vehicle-detection, tracking and traffic-counting workflow.",
    "action": "View LinkedIn project details",
    "url": "https://www.linkedin.com/in/affan-abbas-dev888/"
  }
];

const researchRecords = [
  {
    "year": 2026,
    "type": "Research",
    "venue": "Heliyon · Manuscript under review, submitted November 2026",
    "label": "ECG/PPG cuffless blood-pressure estimation",
    "title": "Subject-Independent Cuffless Blood Pressure Estimation from ECG and PPG: A Multi-Seed Evaluation of Derivative Channels and Physiological Feature Fusion",
    "figure": {
      "image": "assets/portfolio/biomedical-signals.svg",
      "caption": "Conceptual overview of ECG/PPG signal inputs, derivative channels and physiological feature fusion."
    },
    "keywords": [
      "Biomedical Signal Processing",
      "ECG",
      "PPG",
      "MIMIC-BP",
      "Subject-Independent Evaluation",
      "Multi-Seed Experiments"
    ],
    "takeaways": [
      "Uses ECG and PPG waveforms to estimate systolic and diastolic blood pressure without cuff calibration.",
      "Compares PPG derivative channels and physiological-feature fusion under subject-wise, leakage-aware evaluation.",
      "The CV reports a five-seed MAE of 10.77 ± 0.08 mmHg; the manuscript is under review, not published."
    ],
    "action": "View accompanying research code",
    "url": "https://github.com/Affanabbbas/pff-resnet-cuffless-bp"
  },
  {
    "year": 2026,
    "type": "Research",
    "venue": "Concurrency and Computation: Practice and Experience · Manuscript under review, submitted November 2026",
    "label": "Trainable residual pathways for GCNII",
    "title": "Evaluating Trainable Residual Pathways and Feature-Level Adversarial Training for Graph Node Classification: Accuracy and Computational Trade-offs",
    "figure": {
      "image": "assets/portfolio/graph-learning.svg",
      "caption": "Conceptual comparison of GCNII, trainable residual pathway and feature-level FGSM variants."
    },
    "keywords": [
      "Graph Neural Networks",
      "GCNII",
      "UTRP",
      "FGSM",
      "Node Classification",
      "Computational Profiling"
    ],
    "takeaways": [
      "Evaluates four GCNII configurations across seven graph datasets, 10 predefined splits per dataset and three seeds (840 runs).",
      "GCNII + UTRP reached 78.83 ± 0.31% macro-average clean accuracy, a 4.17-point improvement over GCNII, with 32.5% lower aggregate runtime.",
      "The combined AdvSkip-GNN (UTRP + FGSM) configuration is a separate variant and reached 74.42 ± 0.45%; the manuscript remains under review."
    ],
    "action": "View accompanying research code",
    "url": "https://github.com/Affanabbbas/AdvSkip-GNN"
  },
  {
    "year": 2026,
    "type": "Research",
    "venue": "Independent research · In progress",
    "label": "Faithfulness of ECG/PPG explanations",
    "title": "Explanation Faithfulness for ECG/PPG Blood-Pressure Models",
    "figure": {
      "image": "assets/portfolio/explainability.svg",
      "caption": "Conceptual intervention-based evaluation of feature attributions and generated explanations."
    },
    "keywords": [
      "Explainable AI",
      "Integrated Gradients",
      "Explanation Faithfulness",
      "Sensor Noise",
      "Representation Ablation",
      "Held-Out Evaluation"
    ],
    "takeaways": [
      "Tests whether attribution-based and LLM-generated explanations remain faithful to model evidence.",
      "Uses sensor-noise and representation-ablation interventions, a frozen protocol and subject-level aggregation.",
      "The study is in progress; no final findings or performance claims are reported."
    ],
    "action": "View GitHub profile",
    "url": "https://github.com/Affanabbbas"
  },
  {
    "year": 2024,
    "type": "Publication",
    "venue": "Engineering, Technology & Applied Science Research, 14(2), 13238–13242",
    "label": "Residual attention augmentation GNN",
    "title": "Residual Attention Augmentation Graph Neural Network for Improved Node Classification",
    "figure": {
      "image": "assets/portfolio/graph-learning.svg",
      "caption": "Conceptual graph-neural-network architecture with attention and residual feature pathways."
    },
    "keywords": [
      "Graph Neural Networks",
      "Node Classification",
      "Attention",
      "Residual Connections",
      "MixUp"
    ],
    "takeaways": [
      "Introduces an attention-augmented GNN with residual connections for node representation learning.",
      "Uses MixUp augmentation and evaluates on citation and social-network benchmarks.",
      "Published in April 2024; DOI: 10.48084/etasr.6844."
    ],
    "action": "Read published paper",
    "url": "https://doi.org/10.48084/etasr.6844"
  },
  {
    "year": 2023,
    "type": "Publication",
    "venue": "2023 IEEE 3rd International Conference on Software Engineering and Artificial Intelligence (SEAI), pp. 86–90",
    "label": "Attention-based graph neural networks",
    "title": "Attention Based Graph Neural Networks",
    "figure": {
      "image": "assets/portfolio/graph-learning.svg",
      "caption": "Conceptual attention-weighted message passing over a graph."
    },
    "keywords": [
      "Graph Neural Networks",
      "Attention Mechanisms",
      "Message Passing",
      "Node Classification"
    ],
    "takeaways": [
      "Explores learned attention weights to differentiate the importance of neighboring nodes during message passing.",
      "The paper reports evaluation on benchmark graph datasets including Cora and CiteSeer.",
      "Published in the 2023 IEEE SEAI conference; DOI: 10.1109/SEAI59139.2023.10217656."
    ],
    "action": "Read IEEE conference paper",
    "url": "https://doi.org/10.1109/SEAI59139.2023.10217656"
  },
  {
    "year": 2020,
    "type": "Publication",
    "venue": "LGU Journal, 2020",
    "label": "Optimized YOLO with dropout",
    "title": "Optimized YOLO with Dropout",
    "figure": {
      "image": "assets/portfolio/traffic-monitoring.svg",
      "caption": "Conceptual object-detection workflow illustrating the computer-vision research area."
    },
    "keywords": [
      "Computer Vision",
      "YOLO",
      "Object Detection",
      "Dropout",
      "Regularization"
    ],
    "takeaways": [
      "Studies dropout-based regularization in a YOLO object-detection setting.",
      "The CV describes the work as an effort to improve detection performance through regularization.",
      "Published in the LGU Journal in 2020."
    ],
    "action": "Find publication on Google Scholar",
    "url": "https://scholar.google.com/scholar?q=Optimized+YOLO+with+Dropout+Affan"
  },
  {
    "year": 2020,
    "type": "Publication",
    "venue": "LGU Journal, 2020",
    "label": "Search algorithms on workstation systems",
    "title": "Performance Analysis of Search Algorithms on Workstation System",
    "figure": {
      "image": "assets/portfolio/search-analysis.svg",
      "caption": "Illustrative comparison of algorithmic search and performance evaluation."
    },
    "keywords": [
      "Algorithm Analysis",
      "Search Algorithms",
      "Performance Evaluation",
      "Workstation Systems"
    ],
    "takeaways": [
      "Compares the performance of search algorithms on workstation systems.",
      "The CV lists this as a co-authored LGU Journal paper.",
      "Published in 2020."
    ],
    "action": "Find publication on Google Scholar",
    "url": "https://scholar.google.com/scholar?q=Performance+Analysis+of+Search+Algorithms+on+Workstation+System"
  },
  {
    "year": 2018,
    "type": "Publication",
    "venue": "2018 IEEE International Conference on Progress in Informatics and Computing (PIC), pp. 144–148",
    "label": "Synchronized ReID with cross-neighborhood re-ranking",
    "title": "Synchronized ReID with Expanded Cross Neighborhood Re-ranking",
    "figure": {
      "image": "assets/portfolio/reidentification.svg",
      "caption": "Conceptual person-re-identification retrieval and re-ranking process."
    },
    "keywords": [
      "Person Re-Identification",
      "Image Retrieval",
      "Feature Learning",
      "Cross-Neighborhood Re-Ranking"
    ],
    "takeaways": [
      "Treats person re-identification as an image-retrieval task and refines retrieval with expanded cross-neighborhood re-ranking.",
      "Combines global and local feature information for more consistent matching.",
      "Published at IEEE PIC 2018; DOI: 10.1109/PIC.2018.8706289."
    ],
    "action": "Read IEEE conference paper",
    "url": "https://doi.org/10.1109/PIC.2018.8706289"
  }
];
