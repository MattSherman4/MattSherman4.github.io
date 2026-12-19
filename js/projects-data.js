/* ==========================================================================
   PROJECT LIST  -  add a new project by copying one block below.
   Order here = order on projects.html (top-left to bottom-right).

   fit:       how the thumbnail fills its box: "cover" (default), "contain",
              "fill", or "top" (crop from the top)
   Featured projects on the home page are listed by id in FEATURED_PROJECT_IDS.
   ========================================================================== */

window.PROJECTS = [
    {
        id: "flowchart-maker",
        title: "Flowchart Maker",
        skills: "AI • Claude • Project Planning",
        description: "A great way to plan your next project.",
        page: "projectFlowchartMaker.html",
        image: "images/FlowchartMaker.ico",
        alt: "FlowchartMakerThumbnail",
        fit: "contain"
    },
    {
        id: "mock-draft-simulator",
        title: "Mock Draft Simulator",
        skills: "Tkinter • Software Dev • GUI",
        description: "Stage one of the mock draft simulator, including a GUI with Draft, Skip, Trade, Search, and Save capabilities.",
        page: "projectMockDraftSimulator.html",
        image: "images/MockDraftBeta.png",
        alt: "MockDraftBeta",
        fit: "contain"
    },
    {
        id: "site-1",
        title: "Site 1.0",
        skills: "HTML • CSS • Javascript",
        description: "Rome wasn't built in a day, and neither was this beautiful website.",
        page: "projectSite1.html",
        image: "images/Site1.png",
        alt: "Site1Thumbnail",
        fit: "cover"
    },
    {
        id: "mock-draft-competition",
        title: "Mock Draft Competition",
        skills: "Project Management • Organization",
        description: "A friendly mock draft game.",
        page: "projectMockDraft.html",
        image: "images/MockDraft.jpg",
        alt: "MockDraftThumbnail",
        fit: "fill"
    },
    {
        id: "transactions-tracker",
        title: "Transactions Tracker",
        skills: "Database Merging • App Making • Interactive Plotting",
        description: "Track the NFL's player movement; cheat at the Immaculate Grid.",
        page: "projectTransactionsTracker.html",
        image: "images/TransactionsPlot.png",
        alt: "ImmaculateThumbnail",
        fit: "fill"
    },
    {
        id: "sprawlball",
        title: "Sprawlball NFL",
        skills: "Data Visualization • Image Scraping • GIS",
        description: "Utilizing Geographical Information Systems for the football's benefit.",
        page: "projectSprawlball.html",
        image: "images/TopoMapThumbnail.jpg",
        alt: "TopoMapThumbnail"
    },
    {
        id: "qb-consistency",
        title: "Quarterback Consistency",
        skills: "Creativity • Data Management • Data Analysis",
        description: "A new statistic answers an age old question.",
        page: "projectQBConsistency.html",
        image: "images/QBConsistencyTable.png",
        alt: "QBConsistencyTable",
        fit: "top"
    },
    {
        id: "qbs-through-wrs",
        title: "A New Form of Scouting",
        skills: "Data Cleaning • Causation • Violin Graphs",
        description: "Scouting quarterbacks by scouting their wide receivers.",
        page: "projectQBsThroughWRs.html",
        image: "images/ChartReceptionShare.jpg",
        alt: "ChartReceptionShare"
    },
    {
        id: "ds-of-qbs",
        title: "The Data Science of QBs",
        skills: "Large Data • Heatmaps • Histograms",
        description: "A conglomerate of data, all about the quarterback position.",
        page: "projectDSofQBs.html",
        image: "images/DSofQBsPart1.png",
        alt: "DSofQBsPart1",
        fit: "cover"
    }
];

/* Shown in this order under "Featured Projects" on the home page. */
window.FEATURED_PROJECT_IDS = ["sprawlball", "flowchart-maker", "site-1"];
