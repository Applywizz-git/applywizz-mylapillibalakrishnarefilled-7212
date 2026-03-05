export const portfolioData = {
  personal: {
    name: "Balakrishna Mylapilli",
    title: "AIML Engineer",
    location: "West Palm Beach, FL",
    phone: "+1 (561) 908-4752",
    email: "mylapilli0106.careers@gmail.com",
    linkedin: "https://www.linkedin.com/in/balakrishna-mylapilli/",
    profileImage: "/profile.jpg",
    summary: "AIML Engineer with 4+ years of industry experience building and deploying production-grade machine learning systems, designing end-to-end pipelines from data preprocessing and feature engineering to model training, evaluation, and real-time inference. Hands-on expertise in Scikit-learn, XGBoost, TensorFlow, MLflow, and Azure Machine Learning, delivering measurable improvements including up to 19% recall lift and 21% RMSE reduction across classification and forecasting models."
  },

  stats: [
    { value: 4, suffix: "+", label: "Years Experience" },
    { value: 19, suffix: "%", label: "Recall Lift" },
    { value: 21, suffix: "%", label: "RMSE Reduction" },
    { value: 60, suffix: "%", label: "Latency Reduction" }
  ],

  skills: {
    machineLearningAI: [
      "Applied Machine Learning",
      "Predictive Modeling",
      "Classification & Regression",
      "Time Series Forecasting",
      "Anomaly Detection",
      "Feature Engineering",
      "Model Optimization",
      "Hyperparameter Tuning",
      "Cross-Validation",
      "Model Evaluation (ROC-AUC, F1-Score)"
    ],
    frameworksLibraries: [
      "Scikit-learn",
      "XGBoost",
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "NumPy"
    ],
    mlOpsProduction: [
      "MLOps",
      "MLflow",
      "Model Versioning",
      "Experiment Tracking",
      "Model Deployment",
      "Model Monitoring",
      "Drift Detection",
      "Automated Retraining Pipelines",
      "CI/CD for ML"
    ],
    apiDeployment: [
      "REST APIs",
      "FastAPI",
      "Docker",
      "Containerized Deployment",
      "Real-Time Inference",
      "Batch Inference"
    ],
    cloudInfrastructure: [
      "Azure Machine Learning",
      "Cloud-Based ML Infrastructure",
      "Scalable ML Systems",
      "Distributed Model Training"
    ],
    programmingData: [
      "Python",
      "SQL",
      "Data Preprocessing",
      "Data Validation",
      "Feature Engineering Pipelines"
    ]
  },

  experience: [
    {
      title: "AIML Engineer",
      company: "EasyBee AI",
      period: "Jan 2025 – Present",
      location: "USA (Remote)",
      responsibilities: [
        "Designed customer risk scoring models using XGBoost, improving ROC-AUC from 0.81 to 0.93",
        "Built end-to-end ML pipelines in Python and SQL, increasing model precision by 16%",
        "Led hyperparameter tuning with MLflow, stabilizing F1-score variance below 4%",
        "Deployed containerized services via Docker and FastAPI, reducing latency by 60%",
        "Implemented drift detection, decreasing false-positive alerts by 12%",
        "Optimized Azure ML compute environments, reducing training time by 28%",
        "Recalibrated classification thresholds to improve approval conversion rates",
        "Conducted error analysis to isolate misclassification, improving recall by 14%"
      ]
    },
    {
      title: "Machine Learning Engineer",
      company: "ONGRID",
      period: "Aug 2019 – Nov 2022",
      location: "India",
      responsibilities: [
        "Developed classification models, increasing processing throughput by 35%",
        "Designed regression-based forecasting, improving planning accuracy by 18%",
        "Engineered anomaly detection algorithms, lowering manual workload by 22%",
        "Integrated batch inference pipelines for 500K+ daily records",
        "Applied feature selection, decreasing model training time by 25%",
        "Executed A/B performance validation prior to production deployment",
        "Automated evaluation metric reporting dashboards for ROC-AUC and drift",
        "Aligned predictive outputs with regulatory requirements, reducing exception rates"
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Production-Grade Customer Churn Prediction Engine",
      description: "End-to-end churn prediction system with MLflow experimentation and FastAPI batch inference pipelines.",
      details: [
        "Developed a production-ready churn prediction model using Scikit-learn and XGBoost, performing feature engineering and stratified cross-validation to improve recall by 19% on high-risk customer segments while maintaining precision stability.",
        "Architected an MLflow-based experimentation workflow to manage hyperparameter tuning, model comparison, and version control, reducing evaluation cycle time by 35% across iterative model refinement phases.",
        "Implemented batch inference pipelines using Python and FastAPI to generate weekly churn risk scores, enabling marketing stakeholders to improve retention targeting accuracy and prioritize high-value accounts."
      ],
      tags: ["Scikit-learn", "XGBoost", "MLflow", "FastAPI"],
      imageTheme: "Churn prediction dashboard, customer risk analysis, machine learning workflow"
    },
    {
      id: 2,
      title: "Scalable Time-Series Demand Forecasting System",
      description: "TensorFlow and PyTorch-based forecasting with automated retraining and drift monitoring.",
      details: [
        "Built TensorFlow and PyTorch-based time-series forecasting models using rolling window feature generation and normalized input sequences, reducing RMSE by 21% compared to baseline regression approaches.",
        "Engineered automated retraining scripts in Python to refresh model weights with updated weekly datasets, stabilizing forecast variance and improving planning consistency across seasonal demand cycles.",
        "Designed performance monitoring checks to track forecast drift using validation error thresholds, collaborating with operations teams to recalibrate inventory triggers and reduce stockout risk by 14%."
      ],
      tags: ["TensorFlow", "PyTorch", "TimeSeries", "MLOps"],
      imageTheme: "Demand forecasting graphs, time-series data visualization, supply chain analytics"
    }
  ],

  education: [
    {
      degree: "Master in Computer Science",
      institution: "Florida Atlantic University",
      period: "Jan 2023 – Dec 2024",
      location: "Boca Raton, FL"
    },
    {
      degree: "Bachelor in Computer Science & Engineering",
      institution: "Avanthi Institute of Engineering & Technology",
      period: "Jun 2017 – Aug 2021",
      location: "India"
    }
  ],

  certifications: [
    {
      name: "Quantitative Research Virtual Experience",
      issuer: "J.P. Morgan Chase - Forage",
      icon: "trending-up"
    },
    {
      name: "Machine Learning Specialization",
      issuer: "Coursera",
      icon: "brain"
    },
    {
      name: "Deep Learning Specialization",
      issuer: "Coursera",
      icon: "layers"
    },
    {
      name: "ML Engineering for Production (MLOps)",
      issuer: "Coursera",
      icon: "settings"
    },
    {
      name: "Azure ML Engineer Professional",
      issuer: "Coursera",
      icon: "cloud"
    },
    {
      name: "Practical Time Series Analysis",
      issuer: "Coursera",
      icon: "activity"
    }
  ],

  navLinks: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certifications", label: "Certifications" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ]
};
