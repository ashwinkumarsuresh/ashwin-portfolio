// Site content shared by the page sections and the chat assistant, so the
// assistant answers from exactly what the page says.

export const contact = {
    email: 'vinomashwin@gmail.com',
    resume: '/Ashwin-Suresh-Resume.pdf',
};

// What rebuilding paid applications in-house has taken off the software bill.
export const softwareSavings = '$4 million';

// The home page's bar graph. `value` is the bar's height, so it must be the real
// number; `from` marks the low end of a range. `word` is the short label on the bar.
export const numbers = [
    { num: '10', value: 10, word: 'years at Dine', title: 'years at Dine Brands', text: 'I joined as a senior software engineer in 2016, became BI architect in 2021 and senior manager in 2025.' },
    { num: '16', value: 16, word: 'years in data', title: 'years in engineering and analytics', text: 'From BI reports and data warehouses to custom models and generative AI.' },
    { num: '3', value: 3, word: 'clouds', title: 'clouds', text: 'I led a program to evaluate and develop generative AI across AWS, Google Cloud and Azure.' },
    { num: '3', value: 3, word: 'migrations', title: 'systems moved to the cloud', text: 'The data warehouse, ETL and reporting, including the move from Teradata to Amazon Redshift.' },
    { num: '4', value: 4, word: 'inputs', title: 'kinds of data in one AI-first portal', text: 'Sales, operating metrics, demand forecasts and customer feedback, with AI summaries and recommended actions.' },
    { num: '4', value: 4, word: 'forecast views', title: 'ways to see demand coming', text: 'Custom SageMaker models forecast sales by hour, daypart, ordering channel and day.' },
    { num: '10', value: 10, word: 'sources', title: 'data sources in one summary', text: 'It cut the time field teams spend preparing for a franchisee meeting from days to minutes.' },
    { num: '15', value: 15, word: 'delivered', title: 'AI initiatives delivered or enabled', text: 'They came out of the AI Innovation Foundry, the program I led to evaluate and develop generative AI.' },
    { num: '4', value: 4, word: 'stopped', title: 'AI initiatives stopped', text: 'Not everything should be AI. We stopped four instead of shipping them anyway.' },
    { num: '10x', value: 10, word: 'return', title: 'return on investment', text: 'From a recommendation engine I engineered to cross-sell and upsell in digital orders.' },
    { num: '1–2%', value: 2, from: 1, word: 'more sales', title: 'more sales, sitewide', text: 'The recommendation engine works across brands and responds to what’s already in the basket.' },
    { num: '1', value: 1, word: 'award', title: 'CIO 100 Award, in 2024', text: 'I led the data platform behind the work it recognized.' },
];

export const dineBrands = {
    company: 'Dine Brands Global',
    period: '2016–present',
    story: [
        'I lead AI and BI architecture at Dine Brands, the company behind Applebee’s and IHOP. My teams in the US and India work with operators to decide where AI can make a difference.',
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

// The short version of the toolbox, shown under the portrait.
export const toolkit =
    'Amazon Bedrock, SageMaker, Vertex AI, LangChain, ADK, Strands, Redshift, BigQuery, Teradata, MicroStrategy, Tableau, Power BI, Informatica';

// Projects with a case study in ProjectDialog, keyed by id. Example data is
// synthetic and lives in data/examples.js, not here, so the assistant never
// repeats it as fact. `moment` and `headline` place a project in the business
// day that the home page follows.
export const featuredWork = [
    {
        id: 'gm-portal',
        category: 'Operations',
        year: '2026',
        moment: 'Morning',
        headline: 'Know what to fix first',
        title: 'AI-first manager portal',
        summary:
            'Operating metrics, sales, demand forecasts and customer feedback in one workspace. It summarizes comments and recommends actions, and each alert opens the report behind it.',
        story: 'I built a portal that brings operating metrics, sales, demand forecasts and customer feedback into one workspace for restaurant general managers. The portal summarizes comments and recommends actions. Managers can open the report behind each alert before deciding what to do.',
    },
    {
        id: 'demand-forecasting',
        category: 'Labor planning',
        year: '2026',
        moment: 'Midday',
        headline: 'See the rush coming',
        title: 'Demand forecasting',
        summary:
            'A daily total can hide a busy hour. I trained custom SageMaker models to forecast sales for individual locations by hour and ordering channel, so managers can plan staffing around the peak.',
        story: 'I trained custom models in Amazon SageMaker to forecast sales for individual restaurants by hour, daypart, ordering channel and day. SageMaker Feature Store supports the offline features used in training.',
    },
    {
        id: 'menu-recommendations',
        category: 'Personalization',
        moment: 'Evening',
        headline: 'Suggest the right next thing',
        title: 'Recommendation engine',
        summary:
            'The basket changes the suggestion. I covered architecture, rollout and measurement for one system that works across brands, and led the data platform behind a 2024 CIO 100 Award.',
        story: 'I engineered a cross-brand recommendation system for digital orders that lifted sitewide sales by 1–2%, with a 10x return on investment. My role covered architecture, rollout and measurement.',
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

// The home page shows `summary`; the assistant also knows `body` and `metric`.
export const moreWork = [
    {
        title: 'Menu Without Borders',
        summary: 'AI translates and matches thousands of international menu items a day, with people reviewing the matches.',
        body: 'A daily Amazon Bedrock pipeline translates and matches international menu items, from local languages and POS codes, to their domestic equivalents. People review the matches in a companion app with a full audit trail.',
        metric: 'Thousands of items a day, unattended',
    },
    {
        title: 'Cloud transformation',
        summary: 'The on-premise warehouse, ETL and BI, all moved to the cloud.',
        body: 'Moved the on-premise data warehouse, ETL and BI to the cloud, including Teradata to Amazon Redshift and the transition to MicroStrategy ONE.',
        metric: '100% cloud',
    },
    {
        title: 'Customer data platform',
        summary: 'Website sales, call centers and surveys in one picture of each customer.',
        body: 'Brings website sales, call centers and surveys together into a single picture of each customer.',
        metric: 'One unified view',
    },
    {
        title: 'AI Innovation Foundry',
        summary: 'Our lab across AWS, Google Cloud and Azure: 15 initiatives shipped or enabled, four stopped.',
        body: 'A virtual lab for trying out generative AI on AWS, Google Cloud and Microsoft Azure. Ordering and culinary assistants are among the deliveries.',
        metric: '15 shipped or enabled, 4 stopped',
    },
];
