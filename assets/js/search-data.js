// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Research systems, datasets, and learning frameworks.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed work in data mining, risk detection, and multimodal learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Education, research experience, publications, awards, and technical background.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-from-social-media-data-to-network-intelligence",
        
          title: "From Social Media Data to Network Intelligence",
        
        description: "A practical introduction to social media analytics, social network analysis, centrality, diffusion models, and influence maximization.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/from-social-media-data-to-network-intelligence/";
          
        },
      },{id: "post-social-cognition-learning-and-the-digital-media-brain",
        
          title: "Social Cognition, Learning, and the Digital Media Brain",
        
        description: "A systems-oriented introduction to levels of behavioral analysis, social learning, the neuroscience of social interaction, and theories of social media.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/social-cognition-learning-and-digital-media/";
          
        },
      },{id: "post-negative-results-are-design-information",
        
          title: "Negative Results Are Design Information",
        
        description: "How limited gains can sharpen hypotheses and improve experimental design.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/negative-results-are-design-information/";
          
        },
      },{id: "post-time-is-a-feature-not-metadata",
        
          title: "Time Is a Feature, Not Metadata",
        
        description: "Temporal structure should shape representation, retrieval, and evaluation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/time-is-a-feature-not-metadata/";
          
        },
      },{id: "post-memory-is-not-a-database",
        
          title: "Memory Is Not a Database",
        
        description: "Why long-horizon agents need memory policies, not only larger context windows.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/memory-is-not-a-database/";
          
        },
      },{id: "post-eligibility-traces-connecting-td-learning-and-monte-carlo-methods",
        
          title: "Eligibility Traces: Connecting TD Learning and Monte Carlo Methods",
        
        description: "An intuitive and mathematical guide to the lambda-return, TD(lambda), Sarsa(lambda), true online methods, and Tree Backup(lambda).",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/eligibility-traces-and-td-lambda/";
          
        },
      },{id: "post-on-policy-control-with-function-approximation",
        
          title: "On-Policy Control with Function Approximation",
        
        description: "A practical guide to semi-gradient Sarsa, n-step action-value learning, and differential Sarsa for continuing average-reward problems.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/on-policy-control-with-function-approximation/";
          
        },
      },{id: "projects-deterministic-world",
          title: 'Deterministic World',
          description: "A long-horizon environment for memory, planning, and social interaction in autonomous agents.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/01_deterministic_world/";
            },},{id: "projects-rsd-15k",
          title: 'RSD-15K',
          description: "A large-scale, user-level annotated dataset for suicide-risk detection on social media.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/02_rsd15k/";
            },},{id: "projects-mdf-fof",
          title: 'MDF-FOF',
          description: "Multisource filtering and fusion for robust suicide-risk detection under label uncertainty.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/03_mdffof/";
            },},{id: "projects-graphsmileextension",
          title: 'GraphSmileExtension',
          description: "Multimodal emotion recognition with gated denoising, dynamic fusion, and graph reasoning.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/04_graphsmile/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Peter_Zheng_CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%68%65%6E%67%73%77%32%30%30%33%30%34@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/freeeast", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=zx4V94MAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0004-0501-7714", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/397/7564", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
