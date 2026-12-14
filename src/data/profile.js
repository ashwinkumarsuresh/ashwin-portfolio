// Site content shared by the page sections and the chat assistant, so the
// assistant answers from exactly what the page says.

export const dineBrands = {
    company: 'Dine Brands Global',
    period: '2016–present',
    story: [
        'I joined Dine Brands as a senior software engineer. Today I lead teams across the US and India, working with restaurant operators to decide where AI can make a difference.',
        'Through our AI Innovation Foundry, we shipped or enabled 15 initiatives and stopped four. My work spans hiring, mentoring, technology selection and annual planning.',
    ],
    roles: [
        { role: 'Senior Manager, AI & BI Architecture', period: '2025–present' },
        { role: 'BI Architect', period: '2021–2025' },
        { role: 'Senior Software Engineer', period: '2016–2021' },
    ],
};

export const earlierExperience = [
    { role: 'BI Developer', company: 'Peak Performance Marketing Solutions', period: '2015–2016' },
    { role: 'BI Analyst', company: 'Systech Solutions Inc', period: '2014–2015' },
    { role: 'Developer', company: 'Systech Solutions Pvt Ltd', period: '2010–2014' },
];

export const education = {
    degree: 'B.E., Electronics and Control Engineering',
    school: 'Sathyabama University',
    period: '2009',
};

export const toolbox = [
    ['Generative AI', 'Amazon Bedrock, Q Business, Copilot Studio'],
    ['Agent frameworks', 'LangChain, ADK, Strands'],
    ['ML platforms', 'SageMaker, Vertex AI, scikit-learn'],
    ['Cloud', 'AWS, GCP, Azure'],
    ['Analytics', 'MicroStrategy, Tableau, Power BI'],
    ['Data engineering', 'Informatica, SSIS, DataStage'],
    ['Warehouses', 'Redshift, BigQuery, Teradata, SQL Server'],
];

// The projects that open the page. Each has an example in ProjectDialog, keyed
// by id. Example data is synthetic and lives there, not here, so the assistant
// never repeats it as fact.
export const featuredWork = [
    {
        id: 'gm-portal',
        category: 'Restaurant operations',
        year: '2026',
        title: 'AI-first GM portal',
        summary:
            'One place for general managers to review performance, understand guest feedback and decide what to do next.',
        story: 'I built a portal that brings operating metrics, sales, demand forecasts and guest feedback into one workspace. The portal summarizes guest comments and recommends actions. Managers can open the report behind each alert before deciding what to do.',
    },
    {
        id: 'demand-forecasting',
        category: 'Labor planning',
        year: '2026',
        title: 'Demand forecasting',
        summary:
            'Sales forecasts by restaurant, hour, daypart, ordering channel and day help managers plan staffing around the rush.',
        story: 'A daily sales total can hide a busy hour. I trained custom models in Amazon SageMaker to forecast sales for individual restaurants. SageMaker Feature Store supports the offline features used in training.',
    },
    {
        id: 'menu-recommendations',
        category: 'Personalization',
        title: 'Menu recommendations',
        summary: 'I engineered a cross-brand recommendation system that lifted sitewide sales by 1–2%.',
        story: 'My role covered architecture, rollout and measurement. I also led the data platform behind the work recognized by a 2024 CIO 100 Award.',
    },
    {
        id: 'site-assistant',
        category: 'This website',
        year: '2026',
        title: 'The assistant on this site',
        summary: 'An AI assistant that answers questions about my work, using only the facts on this page.',
        story: 'The first version was a retrieval system: a FastAPI service on Cloud Run searched my résumé and project notes in Firestore, then handed what it found to Gemini. Everything it needs to know fits on this page, so I took the backend out. The browser now calls Gemini through Firebase AI Logic.',
    },
];

export const moreWork = [
    {
        title: 'Menu Without Borders',
        body: 'A daily Amazon Bedrock pipeline translates and matches international menu items, from local languages and POS codes, to their domestic equivalents. People review the matches in a companion app with a full audit trail.',
        metric: 'Thousands of items a day, unattended',
    },
    {
        title: 'AI Innovation Foundry',
        body: 'A virtual lab for trying out generative AI on AWS, Google Cloud and Microsoft Azure. Ordering and culinary assistants are among the deliveries.',
        metric: '15 shipped or enabled, 4 stopped',
    },
    {
        title: 'Cloud transformation',
        body: 'Moved the on-premise data warehouse, ETL and BI to the cloud, including Teradata to Amazon Redshift and the transition to MicroStrategy ONE.',
        metric: '100% cloud',
    },
    {
        title: 'Customer data platform',
        body: 'Brings website sales, call centers and surveys together into a single picture of each customer.',
        metric: 'One unified view',
    },
];
