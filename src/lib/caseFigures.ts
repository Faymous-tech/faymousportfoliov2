// Generated from the case-study composites: one artifact per frame.
// Used only by the Visual explorations and More flows sections.
export type FigSpan = "full" | "half" | "third" | "quarter";
export type Fig = { src: string; w: number; h: number; span: FigSpan; caption: string; fit?: "contain" | "cover" | "strip"; sh?: number };

export const CASE_FIGURES: Record<string, { visual: Fig[]; flows: Fig[] }> = {
  "cleverfolks": {
    "visual": [
      {
        "src": "/images/cleverfolks/ve/01-wireframes.webp",
        "w": 2400,
        "h": 1016,
        "span": "full",
        "caption": "Low-fidelity wireframes: homepage, pricing and news layouts mapped before any visual design."
      },
      {
        "src": "/images/cleverfolks/ve/02-homepage-iterations.webp",
        "w": 1232,
        "h": 680,
        "span": "half",
        "caption": "Homepage hero, first iteration against the final direction."
      },
      {
        "src": "/images/cleverfolks/ve/03-brand-guide.webp",
        "w": 1240,
        "h": 680,
        "span": "half",
        "caption": "Mini brand guide: Inter type scale and the core colour palette."
      },
      {
        "src": "/images/cleverfolks/ve/04-nav-states.webp",
        "w": 1066,
        "h": 520,
        "span": "third",
        "caption": "Sidebar navigation: default, hover and active states."
      },
      {
        "src": "/images/cleverfolks/ve/05-toggle.webp",
        "w": 578,
        "h": 456,
        "span": "third",
        "caption": "Task / Recommendation toggle component."
      },
      {
        "src": "/images/cleverfolks/ve/06-icon-rail.webp",
        "w": 644,
        "h": 456,
        "span": "third",
        "caption": "Icon rail states across the product."
      }
    ],
    "flows": [
      {
        "src": "/images/cleverfolks/mf/01-homepage.webp",
        "w": 967,
        "h": 8000,
        "span": "half",
        "caption": "Homepage."
      },
      {
        "src": "/images/cleverfolks/mf/02-memory-lane.webp",
        "w": 2027,
        "h": 8000,
        "span": "half",
        "caption": "Memory Lane feature page."
      },
      {
        "src": "/images/cleverfolks/mf/03-blake.webp",
        "w": 1710,
        "h": 8000,
        "span": "half",
        "caption": "Personal character page for Blake, the AI business consultant."
      },
      {
        "src": "/images/cleverfolks/mf/03b-dash.webp",
        "w": 970,
        "h": 8000,
        "span": "half",
        "caption": "Personal character page for Dash, the AI data analyst."
      },
      {
        "src": "/images/cleverfolks/mf/04-cole.webp",
        "w": 818,
        "h": 1245,
        "span": "half",
        "caption": "Character comparison: Cole with Dash."
      },
      {
        "src": "/images/cleverfolks/mf/05-skyler.webp",
        "w": 816,
        "h": 1245,
        "span": "half",
        "caption": "Character comparison: Skyler with Dash."
      },
      {
        "src": "/images/cleverfolks/mf/06-mobile-pages.webp",
        "w": 4538,
        "h": 8000,
        "span": "full",
        "caption": "Responsive mobile pages: homepage, Memory Lane, Dash and pricing."
      },
      {
        "src": "/images/cleverfolks/mf/08-desktop-onboarding.webp",
        "w": 12858,
        "h": 3000,
        "span": "full",
        "caption": "Desktop onboarding: setting up Blake (top) and Vera (bottom).",
        "fit": "strip",
        "sh": 640
      },
      {
        "src": "/images/cleverfolks/mf/09-mobile-onboarding.webp",
        "w": 7102,
        "h": 3200,
        "span": "full",
        "caption": "Mobile onboarding: setting up Skyler (top) and Dash (bottom).",
        "fit": "strip",
        "sh": 640
      }
    ]
  },
  "nanaade": {
    "visual": [
      {
        "src": "/images/nanaade/ve/01-user-journeys.webp",
        "w": 1513,
        "h": 800,
        "span": "full",
        "caption": "User journeys: four user groups (jobseekers, employers, students and universities) on one platform."
      },
      {
        "src": "/images/nanaade/ve/02-wireframes.webp",
        "w": 3200,
        "h": 3238,
        "span": "full",
        "caption": "Low-fidelity wireframes: jobseeker and hirer homepages."
      },
      {
        "src": "/images/nanaade/ve/03-homepage-evolution.webp",
        "w": 3200,
        "h": 4713,
        "span": "full",
        "caption": "Homepage evolution: wireframe, high-fidelity iteration and final design."
      },
      {
        "src": "/images/nanaade/ve/03-mega-menus.webp",
        "w": 566,
        "h": 779,
        "span": "half",
        "caption": "Navigation mega-menu explorations for each user group."
      },
      {
        "src": "/images/nanaade/ve/05-section-explorations.webp",
        "w": 409,
        "h": 303,
        "span": "half",
        "caption": "High-fidelity section explorations."
      },
      {
        "src": "/images/nanaade/ve/06-style-guide.webp",
        "w": 1513,
        "h": 750,
        "span": "full",
        "caption": "Nanaade style guide: colour palette and Inter type system."
      }
    ],
    "flows": [
      {
        "src": "/images/nanaade/mf/01-in-context.webp",
        "w": 2400,
        "h": 3577,
        "span": "half",
        "caption": "Nanaade in context.",
        "fit": "cover"
      },
      {
        "src": "/images/nanaade/mf/02-home.webp",
        "w": 2160,
        "h": 9383,
        "span": "half",
        "caption": "Homepage."
      },
      {
        "src": "/images/nanaade/mf/03-jobseekers.webp",
        "w": 2160,
        "h": 8200,
        "span": "third",
        "caption": "Jobseekers page."
      },
      {
        "src": "/images/nanaade/mf/04-students.webp",
        "w": 2160,
        "h": 9037,
        "span": "third",
        "caption": "Students page."
      },
      {
        "src": "/images/nanaade/mf/05-employers.webp",
        "w": 1276,
        "h": 8000,
        "span": "third",
        "caption": "Employers page."
      },
      {
        "src": "/images/nanaade/mf/06-universities.webp",
        "w": 2160,
        "h": 8416,
        "span": "half",
        "caption": "Universities page."
      },
      {
        "src": "/images/nanaade/mf/07-about.webp",
        "w": 2160,
        "h": 6192,
        "span": "half",
        "caption": "About page."
      }
    ]
  },
  "dexcimal": {
    "visual": [
      {
        "src": "/images/dexcimal/ve/01-hero.webp",
        "w": 2400,
        "h": 1183,
        "span": "full",
        "caption": "Hero: homeownership in months, not decades."
      },
      {
        "src": "/images/dexcimal/ve/02-about.webp",
        "w": 2400,
        "h": 1025,
        "span": "half",
        "caption": "About and key numbers, with verification partners."
      },
      {
        "src": "/images/dexcimal/ve/03-listings.webp",
        "w": 2400,
        "h": 1197,
        "span": "half",
        "caption": "Mortgage-ready listings."
      },
      {
        "src": "/images/dexcimal/ve/04-financing.webp",
        "w": 2400,
        "h": 1033,
        "span": "full",
        "caption": "Why Dexcimal: four reasons financing works around the buyer."
      },
      {
        "src": "/images/dexcimal/ve/05-coverage.webp",
        "w": 2400,
        "h": 1412,
        "span": "half",
        "caption": "Coverage across Nigeria, with headline stats."
      },
      {
        "src": "/images/dexcimal/ve/06-how-it-works.webp",
        "w": 2400,
        "h": 1358,
        "span": "half",
        "caption": "How Dexcimal works, in five steps."
      },
      {
        "src": "/images/dexcimal/ve/07-calculator.webp",
        "w": 2400,
        "h": 1542,
        "span": "full",
        "caption": "Affordability calculator."
      },
      {
        "src": "/images/dexcimal/ve/08-recommended.webp",
        "w": 2400,
        "h": 1233,
        "span": "half",
        "caption": "Recommended homes."
      },
      {
        "src": "/images/dexcimal/ve/09-testimonials.webp",
        "w": 2400,
        "h": 1175,
        "span": "half",
        "caption": "Testimonials."
      },
      {
        "src": "/images/dexcimal/ve/10-faq.webp",
        "w": 2400,
        "h": 1092,
        "span": "half",
        "caption": "Frequently asked questions."
      },
      {
        "src": "/images/dexcimal/ve/11-cta-footer.webp",
        "w": 2400,
        "h": 1582,
        "span": "half",
        "caption": "Closing call to action and footer."
      }
    ],
    "flows": [
      {
        "src": "/images/dexcimal/mf/01-in-context.webp",
        "w": 1600,
        "h": 893,
        "span": "full",
        "caption": "Dexcimal in context.",
        "fit": "cover"
      },
      {
        "src": "/images/dexcimal/mf/02-signup.webp",
        "w": 1920,
        "h": 1440,
        "span": "half",
        "caption": "Sign-up screen."
      },
      {
        "src": "/images/dexcimal/mf/03-components.webp",
        "w": 837,
        "h": 566,
        "span": "half",
        "caption": "Component library."
      },
      {
        "src": "/images/dexcimal/mf/04-wf.webp",
        "w": 424,
        "h": 437,
        "span": "third",
        "caption": "Dashboard wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/05-wf.webp",
        "w": 425,
        "h": 437,
        "span": "third",
        "caption": "Property marketplace wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/06-wf.webp",
        "w": 425,
        "h": 480,
        "span": "third",
        "caption": "Property detail wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/07-wf.webp",
        "w": 687,
        "h": 220,
        "span": "third",
        "caption": "Reserve property and payment method modals.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/08-wf.webp",
        "w": 424,
        "h": 438,
        "span": "third",
        "caption": "Property overview, with ownership tabs.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/09-wf.webp",
        "w": 425,
        "h": 438,
        "span": "third",
        "caption": "Mortgage details wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/10-wf.webp",
        "w": 425,
        "h": 438,
        "span": "third",
        "caption": "Payment schedule wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/11-wf.webp",
        "w": 426,
        "h": 438,
        "span": "third",
        "caption": "Ownership summary and documents wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/12-wf.webp",
        "w": 425,
        "h": 438,
        "span": "third",
        "caption": "Payment history wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/13-wf.webp",
        "w": 424,
        "h": 399,
        "span": "third",
        "caption": "My portfolio wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/14-wf.webp",
        "w": 425,
        "h": 399,
        "span": "third",
        "caption": "Reservations wireframe.",
        "fit": "contain"
      },
      {
        "src": "/images/dexcimal/mf/15-wf.webp",
        "w": 468,
        "h": 194,
        "span": "third",
        "caption": "Complete purchase and payment modals.",
        "fit": "contain"
      }
    ]
  },
  "repmirror": {
    "visual": [
      {
        "src": "/images/repmirror/ve/01-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Welcome screen.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/ve/02-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Onboarding: train smarter with just your phone.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/ve/03-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Choosing the trainer voice.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/ve/04-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Exercise library, filtered by muscle group.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/ve/05-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Workout detail: Arm Beginner.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/ve/06-screen.webp",
        "w": 498,
        "h": 1070,
        "span": "third",
        "caption": "Live form tracking during a push-up.",
        "fit": "contain"
      }
    ],
    "flows": [
      {
        "src": "/images/repmirror/mf/01-in-context.webp",
        "w": 1500,
        "h": 1000,
        "span": "full",
        "caption": "Training at home with RepMirror.",
        "fit": "cover"
      },
      {
        "src": "/images/repmirror/mf/02-wf.webp",
        "w": 351,
        "h": 766,
        "span": "quarter",
        "caption": "Wireframe: splash screen.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/03-wf.webp",
        "w": 351,
        "h": 765,
        "span": "quarter",
        "caption": "Wireframe: goal selection.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/04-wf.webp",
        "w": 351,
        "h": 765,
        "span": "quarter",
        "caption": "Wireframe: equipment check.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/05-wf.webp",
        "w": 351,
        "h": 765,
        "span": "quarter",
        "caption": "Wireframe: trainer voice.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/06-wf.webp",
        "w": 351,
        "h": 765,
        "span": "quarter",
        "caption": "Wireframe: permissions.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/07-wf.webp",
        "w": 352,
        "h": 766,
        "span": "quarter",
        "caption": "Wireframe: account setup.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/08-wf.webp",
        "w": 351,
        "h": 765,
        "span": "quarter",
        "caption": "Wireframe: camera setup tips.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/09-wf.webp",
        "w": 351,
        "h": 791,
        "span": "quarter",
        "caption": "Wireframe: exercise library.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/10-wf.webp",
        "w": 351,
        "h": 764,
        "span": "quarter",
        "caption": "Wireframe: workout detail.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/11-wf.webp",
        "w": 350,
        "h": 764,
        "span": "quarter",
        "caption": "Wireframe: ready countdown.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/12-wf.webp",
        "w": 351,
        "h": 764,
        "span": "quarter",
        "caption": "Wireframe: exercise overview.",
        "fit": "contain"
      },
      {
        "src": "/images/repmirror/mf/13-wf.webp",
        "w": 352,
        "h": 766,
        "span": "quarter",
        "caption": "Wireframe: target muscles.",
        "fit": "contain"
      }
    ]
  },
  "addicto": {
    "visual": [
      {
        "src": "/images/addicto/ve/01-lookbook.webp",
        "w": 2400,
        "h": 726,
        "span": "full",
        "caption": "Lookbook direction: streetwear styling that set the visual tone for the store."
      }
    ],
    "flows": [
      {
        "src": "/images/addicto/mf/01-home.webp",
        "w": 318,
        "h": 958,
        "span": "third",
        "caption": "Homepage."
      },
      {
        "src": "/images/addicto/mf/02-home-alt.webp",
        "w": 318,
        "h": 1076,
        "span": "third",
        "caption": "Homepage, alternate direction."
      },
      {
        "src": "/images/addicto/mf/03-limited.webp",
        "w": 318,
        "h": 389,
        "span": "third",
        "caption": "Limited editions collection."
      },
      {
        "src": "/images/addicto/mf/04-nav.webp",
        "w": 317,
        "h": 142,
        "span": "third",
        "caption": "Extended navigation menu."
      },
      {
        "src": "/images/addicto/mf/05-checkout.webp",
        "w": 318,
        "h": 424,
        "span": "third",
        "caption": "Product page and checkout."
      },
      {
        "src": "/images/addicto/mf/06-in-store.webp",
        "w": 1341,
        "h": 2000,
        "span": "third",
        "caption": "Addicto in context.",
        "fit": "cover"
      }
    ]
  }
};
