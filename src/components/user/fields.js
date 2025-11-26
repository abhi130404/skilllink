export const learningFields = [
  { name: "Software Development", code: "SOFTWARE_DEV" },
  { name: "Data & Analytics", code: "DATA_ANALYTICS" },
  { name: "Information Technology", code: "IT" },
  { name: "Marketing", code: "MARKETING" },
  { name: "Design", code: "DESIGN" },
  { name: "Finance & Accounting", code: "FINANCE_ACC" },
  { name: "Product & Project Management", code: "PRODUCT_PM" },
  { name: "Business Operations", code: "BUSINESS_OPS" },
  { name: "Sales & Business Development", code: "SALES_BD" },
  { name: "Human Resources", code: "HR" },
  { name: "Education & Training", code: "EDU_TRAINING" },
  { name: "Customer Support", code: "CUSTOMER_SUPPORT" },
  { name: "Health & Wellness", code: "HEALTH_WELLNESS" },
  { name: "Writing", code: "WRITING" },
  { name: "Legal", code: "LEGAL" },
  { name: "Art", code: "ART" },
  { name: "None of the above", code: "OTHER" }
];


export const interestedSkills = [
  // SOFTWARE DEVELOPMENT
  { name: "Frontend Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_FRONTEND_DEVELOPMENT", description: "Building user interfaces using HTML, CSS, JavaScript, and modern frontend frameworks." },
  { name: "Backend Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_BACKEND_DEVELOPMENT", description: "Server-side development using frameworks, databases, APIs, and business logic implementation." },
  { name: "Full Stack Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_FULL_STACK_DEVELOPMENT", description: "Developing both frontend and backend parts of web and mobile applications." },
  { name: "Mobile App Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_MOBILE_APP_DEVELOPMENT", description: "Building mobile applications for iOS and Android using native or cross-platform tools." },
  { name: "iOS App Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_IOS_APP_DEVELOPMENT", description: "Developing mobile applications for Apple iOS using Swift or Objective-C." },
  { name: "Android App Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_ANDROID_APP_DEVELOPMENT", description: "Building Android applications using Kotlin or Java." },
  { name: "React Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_REACT_DEVELOPMENT", description: "Building dynamic web apps using React.js and component-driven architecture." },
  { name: "Node.js Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_NODE_JS_DEVELOPMENT", description: "Server-side development using Node.js for scalable backend systems." },
  { name: "DevOps Engineering", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_DEVOPS_ENGINEERING", description: "CI/CD pipelines, automation, infrastructure management, and cloud deployment." },
  { name: "Cloud Engineering", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_CLOUD_ENGINEERING", description: "Implementing cloud solutions using AWS, GCP, or Azure." },
  { name: "API Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_API_DEVELOPMENT", description: "Designing and developing REST or GraphQL APIs." },
  { name: "Game Development", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_GAME_DEVELOPMENT", description: "Creating games using engines like Unity, Unreal, or Godot." },
  { name: "AI Engineering", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_AI_ENGINEERING", description: "Building AI-driven applications with machine learning and neural networks." },
  { name: "Software Testing / QA", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_SOFTWARE_TESTING_QA", description: "Ensuring product quality through manual and automated testing." },
  { name: "Automation Testing", parentCode: "SOFTWARE_DEV", code: "SOFTWARE_DEV_AUTOMATION_TESTING", description: "Writing automated test scripts using Selenium, Cypress, and testing frameworks." },

  // DATA ANALYTICS
  { name: "Data Analysis", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_DATA_ANALYSIS", description: "Interpreting data to derive business insights using tools like Excel and SQL." },
  { name: "Data Science", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_DATA_SCIENCE", description: "Building predictive models and analyzing data using Python, R, and ML algorithms." },
  { name: "Machine Learning", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_MACHINE_LEARNING", description: "Training models to make predictions and automate decision-making." },
  { name: "Deep Learning", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_DEEP_LEARNING", description: "Neural networks and AI models used for vision, NLP, and complex predictions." },
  { name: "Business Intelligence", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_BUSINESS_INTELLIGENCE", description: "Creating dashboards and reports to support decision-making." },
  { name: "Data Engineering", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_DATA_ENGINEERING", description: "Building data pipelines, ETL systems, and large-scale data architectures." },
  { name: "SQL", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_SQL", description: "Querying and managing relational databases." },
  { name: "Power BI", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_POWER_BI", description: "Building dashboards and visual analytics using Power BI." },
  { name: "Tableau", parentCode: "DATA_ANALYTICS", code: "DATA_ANALYTICS_TABLEAU", description: "Data visualization and dashboard creation using Tableau." },

  // INFORMATION TECHNOLOGY
  { name: "IT Support", parentCode: "IT", code: "IT_IT_SUPPORT", description: "Providing technical support for hardware, software, and systems." },
  { name: "System Administration", parentCode: "IT", code: "IT_SYSTEM_ADMINISTRATION", description: "Managing OS, servers, configurations, and IT infrastructure." },
  { name: "Network Administration", parentCode: "IT", code: "IT_NETWORK_ADMINISTRATION", description: "Managing and securing organizational networks." },
  { name: "Cybersecurity", parentCode: "IT", code: "IT_CYBERSECURITY", description: "Protecting systems, data, and networks from cyber threats." },
  { name: "Cloud Support", parentCode: "IT", code: "IT_CLOUD_SUPPORT", description: "Troubleshooting cloud services and infrastructure issues." },
  { name: "Database Administration", parentCode: "IT", code: "IT_DATABASE_ADMINISTRATION", description: "Managing database performance, backups, and reliability." },

  // MARKETING
  { name: "Digital Marketing", parentCode: "MARKETING", code: "MARKETING_DIGITAL_MARKETING", description: "Online marketing strategies including SEO, SEM, and ads." },
  { name: "SEO", parentCode: "MARKETING", code: "MARKETING_SEO", description: "Optimizing websites to rank higher on search engines." },
  { name: "Content Marketing", parentCode: "MARKETING", code: "MARKETING_CONTENT_MARKETING", description: "Creating content to attract and engage customers." },
  { name: "Social Media Marketing", parentCode: "MARKETING", code: "MARKETING_SOCIAL_MEDIA_MARKETING", description: "Managing and growing social media channels." },
  { name: "Email Marketing", parentCode: "MARKETING", code: "MARKETING_EMAIL_MARKETING", description: "Campaign creation for lead nurturing and customer retention." },
  { name: "Brand Strategy", parentCode: "MARKETING", code: "MARKETING_BRAND_STRATEGY", description: "Building strong brand identity and positioning." },
  { name: "Performance Marketing", parentCode: "MARKETING", code: "MARKETING_PERFORMANCE_MARKETING", description: "Running paid ads and optimizing for conversions." },

  // DESIGN
  { name: "UI/UX Design", parentCode: "DESIGN", code: "DESIGN_UI_UX_DESIGN", description: "Designing user interfaces and experiences for digital products." },
  { name: "Graphic Design", parentCode: "DESIGN", code: "DESIGN_GRAPHIC_DESIGN", description: "Visual design using Photoshop, Illustrator, and digital tools." },
  { name: "Product Design", parentCode: "DESIGN", code: "DESIGN_PRODUCT_DESIGN", description: "Designing physical or digital products with user-centric approach." },
  { name: "Interaction Design", parentCode: "DESIGN", code: "DESIGN_INTERACTION_DESIGN", description: "Creating interactive experiences and flows." },
  { name: "Motion Graphics", parentCode: "DESIGN", code: "DESIGN_MOTION_GRAPHICS", description: "Animated visuals and video graphics." },
  { name: "3D Design", parentCode: "DESIGN", code: "DESIGN_3D_DESIGN", description: "Creating 3D models, environments, and assets." },

  // FINANCE
  { name: "Accounting Basics", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_ACCOUNTING_BASICS", description: "Introduction to accounting principles and practices." },
  { name: "Financial Modeling", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_FINANCIAL_MODELING", description: "Building financial forecasts and valuation models." },
  { name: "Investment Banking", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_INVESTMENT_BANKING", description: "Corporate finance, deals, and financial markets." },
  { name: "Stock Market Analysis", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_STOCK_MARKET_ANALYSIS", description: "Analyzing equities and understanding trading strategies." },
  { name: "Corporate Finance", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_CORPORATE_FINANCE", description: "Managing financial activities within a company." },
  { name: "Taxation", parentCode: "FINANCE_ACC", code: "FINANCE_ACC_TAXATION", description: "Understanding tax laws and filing requirements." },

  // PRODUCT MANAGEMENT
  { name: "Product Management", parentCode: "PRODUCT_PM", code: "PRODUCT_PM_PRODUCT_MANAGEMENT", description: "Building and managing digital products." },
  { name: "Project Management", parentCode: "PRODUCT_PM", code: "PRODUCT_PM_PROJECT_MANAGEMENT", description: "Planning and executing projects efficiently." },
  { name: "Agile & Scrum", parentCode: "PRODUCT_PM", code: "PRODUCT_PM_AGILE_SCRUM", description: "Agile workflows and Scrum ceremonies." },
  { name: "Roadmapping", parentCode: "PRODUCT_PM", code: "PRODUCT_PM_ROADMAPING", description: "Planning product roadmap and long-term strategy." },
  { name: "User Research", parentCode: "PRODUCT_PM", code: "PRODUCT_PM_USER_RESEARCH", description: "Understanding user needs through research." },

  // BUSINESS OPERATIONS
  { name: "Business Strategy", parentCode: "BUSINESS_OPS", code: "BUSINESS_OPS_BUSINESS_STRATEGY", description: "Planning and executing long-term business goals." },
  { name: "Business Analysis", parentCode: "BUSINESS_OPS", code: "BUSINESS_OPS_BUSINESS_ANALYSIS", description: "Evaluating processes and proposing improvements." },
  { name: "Operations Management", parentCode: "BUSINESS_OPS", code: "BUSINESS_OPS_OPERATIONS_MANAGEMENT", description: "Managing daily processes and workflows." },
  { name: "Process Optimization", parentCode: "BUSINESS_OPS", code: "BUSINESS_OPS_PROCESS_OPTIMIZATION", description: "Improving efficiency and reducing bottlenecks." },

  // SALES
  { name: "B2B Sales", parentCode: "SALES_BD", code: "SALES_BD_B2B_SALES", description: "Selling products or services to businesses." },
  { name: "Lead Generation", parentCode: "SALES_BD", code: "SALES_BD_LEAD_GENERATION", description: "Identifying and qualifying potential customers." },
  { name: "Negotiation Skills", parentCode: "SALES_BD", code: "SALES_BD_NEGOTIATION_SKILLS", description: "Closing deals through effective negotiation." },
  { name: "Inside Sales", parentCode: "SALES_BD", code: "SALES_BD_INSIDE_SALES", description: "Remote sales and lead conversions." },
  { name: "Account Management", parentCode: "SALES_BD", code: "SALES_BD_ACCOUNT_MANAGEMENT", description: "Managing relationships with existing clients." },

  // HR
  { name: "Recruitment", parentCode: "HR", code: "HR_RECRUITMENT", description: "Identifying and hiring the right candidates." },
  { name: "HR Operations", parentCode: "HR", code: "HR_HR_OPERATIONS", description: "Managing day-to-day HR tasks and compliance." },
  { name: "Payroll Management", parentCode: "HR", code: "HR_PAYROLL_MANAGEMENT", description: "Handling employee salary and compensation." },
  { name: "Employee Engagement", parentCode: "HR", code: "HR_EMPLOYEE_ENGAGEMENT", description: "Maintaining employee satisfaction and motivation." },

  // EDUCATION
  { name: "Teaching Skills", parentCode: "EDU_TRAINING", code: "EDU_TRAINING_TEACHING_SKILLS", description: "Effective teaching methods and classroom skills." },
  { name: "Curriculum Design", parentCode: "EDU_TRAINING", code: "EDU_TRAINING_CURRICULUM_DESIGN", description: "Structuring course content and learning paths." },
  { name: "Online Teaching", parentCode: "EDU_TRAINING", code: "EDU_TRAINING_ONLINE_TEACHING", description: "Digital teaching tools and e-learning techniques." },

  // CUSTOMER SUPPORT
  { name: "Customer Success", parentCode: "CUSTOMER_SUPPORT", code: "CUSTOMER_SUPPORT_CUSTOMER_SUCCESS", description: "Ensuring customers achieve their goals." },
  { name: "Communication Skills", parentCode: "CUSTOMER_SUPPORT", code: "CUSTOMER_SUPPORT_COMMUNICATION_SKILLS", description: "Mastering clear and professional communication." },
  { name: "Technical Support", parentCode: "CUSTOMER_SUPPORT", code: "CUSTOMER_SUPPORT_TECHNICAL_SUPPORT", description: "Assisting customers with technical issues." },

  // HEALTH
  { name: "Fitness Training", parentCode: "HEALTH_WELLNESS", code: "HEALTH_WELLNESS_FITNESS_TRAINING", description: "Exercise planning and physical training." },
  { name: "Nutrition", parentCode: "HEALTH_WELLNESS", code: "HEALTH_WELLNESS_NUTRITION", description: "Diet planning and healthy eating guidance." },
  { name: "Yoga", parentCode: "HEALTH_WELLNESS", code: "HEALTH_WELLNESS_YOGA", description: "Practicing yoga for flexibility and mindfulness." },
  { name: "Mental Wellness", parentCode: "HEALTH_WELLNESS", code: "HEALTH_WELLNESS_MENTAL_WELLNESS", description: "Improving emotional and mental health." },

  // WRITING
  { name: "Content Writing", parentCode: "WRITING", code: "WRITING_CONTENT_WRITING", description: "Writing articles, blogs, and marketing content." },
  { name: "Copywriting", parentCode: "WRITING", code: "WRITING_COPYWRITING", description: "Writing persuasive copy for ads and marketing." },
  { name: "Creative Writing", parentCode: "WRITING", code: "WRITING_CREATIVE_WRITING", description: "Crafting stories, novels, and imaginative content." },
  { name: "Technical Writing", parentCode: "WRITING", code: "WRITING_TECHNICAL_WRITING", description: "Writing documentation and technical content." },

  // LEGAL
  { name: "Corporate Law", parentCode: "LEGAL", code: "LEGAL_CORPORATE_LAW", description: "Legal operations within businesses and companies." },
  { name: "Contracts & Compliance", parentCode: "LEGAL", code: "LEGAL_CONTRACTS_COMPLIANCE", description: "Drafting contracts and ensuring legal compliance." },
  { name: "Legal Drafting", parentCode: "LEGAL", code: "LEGAL_LEGAL_DRAFTING", description: "Writing legal documents and agreements." },

  // ART
  { name: "Drawing", parentCode: "ART", code: "ART_DRAWING", description: "Sketching and drawing techniques." },
  { name: "Painting", parentCode: "ART", code: "ART_PAINTING", description: "Traditional and digital painting skills." },
  { name: "Photography", parentCode: "ART", code: "ART_PHOTOGRAPHY", description: "Capturing and editing professional images." },
  { name: "Illustration", parentCode: "ART", code: "ART_ILLUSTRATION", description: "Creating artistic and digital illustrations." },

  // OTHER
  { name: "General Skills", parentCode: "OTHER", code: "OTHER_GENERAL_SKILLS", description: "Basic skills applicable across multiple fields." },
  { name: "Soft Skills", parentCode: "OTHER", code: "OTHER_SOFT_SKILLS", description: "Communication, teamwork, leadership, and more." }
];

