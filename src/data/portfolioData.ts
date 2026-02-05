export const portfolioData = {
  personal: {
    name: "Sirisha Mandha",
    title: "Data Engineer",
    location: "Richmond, VA",
    phone: "+1 (571) 207-9226",
    email: "sirishamandha0@gmail.com",
    linkedin: "https://www.linkedin.com/in/sirisha-m-098a9823a/",
    profileImage: "/profile.jpg",
    summary: "Data Engineer with 2+ years of experience designing and delivering cloud-based data pipelines and analytics platforms on Microsoft Azure for enterprise workloads. Hands-on expertise in Azure Data Factory, Azure Synapse Analytics, Azure Databricks, Delta Lake, and Azure Data Lake Storage Gen2, supporting end-to-end ETL, batch processing, and scalable lakehouse architectures. Strong collaborator who translates business and analytics requirements into optimized SQL-based datasets, improving data quality, performance, and accessibility for reporting and decision-making."
  },

  stats: [
    { value: 2, suffix: "+", label: "Years Experience" },
    { value: 500, suffix: "GB+", label: "Data Processed" },
    { value: 35, suffix: "%", label: "Efficiency Gain" },
    { value: 40, suffix: "%", label: "Defects Reduced" }
  ],

  skills: {
    cloudDataPlatforms: [
      "Azure Data Factory",
      "Azure Synapse Analytics (Serverless & Dedicated SQL Pools)",
      "Azure Databricks",
      "Azure Data Lake Storage Gen2",
      "Azure SQL Database",
      "Azure SQL Data Warehouse"
    ],
    dataEngineeringAnalytics: [
      "Data Engineering",
      "Data Pipeline Engineering",
      "ETL",
      "ELT",
      "Batch Data Processing",
      "Lakehouse Architecture",
      "Analytics Engineering",
      "Business Intelligence Enablement",
      "Data Modeling",
      "Semantic Layer Design"
    ],
    dataLifecyclePipelines: [
      "Data Ingestion",
      "Data Transformation",
      "Data Loading",
      "Data Orchestration",
      "Incremental Data Loads",
      "Pipeline Monitoring"
    ],
    bigDataProcessing: [
      "Delta Lake",
      "Spark SQL"
    ],
    databasesQuerying: [
      "SQL",
      "PostgreSQL",
      "SQL Server"
    ],
    dataReliabilityOptimization: [
      "Data Quality Validation",
      "Pipeline Optimization",
      "Performance Tuning",
      "Failure Handling",
      "Cost Aware Data Processing"
    ],
    cloudDataOperations: [
      "Cloud Data Integration",
      "Secure Data Access (RBAC)"
    ]
  },

  experience: [
    {
      title: "Graduate Research Assistant",
      company: "Virginia Commonwealth University",
      period: "Jan 2025 – Present",
      location: "Richmond, VA",
      responsibilities: [
        "Support AI/ML lab sessions for 40+ graduate students per semester",
        "Streamlined grading workflows → reduced turnaround by ~30%",
        "DeepFake detection research using MRI scan data",
        "Model performance analysis and uncertainty quantification",
        "Research documentation and reproducibility improvements",
        "Dataset and experiment artifact organization → reduced iteration rework by ~20%"
      ]
    },
    {
      title: "Cloud Data Engineer",
      company: "DataEconomy Pvt. Ltd.",
      period: "Jul 2022 – Jul 2024",
      location: "Hyderabad, India",
      responsibilities: [
        "Built ETL pipelines using Azure Data Factory",
        "Sources: Azure SQL Database, SharePoint, Smartsheet",
        "Incremental ingestion to ADLS Gen2 → reduced batch time ~35%",
        "Data transformation using Databricks Spark SQL",
        "Built Delta Lake lakehouse → 500GB+ historical datasets",
        "Synapse external tables + SQL views semantic layer",
        "SQL optimization → reports reduced from minutes to seconds",
        "Business data model translation → reduced rework ~25%",
        "Data quality + failure handling → reduced defects ~40%"
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Cloud Analytics Enablement",
      description: "Configured Synapse Serverless SQL to query curated ADLS datasets. Created SQL transformation models and analytical schemas. Enabled self-service analytics and faster reporting cycles.",
      tags: ["Azure Synapse", "ADLS", "SQL", "Analytics"],
      imageTheme: "Enterprise analytics dashboard, data lake visualization, Azure architecture diagrams"
    },
    {
      id: 2,
      title: "Cloud Data Quality & Integration",
      description: "Improved master data reliability using PostgreSQL and Azure SQL. Implemented SQL validation rules. Optimized master data query structures.",
      tags: ["PostgreSQL", "Azure SQL", "Data Quality", "ETL"],
      imageTheme: "Data quality dashboards, database schema visuals, pipeline monitoring UI"
    }
  ],

  education: [
    {
      degree: "Master of Computer Science",
      institution: "Virginia Commonwealth University",
      period: "Aug 2024 – Dec 2025",
      location: "Richmond, VA"
    },
    {
      degree: "Bachelor of Technology",
      institution: "MIC College of Technology",
      period: "2022",
      location: "Andhra Pradesh, India"
    }
  ],

  certifications: [
    {
      name: "AZ-104 Azure Administrator Associate",
      issuer: "Microsoft",
      icon: "cloud"
    },
    {
      name: "AZ-900 Azure Fundamentals",
      issuer: "Microsoft",
      icon: "award"
    },
    {
      name: "Data Engineering on Microsoft Azure",
      issuer: "Coursera",
      icon: "database"
    },
    {
      name: "Building Batch Data Pipelines on Azure",
      issuer: "Coursera",
      icon: "workflow"
    },
    {
      name: "Modern Data Warehousing with Azure Synapse",
      issuer: "Coursera",
      icon: "warehouse"
    },
    {
      name: "Big Data Analysis with Spark and SQL",
      issuer: "Coursera",
      icon: "flame"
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
