window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([
 {
  "id": "prince2-foundation",
  "title": "PRINCE2 7 Foundation",
  "description": "Practice questions written from the PRINCE2 7 Foundation quick reference guide: principles, people, practices and processes.",
  "groups": [
   {
    "id": "concepts",
    "name": "Projects and PRINCE2"
   },
   {
    "id": "principles",
    "name": "Principles"
   },
   {
    "id": "people",
    "name": "People"
   },
   {
    "id": "practices",
    "name": "Practices"
   },
   {
    "id": "processes",
    "name": "Processes"
   }
  ],
  "topics": [
   {
    "id": "projects",
    "group": "concepts",
    "name": "Projects and their characteristics"
   },
   {
    "id": "performance",
    "group": "concepts",
    "name": "The seven aspects of project performance"
   },
   {
    "id": "method",
    "group": "concepts",
    "name": "Integrated elements, context and benefits of PRINCE2"
   },
   {
    "id": "principles",
    "group": "principles",
    "name": "The seven principles"
   },
   {
    "id": "people",
    "group": "people",
    "name": "People, change, teams and communication"
   },
   {
    "id": "business-case",
    "group": "practices",
    "name": "Business case"
   },
   {
    "id": "organizing-board",
    "group": "practices",
    "name": "Organizing: stakeholder groups and the project board"
   },
   {
    "id": "organizing-team",
    "group": "practices",
    "name": "Organizing: management levels and team roles"
   },
   {
    "id": "plans",
    "group": "practices",
    "name": "Plans"
   },
   {
    "id": "quality",
    "group": "practices",
    "name": "Quality"
   },
   {
    "id": "risk",
    "group": "practices",
    "name": "Risk"
   },
   {
    "id": "issues",
    "group": "practices",
    "name": "Issues"
   },
   {
    "id": "progress",
    "group": "practices",
    "name": "Progress"
   },
   {
    "id": "starting-up",
    "group": "processes",
    "name": "Starting up a project"
   },
   {
    "id": "directing",
    "group": "processes",
    "name": "Directing a project"
   },
   {
    "id": "initiating",
    "group": "processes",
    "name": "Initiating a project"
   },
   {
    "id": "controlling-stage",
    "group": "processes",
    "name": "Controlling a stage"
   },
   {
    "id": "product-delivery",
    "group": "processes",
    "name": "Managing product delivery"
   },
   {
    "id": "stage-boundary",
    "group": "processes",
    "name": "Managing a stage boundary"
   },
   {
    "id": "closing",
    "group": "processes",
    "name": "Closing a project"
   }
  ],
  "types": [
   {
    "id": "scenario",
    "label": "Scenario",
    "description": "apply the method to a project situation."
   },
   {
    "id": "theory",
    "label": "Theory",
    "description": "definitions, roles, products and terms."
   }
  ],
  "questions": [
   {
    "id": "projects-01",
    "topic": "projects",
    "type": "theory",
    "q": "How does PRINCE2 define a project?",
    "options": [
     "A temporary organization created to deliver one or more business products according to an agreed business case",
     "A permanent team that runs and improves business-as-usual operations",
     "Any piece of work that has a fixed budget and a deadline",
     "A collection of related programmes managed together to meet strategic objectives"
    ],
    "answer": 0,
    "hint": "Look for the definition that mentions both a time limit and a justification.",
    "why": [
     "Right: a project is temporary, delivers business products and is driven by an agreed business case.",
     "Running and improving day-to-day operations is business as usual, which has no planned end.",
     "A budget and deadline alone do not make a project; PRINCE2 also requires a temporary organization and a business case.",
     "A collection of programmes and projects describes a portfolio, not a single project."
    ],
    "explain": "Three ideas sit in the definition: temporary organization, business products and an agreed business case."
   },
   {
    "id": "projects-02",
    "topic": "projects",
    "type": "scenario",
    "q": "An IT department calls its helpdesk team 'the support project'. The team has no end date and will keep handling calls for as long as the systems are in use. Which project characteristic is missing?",
    "options": [
     "Change",
     "Temporary",
     "Unique",
     "Cross-functional"
    ],
    "answer": 1,
    "hint": "Ask yourself when this piece of work is expected to stop.",
    "why": [
     "Change is about introducing something new; the real gap here is that the work never ends.",
     "Right: a project ends once the change is in place; open-ended operational work is business as usual.",
     "Each call may differ, but uniqueness is not what separates this team from a project.",
     "The team may well be cross-functional; the missing feature is a planned end."
    ],
    "explain": "Work without a planned end is business as usual, not a project."
   },
   {
    "id": "projects-03",
    "topic": "projects",
    "type": "scenario",
    "q": "A project to introduce a new payroll system brings HR, finance and IT specialists together for eight months. Which characteristic of a project does this mainly illustrate?",
    "options": [
     "Unique",
     "Uncertainty",
     "Cross-functional",
     "Temporary"
    ],
    "answer": 2,
    "hint": "Focus on who is working together, not on how long.",
    "why": [
     "Uniqueness is about every project differing from others, not about the mix of skills.",
     "Uncertainty is about extra threats and opportunities, not about who is in the team.",
     "Right: people with different skills from different parts of the organization work together on a temporary basis.",
     "The eight months shows it is temporary, but the question highlights the mix of specialists."
    ],
    "explain": "Cross-functional means a temporary team of people with different skills, delivering a change that affects others outside the team."
   },
   {
    "id": "projects-04",
    "topic": "projects",
    "type": "scenario",
    "q": "A retailer has opened dozens of new stores using a proven pattern, yet each opening still runs into its own local differences. Which characteristic of a project does this reflect?",
    "options": [
     "Change",
     "Temporary",
     "Cross-functional",
     "Unique"
    ],
    "answer": 3,
    "hint": "Focus on what the 'local differences' say about each opening.",
    "why": [
     "Each opening does introduce change, but the point here is that no two openings are identical.",
     "Each opening is temporary, but that does not explain why each one differs.",
     "The teams may be cross-functional, but the scenario is about each project being different.",
     "Right: even with a familiar pattern, every project differs in some way."
    ],
    "explain": "Organizations can reuse a proven pattern for similar projects, but each project is still unique."
   },
   {
    "id": "projects-05",
    "topic": "projects",
    "type": "theory",
    "q": "Which characteristic means that a project brings more threats and opportunities than business as usual typically does?",
    "options": [
     "Uncertainty",
     "Unique",
     "Change",
     "Temporary"
    ],
    "answer": 0,
    "hint": "Threats and opportunities are another way of describing risk.",
    "why": [
     "Right: the other characteristics together introduce threats and opportunities beyond those of business as usual.",
     "Uniqueness contributes to the uncertainty, but it is not the characteristic that names it.",
     "Change is what a project introduces; the resulting threats and opportunities are the uncertainty.",
     "Being temporary is about having an end, not about extra threats and opportunities."
    ],
    "explain": "Projects are riskier than business as usual because they are temporary, unique, cross-functional and introduce change."
   },
   {
    "id": "projects-06",
    "topic": "projects",
    "type": "theory",
    "q": "Which characteristic describes projects as the means by which an organization introduces something new?",
    "options": [
     "Temporary",
     "Change",
     "Cross-functional",
     "Uncertainty"
    ],
    "answer": 1,
    "hint": "Think about why organizations start projects at all.",
    "why": [
     "Temporary describes the end of a project, not what it brings about.",
     "Right: projects are the vehicle for introducing change.",
     "Cross-functional describes the team, not the purpose.",
     "Uncertainty is a consequence of the change, not the change itself."
    ],
    "explain": "Projects exist to introduce change; business as usual keeps things running."
   },
   {
    "id": "projects-07",
    "topic": "projects",
    "type": "theory",
    "q": "According to PRINCE2, what happens once the desired change of a project has been implemented?",
    "options": [
     "The project team becomes a permanent department responsible for the new products",
     "The project board keeps meeting to manage the new operations",
     "Business as usual resumes in its new form and the need for the project is removed",
     "A new stage is added to maintain the products"
    ],
    "answer": 2,
    "hint": "Projects are temporary; consider what takes over afterwards.",
    "why": [
     "The temporary project team is disbanded; operations take over the products.",
     "The project board exists only for the project; it does not run operations afterwards.",
     "Right: the change is now part of business as usual, so the project ends.",
     "Maintenance is a business-as-usual activity, not an extra project stage."
    ],
    "explain": "A project ends when the change is in place and business as usual continues in its new form."
   },
   {
    "id": "projects-08",
    "topic": "projects",
    "type": "scenario",
    "q": "Which of these activities in an insurance company is a project rather than business as usual?",
    "options": [
     "Running the monthly payroll",
     "Answering customer calls in the contact centre",
     "Making the nightly system backups",
     "Replacing the claims system by a set date, justified by a business case"
    ],
    "answer": 3,
    "hint": "Look for the activity that has an end and introduces something new.",
    "why": [
     "Payroll is a repeating operational activity with no end.",
     "Handling customer calls is ongoing operational work.",
     "Backups are a routine operational task.",
     "Right: replacing the system is a temporary, unique change justified by a business case."
    ],
    "explain": "Repeating operational work is business as usual; a time-bound change with a business case is a project."
   },
   {
    "id": "projects-09",
    "topic": "projects",
    "type": "theory",
    "q": "In PRINCE2, what are the desired outputs that users specify and suppliers deliver called?",
    "options": [
     "Products",
     "Benefits",
     "Outcomes",
     "Work packages"
    ],
    "answer": 0,
    "hint": "One of the seven principles is named after them.",
    "why": [
     "Right: PRINCE2 calls outputs products, which is why one principle is 'focus on products'.",
     "Benefits are measurable improvements that result from outcomes, not the outputs themselves.",
     "Outcomes are the result of change in the real world, achieved by using the outputs.",
     "A work package is the set of information used to hand work to a team, not the output."
    ],
    "explain": "Users specify products, suppliers deliver them, and the business makes sure the investment stays justified."
   },
   {
    "id": "projects-10",
    "topic": "projects",
    "type": "scenario",
    "q": "A manager wants to start building a new app but nobody has agreed why it is worth doing. According to the PRINCE2 definition of a project, what should the products be delivered according to?",
    "options": [
     "A project plan",
     "An agreed business case",
     "A quality register",
     "A stage plan"
    ],
    "answer": 1,
    "hint": "The definition of a project ends with the 'why' of the project.",
    "why": [
     "A project plan says what, when and how, but the definition ties delivery to the justification.",
     "Right: a project delivers products according to an agreed business case.",
     "A quality register records quality activities; it does not justify the project.",
     "A stage plan details one stage; it is not part of the definition."
    ],
    "explain": "Without an agreed business case there is no justified PRINCE2 project."
   },
   {
    "id": "performance-01",
    "topic": "performance",
    "type": "theory",
    "q": "Which list gives the seven aspects of project performance to be managed?",
    "options": [
     "Benefits, costs, time, quality, scope, stakeholders and risk",
     "Costs, time, quality, scope, risk, issues and change",
     "Benefits, costs, time, quality, scope, sustainability and risk",
     "Benefits, costs, time, quality, scope, sustainability and communication"
    ],
    "answer": 2,
    "hint": "One aspect was added in PRINCE2 7 and concerns the environment.",
    "why": [
     "Stakeholders are important, but they are not one of the seven performance aspects.",
     "Issues and change are managed through the issues practice; they are not performance aspects.",
     "Right: benefits, costs, time, quality, scope, sustainability and risk.",
     "Communication is part of people in PRINCE2, not a performance aspect."
    ],
    "explain": "The seven aspects are also the areas for which tolerances are set: benefits, costs, time, quality, scope, sustainability and risk."
   },
   {
    "id": "performance-02",
    "topic": "performance",
    "type": "theory",
    "q": "Which aspect of project performance asks 'who are we doing it for?' and requires a clear view of what must be achieved to justify the investment?",
    "options": [
     "Scope",
     "Quality",
     "Time",
     "Benefits"
    ],
    "answer": 3,
    "hint": "Think about the reason the organization is paying for the project.",
    "why": [
     "Scope is about the products the plan must deliver, not who gains from them.",
     "Quality is about products being fit for purpose.",
     "Time is about when the project starts, delivers and finishes.",
     "Right: benefits are about the purpose of the project and what justifies its investment."
    ],
    "explain": "Benefits explain why the investment is worthwhile and who it is for."
   },
   {
    "id": "performance-03",
    "topic": "performance",
    "type": "scenario",
    "q": "A project finishes on time and under budget, but the delivered software crashes regularly and users cannot rely on it. Which aspect of project performance has failed?",
    "options": [
     "Quality",
     "Scope",
     "Costs",
     "Risk"
    ],
    "answer": 0,
    "hint": "The product exists, but is it fit for purpose?",
    "why": [
     "Right: what is delivered must be fit for purpose; finishing on time and budget does not make up for that.",
     "The software was delivered, so the products in scope exist; the problem is how well they work.",
     "The project came in under budget, so costs were not the problem.",
     "Risk is about uncertain events; this is an actual shortfall in the product."
    ],
    "explain": "Delivering on time and within budget is no consolation if the product does not work as specified."
   },
   {
    "id": "performance-04",
    "topic": "performance",
    "type": "scenario",
    "q": "The business sets targets for the energy use of a new data centre and for reducing travel emissions during the project work. Which aspect of project performance do these targets belong to?",
    "options": [
     "Quality",
     "Sustainability",
     "Benefits",
     "Scope"
    ],
    "answer": 1,
    "hint": "This aspect concerns the project's impact on its environment.",
    "why": [
     "Energy limits could appear in quality criteria, but the targets for project work and products are sustainability targets.",
     "Right: sustainability targets apply to both the project work and the products it delivers.",
     "Benefits are measurable improvements for the business, not limits on environmental impact.",
     "Scope is about which products the plan delivers."
    ],
    "explain": "Sustainability performance targets cover both how the project works and what it delivers."
   },
   {
    "id": "performance-05",
    "topic": "performance",
    "type": "theory",
    "q": "Which aspect of project performance is expressed as limits on a plan's aggregated risks?",
    "options": [
     "Costs",
     "Issues",
     "Risk",
     "Time"
    ],
    "answer": 2,
    "hint": "The answer has the same name as one of the practices.",
    "why": [
     "Costs is about over- or underspend against the budget.",
     "Issues are events that need management attention; they are not a performance aspect.",
     "Right: risk tolerance limits the plan's aggregated risks.",
     "Time is about delivering earlier or later than the target date."
    ],
    "explain": "Risk is the seventh performance aspect: how much aggregated risk a plan may carry."
   },
   {
    "id": "performance-06",
    "topic": "performance",
    "type": "scenario",
    "q": "The project board agrees that a 'nice to have' reporting module may be left out of the plan if needed, while the core modules must be delivered. Which aspect of performance is being controlled?",
    "options": [
     "Quality",
     "Benefits",
     "Time",
     "Scope"
    ],
    "answer": 3,
    "hint": "The decision is about which products are delivered.",
    "why": [
     "Quality is about how well a product meets its criteria, not whether it is delivered.",
     "Dropping the module may affect benefits, but the decision itself concerns products.",
     "Time may be the reason, but the variation agreed is in the products.",
     "Right: scope is the permissible variation of the plan's products."
    ],
    "explain": "Scope tolerance defines how much the plan's products may vary, for example optional products that can be dropped."
   },
   {
    "id": "performance-07",
    "topic": "performance",
    "type": "scenario",
    "q": "Exchange-rate changes may push supplier invoices above the agreed budget. Which aspect of project performance is directly affected?",
    "options": [
     "Costs",
     "Risk",
     "Time",
     "Benefits"
    ],
    "answer": 0,
    "hint": "Which aspect is about the project staying affordable?",
    "why": [
     "Right: costs covers over- and underspend against the budget; the project has to remain affordable.",
     "Exchange rates are a source of risk, but the aspect affected is the budget.",
     "Nothing in the scenario changes the dates.",
     "Benefits may be affected indirectly, but the direct effect is on costs."
    ],
    "explain": "Many factors can cause overspend or underspend; the costs aspect keeps the project affordable."
   },
   {
    "id": "performance-08",
    "topic": "performance",
    "type": "theory",
    "q": "Which aspect of project performance covers when the project starts, when key products are delivered and when it finishes?",
    "options": [
     "Scope",
     "Time",
     "Progress",
     "Plans"
    ],
    "answer": 1,
    "hint": "The answer is about dates.",
    "why": [
     "Scope is about which products are delivered, not when.",
     "Right: time covers the start, delivery of key products and finish.",
     "Progress is a practice that monitors performance against plans; it is not one of the seven aspects.",
     "Plans is a practice; plans contain the schedule, but 'plans' is not a performance aspect."
    ],
    "explain": "Time is one of the seven aspects and has its own tolerance: earlier or later than the target date."
   },
   {
    "id": "performance-09",
    "topic": "performance",
    "type": "theory",
    "q": "How are the seven aspects of project performance used to control a PRINCE2 project?",
    "options": [
     "They are only reviewed at project closure",
     "They are another name for the seven principles",
     "Tolerances can be set for each aspect, defining the limits of delegated authority",
     "They replace the need for a business case"
    ],
    "answer": 2,
    "hint": "Think about manage by exception.",
    "why": [
     "Performance is managed throughout the project, not only at the end.",
     "The principles are guiding obligations; the aspects are what is measured and controlled.",
     "Right: each aspect can have a tolerance, which sets how far a manager may deviate before escalating.",
     "The business case still justifies the project; benefits and costs feed into it."
    ],
    "explain": "The seven aspects become the seven tolerance areas used for manage by exception."
   },
   {
    "id": "performance-10",
    "topic": "performance",
    "type": "scenario",
    "q": "The project board accepts that the forecast annual savings may come in up to 10% above or below the figure in the business case. Which aspect of project performance is this tolerance for?",
    "options": [
     "Costs",
     "Scope",
     "Quality",
     "Benefits"
    ],
    "answer": 3,
    "hint": "Savings are a measurable improvement for the business.",
    "why": [
     "Costs is about project spending against budget, not the savings the products bring.",
     "Scope is about the plan's products, not the value they create.",
     "Quality is about meeting quality criteria.",
     "Right: benefits tolerance is how far realized or estimated benefits may be under- or over-delivered."
    ],
    "explain": "Benefits tolerance allows a degree of under- or over-delivery of benefits."
   },
   {
    "id": "method-01",
    "topic": "method",
    "type": "theory",
    "q": "What are the five integrated elements of PRINCE2?",
    "options": [
     "Principles, people, practices, processes and the project context",
     "Principles, practices, processes, products and plans",
     "Principles, themes, processes, tailoring and roles",
     "People, products, plans, progress and processes"
    ],
    "answer": 0,
    "hint": "In PRINCE2 7 people became an element of its own.",
    "why": [
     "Right: principles, people, practices and processes, applied within the project context.",
     "Products and plans matter, but they are not integrated elements; plans is one of the practices.",
     "Themes was the old name for practices, and tailoring is part of the principles and context.",
     "Products, plans and progress are not elements; plans and progress are practices."
    ],
    "explain": "The five integrated elements are principles, people, practices, processes and the project context."
   },
   {
    "id": "method-02",
    "topic": "method",
    "type": "theory",
    "q": "What role do the seven principles play in PRINCE2?",
    "options": [
     "They are optional suggestions applied only on large projects",
     "They are guiding obligations and good practices; unless all are applied, it is not a PRINCE2 project",
     "They are the activities needed to direct, manage and deliver a project",
     "They are aspects of project management applied throughout the lifecycle"
    ],
    "answer": 1,
    "hint": "Which element decides whether a project really is a PRINCE2 project?",
    "why": [
     "The principles are not optional and apply to every PRINCE2 project.",
     "Right: the principles are guiding obligations; all seven must be applied for a project to count as PRINCE2.",
     "Activities to direct, manage and deliver describe the processes.",
     "Aspects applied throughout the lifecycle describe the practices."
    ],
    "explain": "Practices and processes can be tailored, but all seven principles must be applied."
   },
   {
    "id": "method-03",
    "topic": "method",
    "type": "theory",
    "q": "Which integrated element describes aspects of project management that must be applied consistently and throughout the project lifecycle?",
    "options": [
     "Principles",
     "Processes",
     "Practices",
     "Project context"
    ],
    "answer": 2,
    "hint": "Business case, risk and quality are examples.",
    "why": [
     "Principles are guiding obligations, not aspects of project management to apply.",
     "Processes are sets of activities performed at particular times in the project.",
     "Right: the seven practices, such as business case, risk and quality, are applied throughout.",
     "The project context is the environment the method is applied in."
    ],
    "explain": "There are seven practices: business case, organizing, plans, quality, risk, issues and progress."
   },
   {
    "id": "method-04",
    "topic": "method",
    "type": "theory",
    "q": "Which integrated element provides the activities required to direct, manage and deliver a project?",
    "options": [
     "Practices",
     "Principles",
     "People",
     "Processes"
    ],
    "answer": 3,
    "hint": "Starting up a project and closing a project are examples.",
    "why": [
     "Practices are aspects applied throughout, not a step-by-step set of activities.",
     "Principles are guiding obligations, not activities.",
     "People covers those involved and their relationships.",
     "Right: the seven processes run from starting up to closing a project."
    ],
    "explain": "The processes are starting up, directing, initiating, controlling a stage, managing product delivery, managing a stage boundary and closing."
   },
   {
    "id": "method-05",
    "topic": "method",
    "type": "scenario",
    "q": "One organization applies PRINCE2 to a small internal agile project and to a large commercial contract with an external supplier, adapting it each time to the setting, delivery method and scale. Which integrated element covers these differences?",
    "options": [
     "Project context",
     "Processes",
     "People",
     "Benefits"
    ],
    "answer": 0,
    "hint": "This element describes the environment in which the method is used.",
    "why": [
     "Right: the project context includes the organizational and commercial setting, delivery method, sustainability requirements and scale.",
     "The processes are the activities; they are adapted because of the context, not the reverse.",
     "People are central, but the differences described are about the setting of the project.",
     "Benefits is a performance aspect, not an integrated element."
    ],
    "explain": "PRINCE2 can work in any context; the people involved apply the other elements so the method fits that context."
   },
   {
    "id": "method-06",
    "topic": "method",
    "type": "theory",
    "q": "Which integrated element is placed at the centre of the PRINCE2 method?",
    "options": [
     "Processes",
     "People",
     "Principles",
     "Practices"
    ],
    "answer": 1,
    "hint": "Projects deliver change that affects someone.",
    "why": [
     "The processes are the activities people carry out; they are not at the centre.",
     "Right: people are central; their needs, capabilities and relationships shape how the project is run.",
     "The principles are the foundation, but PRINCE2 7 puts people at the centre.",
     "The practices are applied by people; they are not at the centre."
    ],
    "explain": "PRINCE2 7 places people at the centre: the method is applied by people and affects people."
   },
   {
    "id": "method-07",
    "topic": "method",
    "type": "scenario",
    "q": "A construction company wants to use PRINCE2 together with its own engineering lifecycle for building projects. Which benefit of PRINCE2 makes this possible?",
    "options": [
     "Outcome-focused",
     "Common language and concepts",
     "Universal",
     "Proven"
    ],
    "answer": 2,
    "hint": "The benefit is about applying PRINCE2 to any kind of project.",
    "why": [
     "Outcome-focused is about keeping attention on business case objectives.",
     "A common vocabulary helps, but it is not about combining with industry models.",
     "Right: PRINCE2 can be applied to any project of any scale and used alongside specialist industry models.",
     "Proven refers to established practice and governance, not to combining with other models."
    ],
    "explain": "PRINCE2 is universal: it works for any project and alongside industry-specific models."
   },
   {
    "id": "method-08",
    "topic": "method",
    "type": "scenario",
    "q": "A customer and three suppliers from different countries struggle because each uses different words for the same project documents. Which benefit of adopting PRINCE2 addresses this?",
    "options": [
     "Flexible",
     "Proven",
     "Universal",
     "Common language and concepts"
    ],
    "answer": 3,
    "hint": "The problem is about vocabulary.",
    "why": [
     "Flexibility is about tailoring to the organizations involved, not about shared terms.",
     "Proven practice does not by itself give the parties shared terms.",
     "Universal is about applying PRINCE2 to any project.",
     "Right: PRINCE2 is widely recognized and gives all participants a common vocabulary."
    ],
    "explain": "A shared PRINCE2 vocabulary helps customers and suppliers understand each other."
   },
   {
    "id": "method-09",
    "topic": "method",
    "type": "theory",
    "q": "Which benefit of PRINCE2 ensures participants keep their attention on the viability of the project against its business case objectives?",
    "options": [
     "Outcome-focused",
     "Flexible",
     "Increased organizational maturity",
     "Part of an integrated suite of methods"
    ],
    "answer": 0,
    "hint": "The business case is about the results the organization wants.",
    "why": [
     "Right: PRINCE2 keeps participants focused on viability in relation to the business case objectives.",
     "Flexibility is about tailoring the method.",
     "Organizational maturity comes from learning and continual improvement.",
     "The integrated suite refers to working with programme, portfolio and risk management guidance."
    ],
    "explain": "Outcome focus links all project work to the objectives in the business case."
   },
   {
    "id": "method-10",
    "topic": "method",
    "type": "theory",
    "q": "Which statement about the organizational context of a PRINCE2 project is correct?",
    "options": [
     "PRINCE2 can only be used for projects that are part of a programme",
     "A project may be part of a programme or portfolio, or a standalone project reporting to business unit management",
     "PRINCE2 assumes a specific organizational structure with a project office",
     "A standalone project has no business management above the project board"
    ],
    "answer": 1,
    "hint": "PRINCE2 does not assume any particular organizational context.",
    "why": [
     "Projects do not need a programme; they can also stand alone.",
     "Right: a project can sit within a programme or portfolio, or report directly to the business unit's management.",
     "PRINCE2 does not assume any specific organizational context.",
     "Even a standalone project reports to the business unit's management structure."
    ],
    "explain": "PRINCE2 works whether a project is standalone or part of a programme or portfolio."
   },
   {
    "id": "principles-01",
    "topic": "principles",
    "type": "scenario",
    "q": "During the third stage, a competitor launches a product that makes the expected benefits unlikely. The project board decides to close the project early. Which principle are they applying?",
    "options": [
     "Manage by exception",
     "Learn from experience",
     "Ensure continued business justification",
     "Focus on products"
    ],
    "answer": 2,
    "hint": "Is the project still worth the investment?",
    "why": [
     "The board may hear about it through an exception, but the reason for stopping is the loss of justification.",
     "Lessons may be recorded, but they do not decide whether the project continues.",
     "Right: when the justification no longer holds, the project should be stopped.",
     "Focus on products is about defining and delivering products, not about whether to continue."
    ],
    "explain": "Business justification is checked throughout; a project that is no longer justified is stopped."
   },
   {
    "id": "principles-02",
    "topic": "principles",
    "type": "theory",
    "q": "What does the principle 'ensure continued business justification' require?",
    "options": [
     "The justification is checked once, when the project is started",
     "The project manager approves the business case",
     "The project is justified by the supplier's expected profit",
     "There is enough justification to start the project and to keep investing until it is complete; otherwise it stops"
    ],
    "answer": 3,
    "hint": "Note the word 'continued'.",
    "why": [
     "A single check at the start is not enough; justification must remain valid throughout.",
     "The executive, not the project manager, is responsible for the business case.",
     "The business case is about the investing organization, not a supplier's profit.",
     "Right: justification must warrant both the initial and the ongoing investment, or the project stops."
    ],
    "explain": "Business justification must be valid at the start and stay valid until the project is complete."
   },
   {
    "id": "principles-03",
    "topic": "principles",
    "type": "scenario",
    "q": "Before the project is initiated, the project manager reviews the lessons from three similar projects the company ran earlier. Which principle is being applied?",
    "options": [
     "Learn from experience",
     "Tailor to suit the project",
     "Manage by stages",
     "Define roles, responsibilities and relationships"
    ],
    "answer": 0,
    "hint": "Where do the insights come from?",
    "why": [
     "Right: the team seeks and uses lessons from prior projects.",
     "Lessons may influence tailoring, but reviewing past lessons is learning from experience.",
     "Manage by stages is about planning and controlling stage by stage.",
     "Defining roles is about the project management structure, not past lessons."
    ],
    "explain": "Learning from experience starts before the project, by looking at earlier projects."
   },
   {
    "id": "principles-04",
    "topic": "principles",
    "type": "theory",
    "q": "When does the principle 'learn from experience' apply?",
    "options": [
     "Only at closure, when the lessons report is written",
     "Throughout: using lessons from earlier projects, during the project and sharing them for future projects",
     "Only when an exception occurs",
     "Only when project assurance asks for it"
    ],
    "answer": 1,
    "hint": "Lessons are sought, recorded, applied and shared.",
    "why": [
     "Lessons are not only collected at the end; they are used from the start.",
     "Right: the team seeks, records and applies lessons throughout and shares them for others.",
     "Exceptions can produce lessons, but learning is continuous.",
     "Learning is the whole team's responsibility, not something triggered by assurance."
    ],
    "explain": "Learning from experience applies before, during and after the project."
   },
   {
    "id": "principles-05",
    "topic": "principles",
    "type": "scenario",
    "q": "The project board is set up with an executive, a senior user from the operations department and a senior supplier from the IT vendor. Which principle does this mainly show?",
    "options": [
     "Focus on products",
     "Manage by stages",
     "Define roles, responsibilities and relationships",
     "Tailor to suit the project"
    ],
    "answer": 2,
    "hint": "The board represents the business, user and supplier interests.",
    "why": [
     "Focus on products is about defining and delivering products.",
     "Manage by stages is about planning and controlling stage by stage.",
     "Right: agreed roles that engage business, user and supplier interests show this principle.",
     "Tailoring may shape the structure, but engaging all three interests is about defined roles."
    ],
    "explain": "A PRINCE2 project structure engages the business, user and supplier interests."
   },
   {
    "id": "principles-06",
    "topic": "principles",
    "type": "theory",
    "q": "Besides agreeing roles and responsibilities, what else does the principle 'define roles, responsibilities and relationships' expect of the project management team?",
    "options": [
     "Keeping supplier staff outside the project structure",
     "Letting roles emerge naturally during delivery",
     "Giving all responsibilities to the project manager",
     "Starting and building relationships with and between internal and external stakeholders"
    ],
    "answer": 3,
    "hint": "The principle's name has three parts.",
    "why": [
     "Suppliers are one of the three interests and belong in the structure.",
     "Roles are defined and agreed upfront, not left to emerge.",
     "Responsibilities are spread across the levels; the project manager does not hold them all.",
     "Right: the team builds relationships with and between internal and external stakeholders."
    ],
    "explain": "The principle covers roles, responsibilities and the relationships between stakeholders."
   },
   {
    "id": "principles-07",
    "topic": "principles",
    "type": "scenario",
    "q": "The project board authorizes only one stage at a time and decides at the end of each stage whether to commit to the next. Which principle is this?",
    "options": [
     "Manage by stages",
     "Manage by exception",
     "Focus on products",
     "Ensure continued business justification"
    ],
    "answer": 0,
    "hint": "The project is divided into management chunks.",
    "why": [
     "Right: the project is planned, monitored and controlled one stage at a time.",
     "Manage by exception is about tolerances and escalation.",
     "Focus on products is about defining and delivering products.",
     "Justification is checked at stage ends, but committing stage by stage is manage by stages."
    ],
    "explain": "Stages give the board control points where it decides whether to continue."
   },
   {
    "id": "principles-08",
    "topic": "principles",
    "type": "theory",
    "q": "Which statement reflects the principle 'manage by stages'?",
    "options": [
     "Every project has exactly three stages",
     "The project is planned, monitored and controlled stage by stage",
     "Management stages must match the technical delivery phases",
     "Each team manager decides on their own stages"
    ],
    "answer": 1,
    "hint": "The number of stages is not fixed.",
    "why": [
     "There must be at least two stages, but the number is not fixed at three.",
     "Right: planning, monitoring and control happen on a stage-by-stage basis.",
     "Management stages do not have to match technical phases.",
     "Stages are agreed with the project board, not decided by team managers."
    ],
    "explain": "Managing by stages gives control points; the number of stages depends on the project."
   },
   {
    "id": "principles-09",
    "topic": "principles",
    "type": "scenario",
    "q": "A supplier delay will push a stage two days late. The project manager handles it without involving the project board, because the stage has five days of time tolerance. Which principle allows this?",
    "options": [
     "Manage by stages",
     "Ensure continued business justification",
     "Manage by exception",
     "Define roles, responsibilities and relationships"
    ],
    "answer": 2,
    "hint": "The board only gets involved when a limit is forecast to be exceeded.",
    "why": [
     "Stages provide control points, but acting within tolerance is manage by exception.",
     "Two days within tolerance does not affect the business justification.",
     "Right: within the agreed tolerance the project manager acts without escalating.",
     "Roles define who decides, but the freedom to act within limits comes from manage by exception."
    ],
    "explain": "Tolerances define the limits within which each level can act without escalating."
   },
   {
    "id": "principles-10",
    "topic": "principles",
    "type": "theory",
    "q": "How does a PRINCE2 project apply the principle 'manage by exception'?",
    "options": [
     "By recording all exceptions only in the risk register",
     "By having the project board approve every decision",
     "By having the project board meet every week",
     "By setting limits of delegated authority through tolerances against plans"
    ],
    "answer": 3,
    "hint": "The answer is about limits of authority.",
    "why": [
     "Exceptions are escalated, not only recorded in the risk register.",
     "If the board approved every decision, nothing would be delegated.",
     "Frequent board meetings are the opposite of managing by exception.",
     "Right: tolerances define how far each level may deviate before escalating."
    ],
    "explain": "Managing by exception keeps the board free of routine decisions while it stays in control."
   },
   {
    "id": "principles-11",
    "topic": "principles",
    "type": "scenario",
    "q": "Before any work starts, the team agrees descriptions of each product with the users, including the quality the users expect. Which principle is being applied?",
    "options": [
     "Focus on products",
     "Tailor to suit the project",
     "Learn from experience",
     "Manage by stages"
    ],
    "answer": 0,
    "hint": "The team defines what will be delivered before doing the work.",
    "why": [
     "Right: the project defines its products and their quality expectations upfront.",
     "Tailoring adapts the method; it does not require describing products.",
     "Learning from experience is about lessons, not product definitions.",
     "Manage by stages is about stage-by-stage control."
    ],
    "explain": "Focusing on products means defining what is delivered, and to what quality, before doing the work."
   },
   {
    "id": "principles-12",
    "topic": "principles",
    "type": "theory",
    "q": "What does the principle 'focus on products' emphasize?",
    "options": [
     "Planning activities rather than outputs",
     "Defining and delivering products, especially their user quality expectations and requirements",
     "Delivering as many products as possible",
     "The supplier's technical preferences"
    ],
    "answer": 1,
    "hint": "Products and their quality expectations come first.",
    "why": [
     "PRINCE2 plans from products first; activities follow from them.",
     "Right: products and their quality expectations and requirements are defined and delivered.",
     "The aim is the right products, not the most products.",
     "Users define quality expectations; supplier preferences do not drive the products."
    ],
    "explain": "Clear product definitions reduce misunderstanding and scope creep."
   },
   {
    "id": "principles-13",
    "topic": "principles",
    "type": "scenario",
    "q": "For a small, low-risk project, the project manager also acts as team manager and uses short e-mail updates instead of formal reports. Which principle is being applied?",
    "options": [
     "Manage by exception",
     "Define roles, responsibilities and relationships",
     "Tailor to suit the project",
     "Focus on products"
    ],
    "answer": 2,
    "hint": "The method is being adapted to the project's size and risk.",
    "why": [
     "Manage by exception is about tolerances, not lighter reporting.",
     "Roles are combined, but the reason is adapting the method to the project.",
     "Right: the method is adapted to the project's size, complexity and risk.",
     "Focus on products is about defining and delivering products."
    ],
    "explain": "Tailoring keeps the method fit for the project; roles can be combined and reports made lighter."
   },
   {
    "id": "principles-14",
    "topic": "principles",
    "type": "theory",
    "q": "Which of these is a factor PRINCE2 names for tailoring the method to a project?",
    "options": [
     "The project manager's personal preferences",
     "How many principles to apply",
     "Whether an executive is needed",
     "The project's delivery method and the team's capability"
    ],
    "answer": 3,
    "hint": "Tailoring responds to the project environment.",
    "why": [
     "Tailoring follows the project's needs, not personal preference.",
     "All seven principles must always be applied; they cannot be tailored away.",
     "A PRINCE2 project always has exactly one executive.",
     "Right: environment, size, complexity, importance, delivery method, team capability and level of risk all shape tailoring."
    ],
    "explain": "Practices and processes are tailored, but the principles are never left out."
   },
   {
    "id": "people-01",
    "topic": "people",
    "type": "theory",
    "q": "In PRINCE2, who does 'people' cover?",
    "options": [
     "Those working on the project and the relationships between them, as well as those affected by it",
     "Only the members of the project management team",
     "Only the users of the project's products",
     "Only the external suppliers"
    ],
    "answer": 0,
    "hint": "Think wider than the project team.",
    "why": [
     "Right: people covers those working on the project, their relationships and those affected by it.",
     "The project management team is only part of the people involved.",
     "Users matter, but people also includes the team and others affected.",
     "Suppliers are one group among many."
    ],
    "explain": "How well a change lands depends on the team, their relationships and the people affected."
   },
   {
    "id": "people-02",
    "topic": "people",
    "type": "theory",
    "q": "How does PRINCE2 define a stakeholder?",
    "options": [
     "Only someone who has a formal role in the project",
     "Any individual, group or organization that can affect, be affected by, or believes it is affected by the project",
     "Only the users who will operate the products",
     "Only the customer who pays for the project"
    ],
    "answer": 1,
    "hint": "Perception counts too.",
    "why": [
     "Many stakeholders have no formal role.",
     "Right: anyone who can affect, is affected by, or believes they are affected by the project.",
     "Users are stakeholders, but so are many others.",
     "The paying customer is one stakeholder among many."
    ],
    "explain": "Stakeholders include anyone who perceives themselves to be affected, not just those formally involved."
   },
   {
    "id": "people-03",
    "topic": "people",
    "type": "scenario",
    "q": "A works council representative has no formal role in a reorganization project but strongly influences whether staff will accept the change. What does PRINCE2 suggest?",
    "options": [
     "Leave them out, because only formal roles are involved",
     "Involve them only after the project has closed",
     "Involve them, because key people affected by or critical to success should be involved even without a formal role",
     "Appoint them as project assurance so they can be involved"
    ],
    "answer": 2,
    "hint": "Not everyone who matters needs a seat in the project management team.",
    "why": [
     "PRINCE2 involves key people beyond those with formal roles.",
     "After closure is too late to influence acceptance of the change.",
     "Right: key people who are affected or critical to success are involved, with or without a formal role.",
     "Project assurance is a specific role; it is not needed to involve someone."
    ],
    "explain": "Projects involve both the formal project team and other key stakeholders."
   },
   {
    "id": "people-04",
    "topic": "people",
    "type": "theory",
    "q": "What is the term for the way an organization moves from its current state to the target state?",
    "options": [
     "Issue management",
     "Change control",
     "Progress management",
     "Change management"
    ],
    "answer": 3,
    "hint": "This needs effective leadership.",
    "why": [
     "Issue management handles events that need project management attention.",
     "Change control manages changes to the project baseline; it is part of the issues practice.",
     "Progress management compares actual and planned achievements.",
     "Right: change management is how the organization transitions to the target state."
    ],
    "explain": "Do not confuse change management (people moving to a new way of working) with change control (controlling changes to the baseline)."
   },
   {
    "id": "people-05",
    "topic": "people",
    "type": "theory",
    "q": "Which management product does PRINCE2 create and maintain to address leading successful change?",
    "options": [
     "Change management approach",
     "Quality management approach",
     "Risk management approach",
     "Benefits management approach"
    ],
    "answer": 0,
    "hint": "It has the same name as the transition it supports.",
    "why": [
     "Right: PRINCE2 addresses change through a change management approach.",
     "The quality management approach covers quality techniques, standards and responsibilities.",
     "The risk management approach covers how risks are managed.",
     "The benefits management approach makes sure outcomes are achieved and benefits confirmed."
    ],
    "explain": "The change management approach supports the move from the current to the target state."
   },
   {
    "id": "people-06",
    "topic": "people",
    "type": "scenario",
    "q": "A project manager wants to define how often and through which channels stakeholders receive updates, and how their feedback is collected. Where is this documented?",
    "options": [
     "Highlight report",
     "Communication management approach",
     "Change management approach",
     "Project brief"
    ],
    "answer": 1,
    "hint": "Communication should flow in both directions.",
    "why": [
     "A highlight report is one regular progress report to the board, not the plan for all communication.",
     "Right: the communication management approach sets out how and how often to communicate and gather feedback.",
     "The change management approach covers the transition to the target state.",
     "The project brief defines the project's starting point."
    ],
    "explain": "The communication management approach creates a controlled two-way flow of information."
   },
   {
    "id": "people-07",
    "topic": "people",
    "type": "scenario",
    "q": "A project manager from IT leads specialists from three departments, who still report to their own line managers. Why does PRINCE2 say such teams need a different style of leadership from established teams?",
    "options": [
     "Because project teams are always larger",
     "Because project managers have formal line authority over every team member",
     "Because the team is temporary and crosses organizational boundaries, which makes authority harder to exercise",
     "Because team members in projects need less motivation"
    ],
    "answer": 2,
    "hint": "Who do these specialists normally answer to?",
    "why": [
     "Project teams can be any size.",
     "Project managers often have no line authority over team members, which is the challenge.",
     "Right: a temporary leader across organizational boundaries cannot rely on line authority.",
     "Motivation matters at least as much in temporary teams."
    ],
    "explain": "Temporary, cross-boundary teams need leadership that does not rely on formal line authority."
   },
   {
    "id": "people-08",
    "topic": "people",
    "type": "scenario",
    "q": "A hybrid project team with members in three countries feels disconnected, and misunderstandings between cultures are growing. Which area of managing successful teams should the project manager focus on?",
    "options": [
     "Setting the change budget",
     "Raising an exception report",
     "Using product-based planning",
     "Cultural intelligence, team building and social cohesion"
    ],
    "answer": 3,
    "hint": "The problem concerns how people work together.",
    "why": [
     "A change budget funds changes to the baseline; it does not help team cohesion.",
     "There is no forecast breach of tolerance to escalate.",
     "Product-based planning defines products, not team relationships.",
     "Right: working across cultures and building cohesion in hybrid teams are part of managing successful teams."
    ],
    "explain": "Managing teams includes cultural intelligence, competencies, team building and cohesion in co-located, virtual or hybrid teams."
   },
   {
    "id": "people-09",
    "topic": "people",
    "type": "theory",
    "q": "Which three interests are represented in every PRINCE2 project?",
    "options": [
     "Business, user and supplier",
     "Sponsor, customer and staff",
     "Executive, project manager and team manager",
     "Programme, portfolio and project"
    ],
    "answer": 0,
    "hint": "The project board represents them.",
    "why": [
     "Right: the business, user and supplier interests must all be represented.",
     "These are not the PRINCE2 categories of stakeholders.",
     "These are roles, not the three interests.",
     "These are levels of an organization's change structure."
    ],
    "explain": "Business, user and supplier interests are represented by the executive, senior user and senior supplier."
   },
   {
    "id": "people-10",
    "topic": "people",
    "type": "theory",
    "q": "Why does PRINCE2 treat communication as important within people?",
    "options": [
     "It replaces the need for progress reports",
     "It avoids misconceptions and unnecessary barriers when implementing change",
     "It is only needed with external suppliers",
     "It is the sole responsibility of project assurance"
    ],
    "answer": 1,
    "hint": "What goes wrong when people do not understand a change?",
    "why": [
     "Communication is wider than progress reporting, and the reports are still needed.",
     "Right: good communication avoids misconceptions and barriers to the change.",
     "Communication covers the whole project ecosystem, not only suppliers.",
     "Communication involves the whole project management team, not only assurance."
    ],
    "explain": "Communication supports alignment and engagement; how it works depends on co-located, remote or hybrid teams."
   },
   {
    "id": "business-case-01",
    "topic": "business-case",
    "type": "theory",
    "q": "What is the purpose of the business case practice?",
    "options": [
     "To define who is accountable and responsible for what in the project",
     "To establish mechanisms to judge whether the project is, and remains, desirable, viable and achievable",
     "To collect and assess issues and control changes to the project baseline",
     "To compare actual achievements against those planned"
    ],
    "answer": 1,
    "hint": "Think about the practice that answers the question 'why are we doing this project?'.",
    "why": [
     "That is the purpose of the organizing practice (the 'who').",
     "Right: the business case practice supports decisions about continued investment by checking that the project is still desirable, viable and achievable.",
     "That is the purpose of the issues practice.",
     "That is part of the purpose of the progress practice."
    ],
    "explain": "The business case practice gives the project board the means to decide whether continued investment in the project is justified."
   },
   {
    "id": "business-case-02",
    "topic": "business-case",
    "type": "theory",
    "q": "Which term describes the measurable improvement resulting from an outcome, perceived as an advantage by the investing organization?",
    "options": [
     "Output",
     "Capability",
     "Outcome",
     "Benefit"
    ],
    "answer": 3,
    "hint": "This is the term the business case ultimately tries to justify the investment with.",
    "why": [
     "An output is the tangible or intangible deliverable of an activity, not the improvement it leads to.",
     "A capability is the completed set of outputs needed to deliver an outcome.",
     "An outcome is the result of change, such as changed behaviour; the benefit is the measurable improvement that follows from it.",
     "Right: a benefit is the measurable improvement from an outcome that the investing organization sees as an advantage."
    ],
    "explain": "Outputs enable outcomes, and outcomes lead to measurable benefits (or dis-benefits)."
   },
   {
    "id": "business-case-03",
    "topic": "business-case",
    "type": "scenario",
    "q": "A project delivers a new online booking system. As a result, customers now book appointments online instead of phoning the office. In PRINCE2 terms, what is the change in how customers book?",
    "options": [
     "An outcome",
     "An output",
     "A benefit",
     "A capability"
    ],
    "answer": 0,
    "hint": "Is this the deliverable itself, the changed real-world behaviour, or a measurable improvement?",
    "why": [
     "Right: an outcome is the result of change, normally affecting real-world behaviour, such as customers booking online.",
     "The output is the booking system itself, the deliverable of the project's activities.",
     "A benefit would be a measurable improvement, such as fewer phone calls or lower handling costs.",
     "A capability is the completed set of outputs needed to deliver an outcome, not the changed behaviour."
    ],
    "explain": "The system is the output, the changed booking behaviour is the outcome, and measurable improvements such as lower costs are the benefits."
   },
   {
    "id": "business-case-04",
    "topic": "business-case",
    "type": "scenario",
    "q": "After a new warehouse system goes live, staff overtime rises by 10% during the first year, which the organization sees as a negative result. What is this in PRINCE2 terms?",
    "options": [
     "A risk",
     "An issue",
     "A dis-benefit",
     "An off-specification"
    ],
    "answer": 2,
    "hint": "It is a measurable decline that results from an outcome of the project.",
    "why": [
     "A risk is an uncertain event; this decline has already happened as a result of the outcome.",
     "An issue is an event that needs project management consideration during the project; this is a measured negative result of the change.",
     "Right: a dis-benefit is a measurable decline resulting from an outcome that the investing organization perceives as negative.",
     "An off-specification is a product that will not meet its quality specifications."
    ],
    "explain": "Business cases include expected dis-benefits as well as benefits, so the decision weighs both."
   },
   {
    "id": "business-case-05",
    "topic": "business-case",
    "type": "theory",
    "q": "What is a capability in PRINCE2?",
    "options": [
     "A tangible or intangible deliverable of an activity",
     "The completed set of project outputs required to deliver an outcome",
     "The measurable outcomes that show progress against the organization's strategy",
     "The combined skills and experience of the project team"
    ],
    "answer": 1,
    "hint": "It sits between outputs and outcomes.",
    "why": [
     "That is the definition of an output.",
     "Right: a capability is the completed set of outputs that together make an outcome possible.",
     "That describes a business objective.",
     "In the business case practice, capability is about outputs, not about the skills of the people in the team."
    ],
    "explain": "Outputs combine into a capability, which is used to achieve outcomes and, in turn, benefits."
   },
   {
    "id": "business-case-06",
    "topic": "business-case",
    "type": "theory",
    "q": "What does the business case document?",
    "options": [
     "The project's products and the order in which they will be produced",
     "The quality techniques and standards to be applied",
     "The actions and controls that make sure sustainability targets are achieved",
     "The justification for the project, based on estimated costs against expected benefits, offset by associated risks"
    ],
    "answer": 3,
    "hint": "Think costs, benefits and risks.",
    "why": [
     "Products and their sequence are covered by plans, such as the product breakdown structure and product flow diagram.",
     "That is the quality management approach.",
     "That is the sustainability management approach.",
     "Right: the business case documents the business justification by weighing estimated costs against expected benefits, taking risks into account."
    ],
    "explain": "The business case is the basis for deciding whether the project is worth the investment, at the start and throughout."
   },
   {
    "id": "business-case-07",
    "topic": "business-case",
    "type": "scenario",
    "q": "The project board wants a document describing the management actions that will make sure the project's outcomes are achieved and its benefits are confirmed, including after the project has closed. Which management product is this?",
    "options": [
     "Benefits management approach",
     "Business case",
     "Project plan",
     "Quality management approach"
    ],
    "answer": 0,
    "hint": "Look for the product that plans how results will be measured, even beyond the end of the project.",
    "why": [
     "Right: the benefits management approach defines the actions to ensure outcomes are achieved and benefits are confirmed, also post-project.",
     "The business case documents the justification; it does not define how benefits will be measured and confirmed.",
     "The project plan shows the major products, timescales and costs, not the benefit reviews.",
     "The quality management approach covers quality techniques, standards and responsibilities."
    ],
    "explain": "Benefits are often realized after closure, so the benefits management approach plans reviews that continue beyond the project."
   },
   {
    "id": "business-case-08",
    "topic": "business-case",
    "type": "theory",
    "q": "When is the outline business case developed into the full business case?",
    "options": [
     "In the final delivery stage",
     "When the project is closed",
     "During the initiation stage",
     "Only after the first benefits have been confirmed"
    ],
    "answer": 2,
    "hint": "The full business case is needed before the project board authorizes the project.",
    "why": [
     "By the final stage the business case is maintained and updated, not developed for the first time.",
     "At closure the business case is used to review performance; it is not created then.",
     "Right: the outline business case from starting up a project is developed into the full business case during initiation, to support authorization of the project.",
     "Benefits are confirmed later; the full business case must exist before the project is authorized."
    ],
    "explain": "Outline business case before initiation, full business case during initiation, then maintained and updated in every delivery stage."
   },
   {
    "id": "business-case-09",
    "topic": "business-case",
    "type": "scenario",
    "q": "Halfway through stage 3, a competitor launches a cheaper product, and the expected benefits now fall far below the remaining costs. What should happen according to PRINCE2?",
    "options": [
     "The project continues, because it was authorized at initiation",
     "The project board should consider closing the project, because it is no longer justified",
     "The team manager should reduce the scope to save costs",
     "The finding is recorded as a lesson and reviewed when the project closes"
    ],
    "answer": 1,
    "hint": "Business justification is not checked only once.",
    "why": [
     "Authorization at initiation is not permanent: justification must continue throughout the project.",
     "Right: if the project is no longer desirable, viable and achievable, it should be stopped, which is a decision for the project board.",
     "A team manager has no authority to change scope to rescue the business case; this is a board decision.",
     "Waiting until closure wastes investment; the business case is reviewed throughout the project."
    ],
    "explain": "Under 'ensure continued business justification', a project that is no longer justified should be stopped."
   },
   {
    "id": "business-case-10",
    "topic": "business-case",
    "type": "scenario",
    "q": "Many benefits of a new CRM system will only appear a year after the project ends. How does PRINCE2 handle confirming benefits?",
    "options": [
     "Benefits are only confirmed during the initiation stage",
     "Benefits are only confirmed at the end of the final stage",
     "Benefits are confirmed before the project is authorized",
     "Benefits are confirmed during the project where possible, and after it has closed"
    ],
    "answer": 3,
    "hint": "Look at where benefit confirmation sits on the project lifecycle, including outside it.",
    "why": [
     "During initiation benefits are estimated, not yet realized.",
     "Some benefits can be confirmed earlier, and many only after the project, so the final stage is not the only moment.",
     "Before authorization benefits can only be forecast.",
     "Right: benefits are confirmed during delivery stages where possible, and post-project reviews confirm the rest."
    ],
    "explain": "The benefits management approach plans benefit reviews both during and after the project."
   },
   {
    "id": "organizing-board-01",
    "topic": "organizing-board",
    "type": "theory",
    "q": "Which three principal categories of stakeholders does PRINCE2 include in a project's governance and management arrangements?",
    "options": [
     "Sponsors, managers and employees",
     "Customers, regulators and suppliers",
     "Business, user and supplier",
     "Project board, project manager and team"
    ],
    "answer": 2,
    "hint": "Each of the three has its own seat on the project board.",
    "why": [
     "These are not PRINCE2's stakeholder categories.",
     "Regulators are not one of the three principal interests in PRINCE2.",
     "Right: PRINCE2 recognizes the business, user and supplier interests, represented by the executive, senior user and senior supplier.",
     "These are roles and levels of the project management team, not stakeholder categories."
    ],
    "explain": "Business, user and supplier interests must all be represented for a project to succeed."
   },
   {
    "id": "organizing-board-02",
    "topic": "organizing-board",
    "type": "theory",
    "q": "Who is the single point of accountability for the project?",
    "options": [
     "The executive",
     "The senior user",
     "The project manager",
     "The senior supplier"
    ],
    "answer": 0,
    "hint": "This role represents the business interest and owns the business case.",
    "why": [
     "Right: the executive is appointed by the business as the single point of accountability, and this accountability cannot be delegated.",
     "The senior user represents the users and is accountable for requirements and specifying benefits, not for the whole project.",
     "The project manager runs the project day-to-day on behalf of the board but is not ultimately accountable.",
     "The senior supplier is accountable for product quality from suppliers and technical integrity."
    ],
    "explain": "There is exactly one executive, who is ultimately accountable for the project's success."
   },
   {
    "id": "organizing-board-03",
    "topic": "organizing-board",
    "type": "scenario",
    "q": "To save costs on a small project, the business proposes that the executive also acts as the project manager. What does PRINCE2 say?",
    "options": [
     "This is fine, because roles can always be combined in small projects",
     "This is fine, if project assurance approves it",
     "This is fine, as long as the senior user agrees",
     "This is not allowed: the executive role cannot be combined with the project manager role"
    ],
    "answer": 3,
    "hint": "Some role combinations are allowed, but not this one.",
    "why": [
     "Many roles can be combined in small projects, but PRINCE2 explicitly excludes this combination.",
     "Project assurance cannot override this rule.",
     "Agreement from the senior user does not change the rule.",
     "Right: the executive cannot also be the project manager, so that direction and day-to-day management stay separate."
    ],
    "explain": "There can be only one executive, and that role cannot be combined with the project manager."
   },
   {
    "id": "organizing-board-04",
    "topic": "organizing-board",
    "type": "scenario",
    "q": "A project delivers a system that three different departments will use. How can the user interests be represented on the project board?",
    "options": [
     "Each department appoints its own executive",
     "More than one person can take the senior user role",
     "The project manager represents all users on the board",
     "Project support collects the users' views and represents them"
    ],
    "answer": 1,
    "hint": "Think about which board role may be held by several people.",
    "why": [
     "There can never be more than one executive.",
     "Right: depending on the scale of the user community, more than one person may represent users as senior user.",
     "The project manager is not a board member and does not represent the user interest.",
     "Project support provides administrative services; it does not represent users."
    ],
    "explain": "Senior user and senior supplier may be shared by several people; the executive is always one person."
   },
   {
    "id": "organizing-board-05",
    "topic": "organizing-board",
    "type": "theory",
    "q": "Who is accountable for the quality of the products delivered by the suppliers and for the technical integrity of the project?",
    "options": [
     "The senior user",
     "The executive",
     "The senior supplier",
     "The team manager"
    ],
    "answer": 2,
    "hint": "This role represents those who design, build and deliver the products.",
    "why": [
     "The senior user is accountable for capturing requirements and specifying benefits, not for supplier quality.",
     "The executive is accountable for the project as a whole and its business justification.",
     "Right: the senior supplier is accountable for the quality of suppliers' products and the project's technical integrity.",
     "A team manager delivers products to specification but is not accountable at board level."
    ],
    "explain": "The senior supplier also makes sure enough supplier people and resources stay committed to the project."
   },
   {
    "id": "organizing-board-06",
    "topic": "organizing-board",
    "type": "scenario",
    "q": "At the start of a project for a new HR portal, the project board divides its responsibilities. Which responsibility belongs to the senior user?",
    "options": [
     "Specifying the benefits and the approach to capturing user requirements",
     "Securing funding for the project",
     "Ensuring the technical integrity of the solution",
     "Managing the project's work day to day"
    ],
    "answer": 0,
    "hint": "The senior user speaks for the people who will use the products.",
    "why": [
     "Right: the senior user is accountable for how user requirements are captured and for specifying benefits aligned to the business case.",
     "Securing funding belongs to the executive.",
     "Technical integrity belongs to the senior supplier.",
     "Day-to-day management belongs to the project manager."
    ],
    "explain": "The senior user also shows the business that forecast benefits are on track and ensures handover and adoption of products."
   },
   {
    "id": "organizing-board-07",
    "topic": "organizing-board",
    "type": "theory",
    "q": "Who secures funding for the project and is responsible for the business case?",
    "options": [
     "The senior user",
     "The project manager",
     "The senior supplier",
     "The executive"
    ],
    "answer": 3,
    "hint": "This role represents the business interest.",
    "why": [
     "The senior user specifies benefits, but the business case and funding belong to the executive.",
     "The project manager may help prepare the business case, but is not responsible for it or for funding.",
     "The senior supplier commits supplier resources, not the project's funding.",
     "Right: the executive secures funding and is responsible for the business case and continued business justification."
    ],
    "explain": "The executive owns the business case and keeps the project aligned to the business strategy."
   },
   {
    "id": "organizing-board-08",
    "topic": "organizing-board",
    "type": "scenario",
    "q": "A new product will be handed over to a call-centre team when the project ends. Which project board role is responsible for the successful handover and adoption of the products into the business?",
    "options": [
     "The executive",
     "The senior user",
     "The senior supplier",
     "Project support"
    ],
    "answer": 1,
    "hint": "Who represents the people who will use the products after handover?",
    "why": [
     "The executive is accountable for the project overall, but handover and adoption sit with the user interest.",
     "Right: the senior user is responsible for successful handover and adoption of products into the business.",
     "The senior supplier delivers the products but does not own their adoption.",
     "Project support is not a board role and provides administrative services."
    ],
    "explain": "Benefits come from use, so the senior user makes sure products are adopted, not just delivered."
   },
   {
    "id": "organizing-board-09",
    "topic": "organizing-board",
    "type": "theory",
    "q": "What is the project board accountable for?",
    "options": [
     "Day-to-day management of the project within stage tolerances",
     "Delivering work packages within their agreed tolerances",
     "The success of the project, within the tolerances set by the business",
     "Setting the project tolerances for the business layer"
    ],
    "answer": 2,
    "hint": "The board sits between the business layer and the project manager.",
    "why": [
     "Day-to-day management is delegated to the project manager.",
     "Delivering work packages is the responsibility of team managers.",
     "Right: the project board is accountable to the business for the project's success and has authority within the project tolerances set by the business.",
     "It is the other way round: the business layer sets project tolerances for the board."
    ],
    "explain": "The project board directs the project and creates the right environment for it to succeed."
   },
   {
    "id": "organizing-board-10",
    "topic": "organizing-board",
    "type": "scenario",
    "q": "The project board meets at the start of the project to agree how it will work. Which of these tasks belongs to the board?",
    "options": [
     "Setting stage tolerances to enable management by exception",
     "Setting work package tolerances for the team managers",
     "Providing the project mandate and defining project-level tolerances",
     "Delivering products to the agreed specifications"
    ],
    "answer": 0,
    "hint": "Each level sets the tolerances for the level directly below it.",
    "why": [
     "Right: the project board sets stage tolerances for the project manager, so it only needs to step in on exceptions.",
     "Work package tolerances are set by the project manager.",
     "The mandate and project tolerances come from the business layer (the commissioning party).",
     "Delivering products is the responsibility of team managers and team members."
    ],
    "explain": "Business layer sets project tolerances, the board sets stage tolerances, the project manager sets work package tolerances."
   },
   {
    "id": "organizing-team-01",
    "topic": "organizing-team",
    "type": "theory",
    "q": "How many levels does the PRINCE2 project management structure have, and how many of them form the project management team?",
    "options": [
     "Three levels, all part of the project management team",
     "Four levels, three of which form the project management team",
     "Four levels, all part of the project management team",
     "Five levels, three of which form the project management team"
    ],
    "answer": 1,
    "hint": "One level sits outside the project.",
    "why": [
     "There are four levels, not three: the business layer is the extra one.",
     "Right: the business layer sits outside the project; directing, managing and delivering form the project management team.",
     "The business layer is not part of the project management team.",
     "PRINCE2 defines four levels, not five."
    ],
    "explain": "Business layer (outside), then directing (project board), managing (project manager) and delivering (team managers)."
   },
   {
    "id": "organizing-team-02",
    "topic": "organizing-team",
    "type": "theory",
    "q": "Which organizational level provides the project mandate, identifies the executive and defines the project-level tolerances?",
    "options": [
     "Directing",
     "Managing",
     "Delivering",
     "The business layer"
    ],
    "answer": 3,
    "hint": "This level commissions the project and sits outside it.",
    "why": [
     "Directing is the project board, which works within the tolerances it receives.",
     "Managing is the project manager, who works within stage tolerances.",
     "Delivering is the team managers and teams.",
     "Right: the commissioning party in the business layer provides the mandate, identifies the executive and sets project tolerances."
    ],
    "explain": "The business layer is the commissioning level above the project board."
   },
   {
    "id": "organizing-team-03",
    "topic": "organizing-team",
    "type": "scenario",
    "q": "A team manager delivers a set of products within agreed tolerances and sets the tolerances that team members work within. Which organizational level is this?",
    "options": [
     "Delivering",
     "Managing",
     "Directing",
     "The business layer"
    ],
    "answer": 0,
    "hint": "Which level produces the products?",
    "why": [
     "Right: team managers and members work at the delivering level, within constraints set by the project manager.",
     "Managing is the project manager's level.",
     "Directing is the project board's level.",
     "The business layer commissions the project and sits outside it."
    ],
    "explain": "The delivering level handles day-to-day decisions for its part of the work, within the project manager's constraints."
   },
   {
    "id": "organizing-team-04",
    "topic": "organizing-team",
    "type": "theory",
    "q": "Who sets the work package tolerances for team managers?",
    "options": [
     "The project board",
     "The executive",
     "The project manager",
     "Project assurance"
    ],
    "answer": 2,
    "hint": "Tolerances are set by the level directly above the one receiving them.",
    "why": [
     "The project board sets stage tolerances, not work package tolerances.",
     "The executive is part of the board, which sets stage tolerances.",
     "Right: the project manager sets work package tolerances and constraints for team managers.",
     "Project assurance checks the project independently; it does not set tolerances."
    ],
    "explain": "Work package tolerances are agreed between the project manager and the team manager."
   },
   {
    "id": "organizing-team-05",
    "topic": "organizing-team",
    "type": "scenario",
    "q": "A small project has no budget for a separate project office. Who may do the project support work?",
    "options": [
     "The executive, as part of their accountability",
     "The project manager, who can perform project support themselves",
     "Project assurance, because they are already independent",
     "Nobody; project support must always be a separate person"
    ],
    "answer": 1,
    "hint": "Project support is the project manager's responsibility.",
    "why": [
     "The executive directs the project; project support is not their role.",
     "Right: depending on scale and capacity, the project manager may perform the project support role or delegate it.",
     "Project support must be kept separate from project assurance to protect independence.",
     "Project support can be combined with the project manager role in smaller projects."
    ],
    "explain": "Project support is the project manager's responsibility; it can be done by them or delegated."
   },
   {
    "id": "organizing-team-06",
    "topic": "organizing-team",
    "type": "scenario",
    "q": "A project support officer is asked to also carry out project assurance on behalf of the executive. What does PRINCE2 say?",
    "options": [
     "This is allowed, as both roles report to the project manager",
     "This is allowed if the project is small",
     "This is allowed if the senior user agrees",
     "This should not happen: project support must be kept separate from project assurance"
    ],
    "answer": 3,
    "hint": "Assurance only works if it is independent.",
    "why": [
     "Project assurance is the board's responsibility and works independently of the project manager.",
     "Even on small projects the separation is kept.",
     "The senior user's agreement does not change the rule.",
     "Right: keeping project support separate from project assurance keeps the assurance independent."
    ],
    "explain": "Project assurance checks the project on behalf of the board, so it cannot also do the project manager's support work."
   },
   {
    "id": "organizing-team-07",
    "topic": "organizing-team",
    "type": "theory",
    "q": "Who is accountable for project assurance?",
    "options": [
     "The project board members, each for their own area of concern",
     "The project manager",
     "Project support",
     "The team managers"
    ],
    "answer": 0,
    "hint": "Assurance checks the project independently of the project manager.",
    "why": [
     "Right: each board member is accountable for assurance of their own interest (business, user or supplier), and the board decides how assurance is done.",
     "Assurance must be independent of the project manager, so it cannot be the project manager's accountability.",
     "Project support must be kept separate from project assurance.",
     "Team managers deliver products; they are not accountable for assurance."
    ],
    "explain": "Board members can appoint others to carry out assurance, but they stay accountable for it."
   },
   {
    "id": "organizing-team-08",
    "topic": "organizing-team",
    "type": "theory",
    "q": "What is a work breakdown structure?",
    "options": [
     "A hierarchy of all the products to be produced during a plan",
     "A diagram showing the sequence in which products are produced",
     "A hierarchy of all the work to be done, linking the product breakdown structure to the work packages",
     "A chart of the project management team and its reporting lines"
    ],
    "answer": 2,
    "hint": "It is about work, and it connects products to work packages.",
    "why": [
     "That is a product breakdown structure.",
     "That is a product flow diagram.",
     "Right: the work breakdown structure lists all work in a hierarchy and links the product breakdown structure with the work packages.",
     "That is the project management team structure."
    ],
    "explain": "Products come first in PRINCE2; the work breakdown structure then describes the work needed to produce them."
   },
   {
    "id": "organizing-team-09",
    "topic": "organizing-team",
    "type": "scenario",
    "q": "A newly appointed project manager asks what their responsibilities are. Which of these is one?",
    "options": [
     "Securing funding for the project",
     "Managing and delegating the work to team managers or team members",
     "Setting the stage tolerances",
     "Providing assurance to the board independently of the project manager"
    ],
    "answer": 1,
    "hint": "The project manager runs the project day to day on behalf of the board.",
    "why": [
     "Securing funding is the executive's responsibility.",
     "Right: the project manager manages and delegates the work to team managers or team members.",
     "Stage tolerances are set by the project board.",
     "Project assurance is independent of the project manager by definition."
    ],
    "explain": "The project manager also sets work package tolerances, manages relationships and looks after the team's safety and well-being."
   },
   {
    "id": "organizing-team-10",
    "topic": "organizing-team",
    "type": "theory",
    "q": "Which services does project support typically provide?",
    "options": [
     "Approving products on behalf of the senior user",
     "Setting stage tolerances for the project manager",
     "Independent checks of project performance for the board",
     "Administration, meeting facilitation, planning support and advice on project tools"
    ],
    "answer": 3,
    "hint": "Think of a project office.",
    "why": [
     "Approving products is a user responsibility, not a support service.",
     "Stage tolerances are set by the project board.",
     "Independent checks are project assurance, which must stay separate from support.",
     "Right: project support provides administrative and specialist services such as planning support, tool advice, and risk, issue and change management support."
    ],
    "explain": "Project support helps the project manager; it can be delegated to suppliers, groups in the business or team members."
   },
   {
    "id": "plans-01",
    "topic": "plans",
    "type": "theory",
    "q": "What is the purpose of the plans practice?",
    "options": [
     "To support communication and control by defining the products to be delivered and the means to deliver them",
     "To document the user's requirements and how they will be met",
     "To judge whether the project is desirable, viable and achievable",
     "To compare actual achievements with those planned"
    ],
    "answer": 0,
    "hint": "This practice covers the 'what', 'who', 'how', 'where', 'when' and 'how much'.",
    "why": [
     "Right: plans define what will be delivered and how, by whom, when and for how much, to satisfy the business case.",
     "That is the purpose of the quality practice.",
     "That is the purpose of the business case practice.",
     "That is part of the progress practice."
    ],
    "explain": "Plans describe the 'what', 'who', 'how', 'where', 'when' and 'how much'; the business case gives the 'why'."
   },
   {
    "id": "plans-02",
    "topic": "plans",
    "type": "theory",
    "q": "Which types of plan does PRINCE2 define?",
    "options": [
     "Project plan, stage plan, benefits plan and exception plan",
     "Project plan, team plan, risk plan and quality plan",
     "Project plan, stage plan, team plan and exception plan",
     "Programme plan, project plan, stage plan and work plan"
    ],
    "answer": 2,
    "hint": "Three levels of plan plus one that responds to a deviation.",
    "why": [
     "There is no benefits plan; benefits are covered by the benefits management approach.",
     "Risk and quality are covered by management approaches, not separate plan types.",
     "Right: PRINCE2 has the project plan, stage plan, team plan and exception plan.",
     "A programme plan sits outside the project, and 'work plan' is not a PRINCE2 plan type."
    ],
    "explain": "Project, stage and team plans form the levels of planning; an exception plan replaces a plan that is forecast to exceed tolerance."
   },
   {
    "id": "plans-03",
    "topic": "plans",
    "type": "scenario",
    "q": "A team manager wants a plan to organize and control their team's work while executing a work package. Which plan is this?",
    "options": [
     "A stage plan",
     "A team plan",
     "An exception plan",
     "The project plan"
    ],
    "answer": 1,
    "hint": "It is the lowest level of plan.",
    "why": [
     "The stage plan is the project manager's plan for controlling the whole stage.",
     "Right: a team plan is the basis for organizing and controlling a team's work on a work package.",
     "An exception plan responds to an exception; it is not for normal work package delivery.",
     "The project plan is a high-level plan for the whole project."
    ],
    "explain": "Team plans are produced by team managers for their work packages."
   },
   {
    "id": "plans-04",
    "topic": "plans",
    "type": "theory",
    "q": "Which statement about team plans is correct?",
    "options": [
     "They are mandatory for every work package",
     "They are approved by the business layer",
     "They replace the stage plan during delivery",
     "They are optional"
    ],
    "answer": 3,
    "hint": "Not every level of plan is required.",
    "why": [
     "Team plans are not mandatory in PRINCE2.",
     "The business layer does not approve team plans; they relate to work packages agreed with the project manager.",
     "The stage plan stays the basis for controlling the stage; team plans sit below it.",
     "Right: team plans are optional in PRINCE2."
    ],
    "explain": "Whether team plans are needed depends on the project's size and complexity and on the suppliers involved."
   },
   {
    "id": "plans-05",
    "topic": "plans",
    "type": "scenario",
    "q": "The project manager forecasts that the current stage will exceed its cost tolerance and sends an exception report. The project board asks how the project will respond within the stage. Which plan is produced?",
    "options": [
     "An exception plan",
     "A team plan",
     "The next stage plan",
     "A new project product description"
    ],
    "answer": 0,
    "hint": "This plan follows an exception report.",
    "why": [
     "Right: an exception plan follows an exception report and explains how the project will respond to the exception.",
     "A team plan is for a team's work package, not for responding to a stage exception.",
     "The next stage plan is prepared near the end of a stage, not in response to an exception in the current one.",
     "A project product description describes the project's main products; it is not a plan."
    ],
    "explain": "An approved exception plan replaces the plan that was forecast to exceed its tolerances."
   },
   {
    "id": "plans-06",
    "topic": "plans",
    "type": "theory",
    "q": "Which plan is the basis for project management control throughout a stage?",
    "options": [
     "The project plan",
     "A team plan",
     "The stage plan",
     "An exception plan"
    ],
    "answer": 2,
    "hint": "The project is managed stage by stage.",
    "why": [
     "The project plan is high-level and covers the whole project.",
     "Team plans organize a team's work on a work package.",
     "Right: the stage plan is a detailed plan used for day-to-day control throughout a stage.",
     "An exception plan only exists when there is an exception."
    ],
    "explain": "Detailed planning is done one stage at a time, as part of managing by stages."
   },
   {
    "id": "plans-07",
    "topic": "plans",
    "type": "theory",
    "q": "Which plan shows the major products of the project and when, how and at what cost they will be delivered?",
    "options": [
     "The stage plan",
     "The project plan",
     "A team plan",
     "The work package description"
    ],
    "answer": 1,
    "hint": "It is the high-level plan for the whole project.",
    "why": [
     "The stage plan is detailed and covers one stage only.",
     "Right: the project plan is a high-level plan of the major products, timescales and costs.",
     "A team plan covers one team's work package.",
     "A work package description passes work to a team; it is not a plan of the whole project."
    ],
    "explain": "The project plan is created during initiation and updated at each stage boundary."
   },
   {
    "id": "plans-08",
    "topic": "plans",
    "type": "theory",
    "q": "What is the starting point of PRINCE2's product-based planning?",
    "options": [
     "Estimating the effort for each activity",
     "Preparing the schedule",
     "Analysing the risks",
     "Defining and analysing the required products"
    ],
    "answer": 3,
    "hint": "The technique follows the 'focus on products' principle.",
    "why": [
     "Estimates are derived later from the product descriptions.",
     "The schedule is prepared after products, work packages and estimates.",
     "Risks are analysed during planning, but not as the starting point.",
     "Right: product-based planning starts by defining and analysing the products, then derives the other parts of the plan from them."
    ],
    "explain": "Planning steps: define and analyse products, organize work packages, analyse risks, estimate, schedule, budget, document the plan."
   },
   {
    "id": "plans-09",
    "topic": "plans",
    "type": "scenario",
    "q": "A project manager writes the project product description while planning. For which level of plan is this step done?",
    "options": [
     "Only for the project plan",
     "For every level of plan",
     "Only for team plans",
     "Only for exception plans"
    ],
    "answer": 0,
    "hint": "It describes the project's main product as a whole.",
    "why": [
     "Right: writing a project product description is done for the project plan only.",
     "The other analysis steps are repeated for every level, but the project product description is not.",
     "Team plans use product descriptions for their own products, not a project product description.",
     "Exception plans do not need a new project product description."
    ],
    "explain": "The product breakdown structure, product descriptions and product flow diagram are done for all levels of plan."
   },
   {
    "id": "plans-10",
    "topic": "plans",
    "type": "theory",
    "q": "In which order are the steps for defining and analysing products carried out?",
    "options": [
     "Create a product breakdown structure, write a project product description, create a product flow diagram, write product descriptions",
     "Write product descriptions, create a product flow diagram, create a product breakdown structure, write a project product description",
     "Write a project product description, create a product breakdown structure, write product descriptions, create a product flow diagram",
     "Write a project product description, create a product flow diagram, write product descriptions, create a product breakdown structure"
    ],
    "answer": 2,
    "hint": "Start with the whole, break it down, describe the parts, then sequence them.",
    "why": [
     "The project product description comes first, before the breakdown.",
     "This is roughly the reverse of the correct order.",
     "Right: describe the project's product, break it down, describe each product, then show the sequence in a product flow diagram.",
     "You need the breakdown before you can sequence the products in a flow diagram."
    ],
    "explain": "From whole to parts to sequence: project product description, product breakdown structure, product descriptions, product flow diagram."
   },
   {
    "id": "plans-11",
    "topic": "plans",
    "type": "scenario",
    "q": "A planner needs a hierarchy of all the products to be produced during a plan. What should they create?",
    "options": [
     "A work breakdown structure",
     "A product breakdown structure",
     "A product flow diagram",
     "A project product description"
    ],
    "answer": 1,
    "hint": "It is a hierarchy of products, not of work.",
    "why": [
     "A work breakdown structure is a hierarchy of work, linking products to work packages.",
     "Right: a product breakdown structure is a hierarchy of all the products produced during a plan.",
     "A product flow diagram shows the sequence of products, not a hierarchy.",
     "A project product description describes the main product and its acceptance criteria, not all products."
    ],
    "explain": "The product breakdown structure is the second step of analysing products, after the project product description."
   },
   {
    "id": "plans-12",
    "topic": "plans",
    "type": "theory",
    "q": "What does a project product description contain?",
    "options": [
     "A hierarchy of all the products to be produced",
     "The sequence in which the products will be developed",
     "The work to be handed over to a team manager",
     "The project's major products, including the user's quality expectations, acceptance criteria and acceptance methods"
    ],
    "answer": 3,
    "hint": "It describes what the project must deliver for the user to accept it.",
    "why": [
     "That is a product breakdown structure.",
     "That is a product flow diagram.",
     "That is a work package description.",
     "Right: the project product description covers the main products, the user's quality expectations, and the acceptance criteria and methods."
    ],
    "explain": "The project product description links planning to quality: it records what the user expects and will accept."
   },
   {
    "id": "quality-01",
    "topic": "quality",
    "type": "theory",
    "q": "What is the purpose of the quality practice in PRINCE2?",
    "options": [
     "To document the user's requirements of the project products and establish how they will be met",
     "To check that the project remains desirable, viable and achievable",
     "To identify, assess and control uncertainties that affect the project's objectives",
     "To compare actual achievements against those planned and control deviations"
    ],
    "answer": 0,
    "hint": "Think about what the practice is concerned with: the products and what users require of them.",
    "why": [
     "Right: the quality practice captures what users require of the products and sets up the means to meet those requirements.",
     "Checking desirability, viability and achievability is the purpose of the business case practice.",
     "Managing uncertainties that affect objectives is the purpose of the risk practice.",
     "Comparing actuals with plans and controlling deviations is the purpose of the progress practice."
    ],
    "explain": "Quality is about products: defining what the user requires of them and making sure those requirements are met."
   },
   {
    "id": "quality-02",
    "topic": "quality",
    "type": "theory",
    "q": "Which term describes a prioritized list of criteria that the project product must meet before the user will accept it?",
    "options": [
     "User's quality expectations",
     "Acceptance criteria",
     "Quality specifications",
     "Quality management approach"
    ],
    "answer": 1,
    "hint": "The answer is linked to the moment the user formally takes the product.",
    "why": [
     "User's quality expectations are a broader statement about the quality expected from the project product, not a prioritized acceptance list.",
     "Right: acceptance criteria are the prioritized, measurable conditions the project product must satisfy before the user accepts it.",
     "Quality specifications describe the quality measures and levels a product must meet during quality control.",
     "The quality management approach describes techniques, standards and responsibilities, not the user's acceptance list."
    ],
    "explain": "Acceptance criteria turn the user's expectations into a prioritized list that decides whether the project product will be accepted."
   },
   {
    "id": "quality-03",
    "topic": "quality",
    "type": "theory",
    "q": "What does the quality management approach describe?",
    "options": [
     "The record of all planned and completed quality activities",
     "The prioritized conditions under which the user will accept the project product",
     "The quality techniques and standards to apply and the roles and responsibilities for achieving the required quality",
     "The approved versions of products that are subject to change control"
    ],
    "answer": 2,
    "hint": "An 'approach' in PRINCE2 explains how something will be managed on the project.",
    "why": [
     "Recording planned and completed quality activities is the job of the quality register.",
     "The conditions for acceptance are the acceptance criteria.",
     "Right: the quality management approach sets out the techniques, standards and responsibilities for achieving the required quality.",
     "Approved versions of products under change control form the project baseline."
    ],
    "explain": "Each management approach describes how one aspect of the project is managed; for quality that means techniques, standards and responsibilities."
   },
   {
    "id": "quality-04",
    "topic": "quality",
    "type": "scenario",
    "q": "A corporate function that is independent of the project team performs planned reviews to give the business confidence that the products will meet their quality specifications. Which element of quality management is this?",
    "options": [
     "Quality planning",
     "Quality control",
     "Product acceptance",
     "Quality assurance"
    ],
    "answer": 3,
    "hint": "Look at who performs the activity and what it provides to the business.",
    "why": [
     "Quality planning captures the quality specifications and produces the product descriptions and quality management approach.",
     "Quality control is done within the project to check specific products against their specifications.",
     "Acceptance is the user agreeing that a product meets its acceptance criteria, not an independent review function.",
     "Right: quality assurance is a planned, systematic activity, usually independent of the project team, that provides confidence products will meet their specifications."
    ],
    "explain": "Quality control checks the products themselves; quality assurance gives independent confidence that the quality arrangements work."
   },
   {
    "id": "quality-05",
    "topic": "quality",
    "type": "scenario",
    "q": "A team inspects a finished training manual against the quality criteria in its product description and records any defects found. Which part of quality management are they carrying out?",
    "options": [
     "Quality control",
     "Quality assurance",
     "Quality planning",
     "Risk assessment"
    ],
    "answer": 0,
    "hint": "The activity checks a specific product against its own specification.",
    "why": [
     "Right: quality control monitors specific products to determine whether they comply with their standards and specifications.",
     "Quality assurance provides independent confidence in the arrangements; it is not the inspection of a single product by the team.",
     "Quality planning happens earlier, when quality specifications and product descriptions are written.",
     "Risk assessment prioritizes uncertain events; it does not check a finished product."
    ],
    "explain": "Inspecting, testing or reviewing a product against its product description is quality control."
   },
   {
    "id": "quality-06",
    "topic": "quality",
    "type": "scenario",
    "q": "During initiation the project manager and senior user agree how each product will be measured and write the product descriptions. Which element of quality management is this?",
    "options": [
     "Quality assurance",
     "Quality planning",
     "Quality control",
     "Product handover"
    ],
    "answer": 1,
    "hint": "The products don't exist yet; the work is about defining what good looks like.",
    "why": [
     "Quality assurance is an independent check that the quality arrangements give confidence; it does not write product descriptions.",
     "Right: quality planning captures the quality specifications and produces the product descriptions and quality management approach.",
     "Quality control checks products once they are being developed or delivered.",
     "Handover transfers finished products to the business; it is not about defining quality."
    ],
    "explain": "Quality planning comes first: you can only control quality once you have defined how it will be measured."
   },
   {
    "id": "quality-07",
    "topic": "quality",
    "type": "theory",
    "q": "In which management product are the user's quality expectations captured?",
    "options": [
     "Quality register",
     "Risk register",
     "Project product description",
     "Work package description"
    ],
    "answer": 2,
    "hint": "The expectations concern the project's main product as a whole.",
    "why": [
     "The quality register records quality activities, not the user's expectations.",
     "The risk register records identified risks.",
     "Right: the project product description includes the user's quality expectations, together with acceptance criteria and acceptance methods.",
     "A work package description passes specific work to a team; it does not hold the expectations for the whole project product."
    ],
    "explain": "The project product description describes the major products and holds the user's quality expectations and acceptance criteria."
   },
   {
    "id": "quality-08",
    "topic": "quality",
    "type": "theory",
    "q": "How does PRINCE2 define a requirement?",
    "options": [
     "An uncertain event that would affect the project's objectives",
     "A modification to an approved product in the project baseline",
     "The degree to which a product's characteristics fulfil expectations",
     "A need or expectation that is documented in an approved management product"
    ],
    "answer": 3,
    "hint": "A requirement only counts once it is written down somewhere that has been approved.",
    "why": [
     "An uncertain event affecting objectives is a risk.",
     "A modification to an approved baselined product is a change.",
     "The degree to which characteristics fulfil requirements is the definition of quality itself.",
     "Right: a requirement is a need or expectation documented in an approved management product."
    ],
    "explain": "Needs become requirements when they are documented in an approved management product, so they can be controlled."
   },
   {
    "id": "quality-09",
    "topic": "quality",
    "type": "theory",
    "q": "Which term describes the quality measures that will be applied during quality control and the levels the finished product must meet?",
    "options": [
     "Quality specifications",
     "Acceptance methods",
     "User's quality expectations",
     "Quality tolerance"
    ],
    "answer": 0,
    "hint": "This is what the people performing quality control check against.",
    "why": [
     "Right: quality specifications describe the quality measures applied by those performing quality control and the levels the product must reach.",
     "Acceptance methods describe how acceptance of the project product will be confirmed, not the measures for each product.",
     "User's quality expectations are a general statement of the quality expected, before it is turned into measurable specifications.",
     "Quality tolerance is the permitted variation from the agreed quality criteria, not the measures themselves."
    ],
    "explain": "Quality specifications make expectations measurable so quality control can test products against them."
   },
   {
    "id": "quality-10",
    "topic": "quality",
    "type": "scenario",
    "q": "A project board member asks where to find which quality reviews were planned for a product, when they took place and their results. Where should the project manager point them?",
    "options": [
     "The issue register",
     "The quality register",
     "The lessons log",
     "The benefits management approach"
    ],
    "answer": 1,
    "hint": "Look for the record that is kept as quality control activities are planned and carried out.",
    "why": [
     "The issue register records issues, such as requests for change and off-specifications, not the quality activity plan.",
     "Right: the quality register records the planned and completed quality control activities and their results.",
     "A lessons log records lessons learned, not the schedule and results of quality reviews.",
     "The benefits management approach covers how benefits will be measured and confirmed, not product quality reviews."
    ],
    "explain": "The quality register gives an auditable record of which quality activities were planned and what they found."
   },
   {
    "id": "risk-01",
    "topic": "risk",
    "type": "theory",
    "q": "What is the purpose of the risk practice?",
    "options": [
     "To collect and assess issues and control changes to the project's baseline",
     "To define the products to be delivered and the means to deliver them",
     "To identify, assess and control uncertainties that would affect the project's objectives",
     "To define the project's structure of accountability and responsibilities"
    ],
    "answer": 2,
    "hint": "Risks are about uncertainty: events that may or may not happen.",
    "why": [
     "Collecting issues and controlling baseline changes is the purpose of the issues practice.",
     "Defining products and the means to deliver them is the purpose of the plans practice.",
     "Right: the risk practice identifies, assesses and controls uncertainties, improving the project's ability to succeed.",
     "Defining the accountability structure is the purpose of the organizing practice."
    ],
    "explain": "The risk practice deals with uncertainty, both threats and opportunities, so the project is more likely to meet its objectives."
   },
   {
    "id": "risk-02",
    "topic": "risk",
    "type": "theory",
    "q": "According to PRINCE2, how is a risk measured?",
    "options": [
     "By the number of issues it has already caused",
     "By its cost to the project once it has occurred",
     "By how early it was recorded in the risk register",
     "By the combination of the probability of it occurring and the magnitude of its impact on objectives"
    ],
    "answer": 3,
    "hint": "Two independent factors are combined: how likely, and how bad or good.",
    "why": [
     "A risk is uncertain; counting issues it caused measures what has already happened, not the risk.",
     "Once something has occurred it is an issue, not a risk, so its actual cost does not measure the risk.",
     "When a risk was recorded says nothing about its size.",
     "Right: a risk is measured by combining the probability of the threat or opportunity occurring with the size of its impact on objectives."
    ],
    "explain": "Probability and impact together determine how significant a risk is."
   },
   {
    "id": "risk-03",
    "topic": "risk",
    "type": "theory",
    "q": "Which sequence matches the steps of the PRINCE2 technique for risk management?",
    "options": [
     "Identify, assess, plan, implement, with communicate running alongside",
     "Capture, assess, recommend, decide, implement",
     "Plan, do, check, act",
     "Assess, identify, implement, plan, with communicate at the end only"
    ],
    "answer": 0,
    "hint": "You can only assess what you have found, and only implement what you have planned.",
    "why": [
     "Right: risks are identified, assessed, planned and implemented, while communication about threats and opportunities happens throughout.",
     "Capture, assess, recommend, decide, implement is the PRINCE2 technique for issue management.",
     "Plan-do-check-act is the cycle behind the progress practice.",
     "Risks must be identified before they can be assessed, and communication is not limited to the end."
    ],
    "explain": "Remember the risk technique as identify, assess, plan, implement, with communicate as an ongoing step."
   },
   {
    "id": "risk-04",
    "topic": "risk",
    "type": "scenario",
    "q": "The risk owner for a supplier-delay risk asks a team manager to carry out the agreed action of placing a backup order. What is the team manager's role for this risk?",
    "options": [
     "Risk owner",
     "Risk action owner",
     "Senior supplier",
     "Project assurance"
    ],
    "answer": 1,
    "hint": "One person takes responsibility for the risk; another can be nominated to carry out a specific response.",
    "why": [
     "The risk owner is the person responsible for responding to the risk overall, and that is the person who asked.",
     "Right: the risk action owner (or risk actionee) is the nominated owner of an agreed action to respond to a risk.",
     "The senior supplier represents supplier interests on the project board; this is not a risk role.",
     "Project assurance independently checks the project on behalf of the board; it does not carry out risk actions."
    ],
    "explain": "The risk owner is responsible for the risk; a risk action owner carries out a specific agreed response."
   },
   {
    "id": "risk-05",
    "topic": "risk",
    "type": "scenario",
    "q": "Two risks have the same probability and impact, but one could occur next week and the other not for a year. Which risk characteristic separates them?",
    "options": [
     "Risk velocity",
     "Risk appetite",
     "Risk proximity",
     "Risk exposure"
    ],
    "answer": 2,
    "hint": "The difference is about when, not how fast or how big.",
    "why": [
     "Velocity is how quickly a risk would affect objectives once it occurs, not when it might occur.",
     "Risk appetite is how much risk the business is willing to take, not a property of one risk.",
     "Right: proximity is how near in time a risk might occur.",
     "Exposure is the degree to which an objective is at risk overall, not the timing of a single risk."
    ],
    "explain": "Proximity helps prioritize: a risk that may occur soon needs attention before one that is far away."
   },
   {
    "id": "risk-06",
    "topic": "risk",
    "type": "theory",
    "q": "What does risk velocity describe?",
    "options": [
     "How near in time a risk might occur",
     "How likely a risk is to occur",
     "How much money is set aside for risk responses",
     "How quickly a risk would affect objectives once it occurs"
    ],
    "answer": 3,
    "hint": "Velocity is about speed after the risk materializes.",
    "why": [
     "How near in time a risk might occur is its proximity.",
     "How likely a risk is to occur is its probability.",
     "Money set aside for risk responses is the risk budget.",
     "Right: velocity is how quickly a risk would have an impact on objectives should it occur."
    ],
    "explain": "Proximity is about when a risk might happen; velocity is about how fast it hits once it does."
   },
   {
    "id": "risk-07",
    "topic": "risk",
    "type": "scenario",
    "q": "The business states that it will accept moderate schedule risk on innovation projects but almost no risk to regulatory compliance. What is the business describing?",
    "options": [
     "Its risk appetite",
     "Its risk budget",
     "Its risk proximity",
     "Its risk register"
    ],
    "answer": 0,
    "hint": "This describes the organization's attitude, before any specific risk is assessed.",
    "why": [
     "Right: risk appetite is the amount and type of risk the business is willing to take in pursuit of its objectives.",
     "A risk budget is money set aside to fund risk responses, not a statement of attitude.",
     "Proximity is a property of an individual risk: how near in time it might occur.",
     "The risk register records identified risks, not the business's willingness to take risk."
    ],
    "explain": "Risk appetite sets how much and what kind of risk is acceptable; tolerances then make it measurable for each objective."
   },
   {
    "id": "risk-08",
    "topic": "risk",
    "type": "theory",
    "q": "What is a risk budget?",
    "options": [
     "The measurable threshold of tolerable outcomes for an objective at risk",
     "A sum of money to fund specific management responses to the project's threats and opportunities",
     "Money set aside to pay for requests for change",
     "The total cost of all risks that have occurred so far"
    ],
    "answer": 1,
    "hint": "It is used, for example, to pay for a contingent plan if a risk materializes.",
    "why": [
     "A measurable threshold of tolerable outcomes is the risk tolerance.",
     "Right: the risk budget funds specific responses to threats and opportunities, such as the cost of contingent plans.",
     "Money for changes is the change budget, which belongs to the issues practice.",
     "Risks that have occurred become issues; a risk budget is set aside in advance for responses."
    ],
    "explain": "Keep the risk budget (for risk responses) apart from the change budget (for authorized changes)."
   },
   {
    "id": "risk-09",
    "topic": "risk",
    "type": "scenario",
    "q": "To protect against the financial impact of equipment being damaged in transport, the project buys insurance. Which risk response is this?",
    "options": [
     "Avoid",
     "Accept",
     "Transfer",
     "Reduce"
    ],
    "answer": 2,
    "hint": "The damage could still happen; what changes is who bears the financial impact.",
    "why": [
     "Avoiding would remove the threat altogether, for example by not transporting the equipment at all.",
     "Accepting means taking the risk knowingly without action; buying insurance is an action.",
     "Right: transferring passes part of the financial impact to a third party, such as an insurer.",
     "Reducing would lower the probability or impact, for example with better packaging; insurance does neither."
    ],
    "explain": "Insurance is the classic transfer response: the threat remains but a third party takes the financial impact."
   },
   {
    "id": "risk-10",
    "topic": "risk",
    "type": "scenario",
    "q": "The team agrees a fallback arrangement with a second venue that will only be used if the main venue becomes unavailable. Which risk response is this?",
    "options": [
     "Share the risk",
     "Exploit an opportunity",
     "Reduce the threat",
     "Prepare contingent plans"
    ],
    "answer": 3,
    "hint": "Nothing changes now; the plan is only triggered if the risk occurs.",
    "why": [
     "Sharing splits gain and pain with another party, usually through a commercial arrangement.",
     "Exploiting applies to opportunities, not to a threat such as losing the venue.",
     "Reducing acts now to lower probability or impact; a fallback waits until the risk happens.",
     "Right: a contingent plan is prepared in advance and only executed if the risk materializes."
    ],
    "explain": "Contingent plans are a response decided now but executed only if the risk occurs; the risk budget can fund them."
   },
   {
    "id": "risk-11",
    "topic": "risk",
    "type": "theory",
    "q": "Which management product keeps a record of the identified risks related to the project, including their status and history?",
    "options": [
     "Risk register",
     "Issue register",
     "Risk management approach",
     "Daily log"
    ],
    "answer": 0,
    "hint": "In PRINCE2, a 'register' is a formal record of items that are tracked over time.",
    "why": [
     "Right: the risk register records identified risks with their status and history.",
     "The issue register records issues, which are events that have happened or require consideration now.",
     "The risk management approach describes how risk will be managed, not the individual risks.",
     "A daily log is the project manager's informal diary, not the formal record of risks."
    ],
    "explain": "The risk management approach says how risks are managed; the risk register holds the risks themselves."
   },
   {
    "id": "risk-12",
    "topic": "risk",
    "type": "theory",
    "q": "What is risk tolerance in PRINCE2?",
    "options": [
     "The amount of money set aside for risk responses",
     "A measurable threshold for the tolerable range of outcomes for an objective at risk, in the same units as that objective's performance",
     "How quickly a risk would affect the project once it occurs",
     "The project manager's personal willingness to accept risk"
    ],
    "answer": 1,
    "hint": "It turns attitude to risk into a measurable limit for each objective.",
    "why": [
     "Money set aside for risk responses is the risk budget.",
     "Right: risk tolerance is a measurable threshold for each objective at risk, expressed in the same units used to measure performance for that objective.",
     "How quickly a risk affects objectives is its velocity.",
     "Tolerance is set by the business and project board, not by the project manager's personal attitude."
    ],
    "explain": "Risk appetite is the attitude; risk tolerance makes it measurable for each objective."
   },
   {
    "id": "issues-01",
    "topic": "issues",
    "type": "theory",
    "q": "What is the purpose of the issues practice?",
    "options": [
     "To identify and assess uncertain events before they occur",
     "To report progress to the project board at agreed intervals",
     "To collect and assess issues and control changes to the project's baseline",
     "To record lessons for future projects"
    ],
    "answer": 2,
    "hint": "In PRINCE2 this practice also includes change control.",
    "why": [
     "Uncertain events that have not yet occurred are risks, handled by the risk practice.",
     "Regular reporting to the board belongs to the progress practice.",
     "Right: the issues practice collects and assesses issues and controls changes to the baseline.",
     "Recording lessons supports the principle of learning from experience; it is not the purpose of the issues practice."
    ],
    "explain": "In PRINCE2, issue management includes change control."
   },
   {
    "id": "issues-02",
    "topic": "issues",
    "type": "scenario",
    "q": "A supplier tells the team manager that a component already delivered will not meet its agreed quality specification. Which type of issue is this?",
    "options": [
     "Request for change",
     "Problem",
     "Business opportunity",
     "Off-specification"
    ],
    "answer": 3,
    "hint": "The product falls short of what was agreed for it.",
    "why": [
     "A request for change proposes changing the baseline; here nobody is asking to change the specification.",
     "A problem is an issue with an immediate negative impact; PRINCE2 has a more specific type for a product that misses its specification.",
     "A business opportunity is an unexpected positive consequence; this is a shortfall.",
     "Right: an off-specification is a product that does not, or will not, meet its quality specifications."
    ],
    "explain": "Off-specification means a product is (or is forecast to be) outside its agreed specification."
   },
   {
    "id": "issues-03",
    "topic": "issues",
    "type": "scenario",
    "q": "After the stage plan was approved, the senior user asks for an extra management report to be added to the already approved system specification. Which type of issue should the project manager record?",
    "options": [
     "Request for change",
     "Off-specification",
     "Concern",
     "Event external to the project"
    ],
    "answer": 0,
    "hint": "Someone wants to modify an approved product.",
    "why": [
     "Right: a request for change is a proposal for a change to the baseline, such as an approved specification.",
     "Off-specification is a product failing to meet its specification, not a request for something extra.",
     "A concern is an issue whose timing and impact still need to be assessed; this is a clear proposal to change the baseline.",
     "The request comes from the senior user inside the project, not from an event outside it."
    ],
    "explain": "Any proposal to modify an approved product in the baseline is a request for change and goes through change control."
   },
   {
    "id": "issues-04",
    "topic": "issues",
    "type": "scenario",
    "q": "The government announces new data protection rules that may affect how the project's system stores customer data. How should this be classified?",
    "options": [
     "Off-specification",
     "Event external to the project",
     "Request for change",
     "Business opportunity"
    ],
    "answer": 1,
    "hint": "Look at where the event comes from.",
    "why": [
     "No product has failed its specification; the rules are new.",
     "Right: an event outside the project that may affect it in some way is an issue of the type event external to the project.",
     "Nobody has yet proposed a specific change to the baseline; that might follow after assessment.",
     "A business opportunity is an unexpected positive consequence; this is a new constraint."
    ],
    "explain": "Events external to the project are captured as issues so their impact can be assessed."
   },
   {
    "id": "issues-05",
    "topic": "issues",
    "type": "scenario",
    "q": "The test environment fails and all testing has stopped today. Which type of issue is this?",
    "options": [
     "Concern",
     "Risk",
     "Problem",
     "Request for change"
    ],
    "answer": 2,
    "hint": "The impact is already happening and it is negative.",
    "why": [
     "A concern is an issue whose timing and impact still need assessing; here the impact is immediate and known.",
     "A risk is uncertain; this event has already happened.",
     "Right: a problem is an issue with an immediate and negative impact.",
     "Nobody is proposing to change the baseline; the environment has simply failed."
    ],
    "explain": "Something that has happened and is hurting the project now is a problem; something uncertain would be a risk."
   },
   {
    "id": "issues-06",
    "topic": "issues",
    "type": "scenario",
    "q": "While building a booking system, the team realizes that another department could reuse it, bringing unexpected savings for the organization. Which type of issue is this?",
    "options": [
     "Request for change",
     "Off-specification",
     "Problem",
     "Business opportunity"
    ],
    "answer": 3,
    "hint": "The consequence was not anticipated and it is positive.",
    "why": [
     "Nobody is proposing to modify the baseline yet.",
     "Nothing falls short of its specification.",
     "A problem has an immediate negative impact; this is positive.",
     "Right: a business opportunity is an issue representing unanticipated positive consequences for the project or user organization."
    ],
    "explain": "Issues are not only negative: unexpected positive consequences are captured as business opportunities."
   },
   {
    "id": "issues-07",
    "topic": "issues",
    "type": "theory",
    "q": "What is the order of the steps in the PRINCE2 technique for issue management?",
    "options": [
     "Capture, assess, recommend, decide, implement",
     "Identify, assess, plan, implement, communicate",
     "Assess, capture, decide, recommend, implement",
     "Capture, decide, assess, implement, recommend"
    ],
    "answer": 0,
    "hint": "A decision is only made after options have been recommended.",
    "why": [
     "Right: an issue is captured, assessed, options are recommended, a decision is made and then it is implemented.",
     "Identify, assess, plan, implement, communicate is the technique for risk management.",
     "An issue cannot be assessed before it is captured, and a decision needs a recommendation first.",
     "Deciding before assessing and recommending would make the decision uninformed."
    ],
    "explain": "Issue technique: capture, assess, recommend, decide, implement."
   },
   {
    "id": "issues-08",
    "topic": "issues",
    "type": "theory",
    "q": "What is the project baseline?",
    "options": [
     "The original business case approved at the start of the project",
     "The current approved versions of the management products and project products that are subject to change control",
     "The list of all issues raised during the project",
     "The tolerances set by the business layer"
    ],
    "answer": 1,
    "hint": "A change is defined as a modification to something in the baseline.",
    "why": [
     "The business case is one baselined product, and the baseline is the current approved version, not the original.",
     "Right: the baseline is the current approved versions of management and project products under change control.",
     "Issues are recorded in the issue register; the baseline is the set of approved products.",
     "Tolerances limit delegated authority; they are not the set of approved products."
    ],
    "explain": "A change in PRINCE2 is any modification to an approved product that forms part of the project baseline."
   },
   {
    "id": "issues-09",
    "topic": "issues",
    "type": "theory",
    "q": "What is a change budget?",
    "options": [
     "Money set aside to fund responses to threats and opportunities",
     "The project's total approved cost",
     "Money or authorized constraints set aside in a plan to cover changes, allocated by those with delegated authority",
     "The cost of fixing off-specifications found during quality control"
    ],
    "answer": 2,
    "hint": "It lets an authority approve changes without going back for more funding each time.",
    "why": [
     "Money for risk responses is the risk budget.",
     "The total approved cost is the budget for the whole project, not a sum reserved for changes.",
     "Right: a change budget is set aside to cover changes and is allocated by those with delegated authority.",
     "Off-specifications are one kind of issue; the change budget covers authorized changes in general, not just fixes."
    ],
    "explain": "The change budget funds authorized changes; the risk budget funds risk responses."
   },
   {
    "id": "issues-10",
    "topic": "issues",
    "type": "scenario",
    "q": "A request for change has been assessed and options recommended. Implementing it would take the stage beyond the project manager's delegated authority. What should happen at the decide step?",
    "options": [
     "The project manager approves it anyway because the senior user requested it",
     "The team manager decides because the team will do the work",
     "The change is rejected automatically",
     "The issue is escalated to the project board or change authority, which can approve, reject or ask for an exception plan"
    ],
    "answer": 3,
    "hint": "Decisions beyond someone's delegated authority go up a level.",
    "why": [
     "The project manager may only decide within their delegated authority, whoever made the request.",
     "Team managers work within work package tolerances and do not decide on changes to the stage.",
     "PRINCE2 does not reject changes automatically; the right authority decides on the merits.",
     "Right: at the decide step, issues beyond delegated authority are escalated; the board or change authority can approve, reject, ask for an exception plan or request more information."
    ],
    "explain": "Manage by exception: each level decides within its authority and escalates what goes beyond it."
   },
   {
    "id": "progress-01",
    "topic": "progress",
    "type": "theory",
    "q": "Which of these is a purpose of the progress practice?",
    "options": [
     "To monitor and compare actual achievements against those planned",
     "To define the project's management team structure",
     "To document the user's quality requirements",
     "To decide which products are needed and in what order"
    ],
    "answer": 0,
    "hint": "Progress is about comparing where you are with where you planned to be.",
    "why": [
     "Right: the progress practice compares actual against planned achievements, forecasts objectives and viability, and controls deviations causing an exception.",
     "Defining the management team structure is part of the organizing practice.",
     "Documenting quality requirements is the purpose of the quality practice.",
     "Deciding which products are needed and in what order is part of the plans practice."
    ],
    "explain": "Progress: monitor actuals against plans, forecast, and control deviations that cause exceptions."
   },
   {
    "id": "progress-02",
    "topic": "progress",
    "type": "theory",
    "q": "Which of these is a time-driven control?",
    "options": [
     "The end of a stage",
     "A highlight report to the project board",
     "The creation of an exception report",
     "The completion of the project initiation documentation"
    ],
    "answer": 1,
    "hint": "Time-driven controls happen at predefined, regular intervals.",
    "why": [
     "The end of a stage is an event-driven control.",
     "Right: highlight reports are produced at predefined intervals for the project board, so they are time-driven.",
     "An exception report is created when a specific event occurs: a forecast breach of tolerance.",
     "Completing the PID is an event that triggers a control, not a regular interval."
    ],
    "explain": "Highlight and checkpoint reports are time-driven; stage ends, exceptions and completion of the PID are event-driven."
   },
   {
    "id": "progress-03",
    "topic": "progress",
    "type": "scenario",
    "q": "The project board agrees to review the project when the organization closes its financial year. What kind of control is this?",
    "options": [
     "Time-driven control",
     "Quality control",
     "Event-driven control",
     "Change control"
    ],
    "answer": 2,
    "hint": "The review is triggered by something specific happening, not by a reporting cycle.",
    "why": [
     "Time-driven controls happen at predefined periodic intervals, such as weekly highlight reports.",
     "Quality control checks products against their specifications, not project progress.",
     "Right: event-driven controls occur when a specific event happens, including organizational events such as the end of the financial year.",
     "Change control handles modifications to the baseline, not progress reviews."
    ],
    "explain": "Event-driven controls are triggered by events like the end of a stage or the end of the financial year."
   },
   {
    "id": "progress-04",
    "topic": "progress",
    "type": "theory",
    "q": "What is an exception in PRINCE2?",
    "options": [
     "Any issue raised by a team manager",
     "A risk with a high probability",
     "A request to change the project baseline",
     "A situation where it can be forecast that there will be a deviation beyond agreed tolerance levels"
    ],
    "answer": 3,
    "hint": "It is about a forecast, before the limit is actually crossed.",
    "why": [
     "Many issues can be handled within tolerance; only those forecast to exceed tolerance are exceptions.",
     "A highly probable risk is still a risk; it becomes an exception only if tolerance is forecast to be exceeded.",
     "A request for change may or may not lead to an exception, depending on whether tolerances would be exceeded.",
     "Right: an exception is a forecast deviation beyond the tolerance levels agreed between two management levels."
    ],
    "explain": "Exceptions are raised on a forecast breach of tolerance, so the next level up can act in time."
   },
   {
    "id": "progress-05",
    "topic": "progress",
    "type": "scenario",
    "q": "The project board allows the project to finish up to two weeks after the target completion date without escalating. Which type of tolerance is this?",
    "options": [
     "Time",
     "Scope",
     "Risk",
     "Benefits"
    ],
    "answer": 0,
    "hint": "The limit is expressed in dates.",
    "why": [
     "Right: time tolerance is the degree to which the project may deliver earlier or later than the agreed target date.",
     "Scope tolerance is the permitted variation of the plan's products.",
     "Risk tolerance limits the plan's aggregated risks.",
     "Benefits tolerance is the permitted under- or over-delivery of benefits."
    ],
    "explain": "Each of the seven performance targets can have a tolerance; deadlines fall under time."
   },
   {
    "id": "progress-06",
    "topic": "progress",
    "type": "scenario",
    "q": "The project board agrees that two 'nice to have' reports may be dropped from the stage without escalation if needed. Which tolerance is being set?",
    "options": [
     "Quality",
     "Scope",
     "Costs",
     "Sustainability"
    ],
    "answer": 1,
    "hint": "The tolerance concerns which products are delivered, not how good they are.",
    "why": [
     "Quality tolerance is how much a product may vary from agreed quality criteria, not whether it is delivered.",
     "Right: scope tolerance is the permissible variation of the plan's products.",
     "Cost tolerance is the permitted overspend or underspend against the budget.",
     "Sustainability tolerance limits the agreed sustainability metrics."
    ],
    "explain": "Scope tolerance covers which products may be added or dropped; quality tolerance covers how well they meet their criteria."
   },
   {
    "id": "progress-07",
    "topic": "progress",
    "type": "theory",
    "q": "Who sets the project-level tolerances within which the project board works?",
    "options": [
     "The project manager",
     "The senior supplier",
     "The business layer",
     "Project assurance"
    ],
    "answer": 2,
    "hint": "Each level's tolerances are set by the level above it.",
    "why": [
     "The project manager sets work package tolerances for team managers.",
     "The senior supplier is a project board member and works within the project tolerances rather than setting them.",
     "Right: the commissioning business layer defines the project-level tolerances for the project board.",
     "Project assurance independently checks the project; it does not set tolerances."
    ],
    "explain": "Business layer sets project tolerances, the project board sets stage tolerances, and the project manager sets work package tolerances."
   },
   {
    "id": "progress-08",
    "topic": "progress",
    "type": "theory",
    "q": "Who sets the stage tolerances for the project manager?",
    "options": [
     "The business layer",
     "The team manager",
     "Project support",
     "The project board"
    ],
    "answer": 3,
    "hint": "Think one level above the project manager.",
    "why": [
     "The business layer sets project-level tolerances for the project board.",
     "The team manager works within work package tolerances set by the project manager.",
     "Project support provides administrative services and has no authority over tolerances.",
     "Right: the project board sets stage tolerances, enabling management by exception."
    ],
    "explain": "The project board delegates a stage to the project manager within stage tolerances."
   },
   {
    "id": "progress-09",
    "topic": "progress",
    "type": "scenario",
    "q": "A team manager is given a work package that may vary by 3 days and 2,000 euros without escalation. Who set these tolerances?",
    "options": [
     "The project manager",
     "The project board",
     "The executive alone",
     "The business layer"
    ],
    "answer": 0,
    "hint": "The work package description is agreed between the team manager and the person directly above them.",
    "why": [
     "Right: the project manager sets work package tolerances for team managers.",
     "The project board sets stage tolerances, not work package tolerances.",
     "The executive leads the project board but does not set work package tolerances.",
     "The business layer sets project-level tolerances."
    ],
    "explain": "Work package tolerances come from the project manager and are recorded in the work package description."
   },
   {
    "id": "progress-10",
    "topic": "progress",
    "type": "scenario",
    "q": "Every Friday a team manager sends the project manager a report on the status of their work package. What is this report?",
    "options": [
     "Highlight report",
     "Checkpoint report",
     "Exception report",
     "End stage report"
    ],
    "answer": 1,
    "hint": "Look at who sends it and to whom.",
    "why": [
     "Highlight reports go from the project manager to the project board.",
     "Right: checkpoint reports show work package progress, sent by the team manager to the project manager at an agreed frequency.",
     "An exception report is raised when tolerances are forecast to be exceeded, not on a weekly cycle.",
     "An end stage report is produced at the end of a stage, not weekly."
    ],
    "explain": "Checkpoint reports: team manager to project manager. Highlight reports: project manager to project board."
   },
   {
    "id": "progress-11",
    "topic": "progress",
    "type": "scenario",
    "q": "A project manager forecasts that the current stage will run three weeks beyond its time tolerance. Which report does the project manager use to tell the project board?",
    "options": [
     "Highlight report",
     "Checkpoint report",
     "Exception report",
     "Lessons report"
    ],
    "answer": 2,
    "hint": "Think about which report exists specifically for a forecast breach of tolerance, rather than for regular updates.",
    "why": [
     "A highlight report is the regular, time-driven summary to the board; a forecast tolerance breach needs its own escalation.",
     "A checkpoint report goes from a team manager to the project manager about a work package, not to the board.",
     "Right: when stage tolerance is forecast to be exceeded, the project manager raises an exception report so the board can decide.",
     "A lessons report records experience for later stages and projects; it does not escalate a deviation."
    ],
    "explain": "Creating an exception report is an event-driven control: the board then decides, possibly asking for an exception plan."
   },
   {
    "id": "progress-12",
    "topic": "progress",
    "type": "theory",
    "q": "Which overarching cycle is the progress practice based on?",
    "options": [
     "Identify-assess-plan-implement",
     "Capture-assess-recommend-decide-implement",
     "Initiate-deliver-close",
     "Plan-do-check-act"
    ],
    "answer": 3,
    "hint": "It is a well-known continuous-improvement cycle.",
    "why": [
     "Identify-assess-plan-implement belongs to the risk management technique.",
     "Capture-assess-recommend-decide-implement belongs to the issue management technique.",
     "Initiate-deliver-close is not a PRINCE2 cycle.",
     "Right: the progress practice is based on an overarching plan-do-check-act cycle."
    ],
    "explain": "Progress management follows plan-do-check-act: plan, deliver, compare against plan, then act on deviations."
   },
   {
    "id": "starting-up-01",
    "topic": "starting-up",
    "type": "scenario",
    "q": "The business layer has just handed over a project mandate for a new customer portal. Which PRINCE2 process is used first?",
    "options": [
     "Starting up a project",
     "Initiating a project",
     "Controlling a stage",
     "Managing a stage boundary"
    ],
    "answer": 0,
    "hint": "Think about what has to be in place before anyone decides to initiate the project.",
    "why": [
     "Right: the project mandate triggers starting up a project, which checks the prerequisites before initiation is authorized.",
     "Initiating a project only starts after the project board has authorized initiation, which follows starting up.",
     "Controlling a stage manages a delivery stage that has already been authorized; there is no stage yet.",
     "Managing a stage boundary is used at the end of a stage, not when a mandate first arrives."
    ],
    "explain": "A project mandate from the business layer triggers starting up a project, the pre-project process."
   },
   {
    "id": "starting-up-02",
    "topic": "starting-up",
    "type": "theory",
    "q": "Which question does the starting up a project process set out to answer?",
    "options": [
     "How will the products be delivered, and at what cost?",
     "Do we have a viable and worthwhile project?",
     "Is the current stage still within its tolerances?",
     "Has the project product been accepted by the users?"
    ],
    "answer": 1,
    "hint": "The process comes before any commitment to initiate the project.",
    "why": [
     "How and at what cost the products will be delivered is worked out in initiating a project.",
     "Right: starting up a project checks whether the project is viable and worthwhile before initiation is requested.",
     "Checking the stage against tolerances is part of controlling a stage.",
     "Confirming user acceptance of the project product is part of closing a project."
    ],
    "explain": "Starting up a project establishes the prerequisites for initiation by asking whether the project is viable and worthwhile."
   },
   {
    "id": "starting-up-03",
    "topic": "starting-up",
    "type": "scenario",
    "q": "Before the project is initiated, the executive wants the reasons for doing the project written down at a high level. Which product holds this justification during starting up?",
    "options": [
     "The full business case",
     "The project initiation documentation",
     "The outline business case",
     "The benefits management approach"
    ],
    "answer": 2,
    "hint": "The detailed version comes later; this is the early version.",
    "why": [
     "The full business case is prepared in initiating a project, after starting up.",
     "The project initiation documentation is assembled during initiation, not before it.",
     "Right: starting up a project documents the business justification for initiating in an outline business case.",
     "The benefits management approach describes how benefits will be measured and confirmed; it is not the justification itself."
    ],
    "explain": "Starting up produces the outline business case; initiating a project develops it into the full business case."
   },
   {
    "id": "starting-up-04",
    "topic": "starting-up",
    "type": "theory",
    "q": "Which product gives the project a commonly understood and well-defined starting point?",
    "options": [
     "The project mandate",
     "The stage plan for the first delivery stage",
     "The highlight report",
     "The project brief"
    ],
    "answer": 3,
    "hint": "It is assembled near the end of starting up a project.",
    "why": [
     "The project mandate triggers the project but is often brief and incomplete; it is the input, not the agreed starting point.",
     "A delivery stage plan is prepared later, at a stage boundary.",
     "A highlight report is a time-driven progress report during a stage.",
     "Right: the project brief, assembled in starting up, defines the scope and gives everyone a shared starting point."
    ],
    "explain": "The project brief turns the mandate into a well-defined starting point for initiating the project."
   },
   {
    "id": "starting-up-05",
    "topic": "starting-up",
    "type": "scenario",
    "q": "A mandate has arrived, but nobody is yet accountable for the project or available to do the start-up work. Which appointments does starting up a project make first?",
    "options": [
     "The executive and the project manager",
     "The team managers and team members",
     "Project support and the change authority",
     "The senior user and the quality reviewers"
    ],
    "answer": 0,
    "hint": "One role is accountable for the project; the other does the day-to-day work of starting it up.",
    "why": [
     "Right: the first activity appoints the executive, who is accountable, and the project manager, who carries out the rest of starting up.",
     "Team managers and members are needed for delivery work, which comes much later.",
     "Project support and any change authority are arranged as part of the wider project management team, not first.",
     "The senior user joins when the rest of the project management team is appointed, after the executive."
    ],
    "explain": "Starting up begins by appointing the executive and the project manager, who then appoint the rest of the team."
   },
   {
    "id": "starting-up-06",
    "topic": "starting-up",
    "type": "theory",
    "q": "According to the PRINCE2 process model, which management levels are involved in starting up a project?",
    "options": [
     "Only the business layer",
     "Both the directing and managing levels",
     "Only the delivering level",
     "Only the managing level, after the project board authorizes initiation"
    ],
    "answer": 1,
    "hint": "The executive is appointed in this process, and so is the project manager.",
    "why": [
     "The business layer provides the mandate and appoints the executive, but the process itself spans more than the business layer.",
     "Right: starting up a project is used by both the directing level (executive, project board) and the managing level (project manager).",
     "The delivering level (team managers) is not involved in starting up.",
     "Starting up happens before the board authorizes initiation, not after it."
    ],
    "explain": "Starting up a project is shared by the directing and managing levels, before the project formally exists."
   },
   {
    "id": "starting-up-07",
    "topic": "starting-up",
    "type": "scenario",
    "q": "Before requesting initiation, a project manager looks at lessons from similar earlier projects in the organization. Which activity is this?",
    "options": [
     "Evaluate the project, in closing a project",
     "Capture issues and risks, in controlling a stage",
     "Assess previous lessons, in starting up a project",
     "Give ongoing direction, in directing a project"
    ],
    "answer": 2,
    "hint": "It happens before the project is initiated, so look for the pre-project process.",
    "why": [
     "Evaluating the project happens at closure and records lessons for future projects; it does not look back before initiation.",
     "Capturing issues and risks is done during a stage, not before initiation.",
     "Right: starting up a project includes assessing previous lessons, applying the learn from experience principle from the start.",
     "Giving ongoing direction is a project board activity during the project."
    ],
    "explain": "Learning from experience starts in starting up a project, where lessons from earlier projects are assessed."
   },
   {
    "id": "starting-up-08",
    "topic": "starting-up",
    "type": "theory",
    "q": "Which plan is prepared during starting up a project?",
    "options": [
     "The project plan",
     "An exception plan",
     "A team plan",
     "The stage plan for the initiation stage"
    ],
    "answer": 3,
    "hint": "The project board needs to know what the next piece of work will involve before authorizing it.",
    "why": [
     "The project plan is prepared in initiating a project.",
     "Exception plans respond to an exception and are prepared in managing a stage boundary.",
     "Team plans are optional and are produced by team managers for work packages.",
     "Right: starting up a project ends by planning the initiation stage, documented in a stage plan."
    ],
    "explain": "Starting up plans the initiation stage so the board can decide whether to authorize it."
   },
   {
    "id": "starting-up-09",
    "topic": "starting-up",
    "type": "scenario",
    "q": "A director says starting up a project is simply the first stage of the project. Which statement is correct?",
    "options": [
     "Starting up happens before the decision to start the project; the first stage is the initiation stage",
     "Starting up is the first delivery stage and produces specialist products",
     "Starting up is part of the initiation stage and is covered by its stage plan",
     "Starting up is run by team managers before the project board is appointed"
    ],
    "answer": 0,
    "hint": "Consider when the decision to start the project is actually taken.",
    "why": [
     "Right: starting up is pre-project; the explicit decision to start comes afterwards, and initiation is the first stage.",
     "Starting up produces management products such as the project brief, not specialist products.",
     "The initiation stage plan is produced by starting up, so starting up cannot be part of it.",
     "Team managers have no role in starting up; the executive and project manager carry it out."
    ],
    "explain": "Starting up a project is pre-project work; a PRINCE2 project has at least two stages, the first being initiation."
   },
   {
    "id": "starting-up-10",
    "topic": "starting-up",
    "type": "theory",
    "q": "Which of these is an objective of starting up a project?",
    "options": [
     "Confirm that all products in the current stage plan are complete",
     "Ensure time is not wasted initiating a project based on unsound assumptions about scope, timescales, acceptance criteria or constraints",
     "Check user acceptance of the project product",
     "Ensure work on products allocated to a team is authorized and agreed"
    ],
    "answer": 1,
    "hint": "Look for the objective that protects the effort of initiation itself.",
    "why": [
     "Confirming stage products are complete is an objective of managing a stage boundary.",
     "Right: starting up checks the assumptions behind the project so that initiation effort is not wasted.",
     "Checking user acceptance is an objective of closing a project.",
     "Authorizing and agreeing team work is an objective of managing product delivery."
    ],
    "explain": "Starting up filters out projects that are not viable before the cost of initiation is incurred."
   },
   {
    "id": "directing-01",
    "topic": "directing",
    "type": "theory",
    "q": "What is the purpose of directing a project?",
    "options": [
     "To let the project manager make all decisions without involving the project board",
     "To give the business layer day-to-day control of the project",
     "To enable the project board to be accountable for success by making key decisions and exercising overall control, while delegating day-to-day management to the project manager",
     "To control the link between the project manager and the team managers"
    ],
    "answer": 2,
    "hint": "Think about who is accountable and who manages day to day.",
    "why": [
     "The project board keeps key decisions and overall control; the project manager does not decide everything.",
     "The business layer sets project tolerances and provides the mandate; it does not manage day to day.",
     "Right: directing a project lets the board stay accountable through key decisions while the project manager handles daily management.",
     "Controlling the link with team managers is the purpose of managing product delivery."
    ],
    "explain": "Directing a project is the board's process: key decisions and overall control, with day-to-day management delegated."
   },
   {
    "id": "directing-02",
    "topic": "directing",
    "type": "scenario",
    "q": "The project board receives a project initiation request, together with the project brief and the initiation stage plan. Which activity are they carrying out?",
    "options": [
     "Authorize the project",
     "Authorize a stage or exception plan",
     "Give ongoing direction",
     "Authorize initiation"
    ],
    "answer": 3,
    "hint": "The project is not authorized yet; only the next step is.",
    "why": [
     "Authorizing the project happens after initiation, based on the PID and full business case.",
     "Authorizing a stage or exception plan happens at stage boundaries or after an exception.",
     "Giving ongoing direction responds to advice requests and exceptions during a stage.",
     "Right: after starting up, the board decides whether to authorize initiation of the project."
    ],
    "explain": "Authorize initiation is the board's first decision, based on the outputs of starting up a project."
   },
   {
    "id": "directing-03",
    "topic": "directing",
    "type": "scenario",
    "q": "At the end of the initiation stage, the project board reviews the project initiation documentation and the full business case to decide whether the project as a whole should go ahead. Which activity is this?",
    "options": [
     "Authorize the project",
     "Authorize initiation",
     "Authorize project closure",
     "Give ongoing direction"
    ],
    "answer": 0,
    "hint": "The board now has the full picture of the whole project.",
    "why": [
     "Right: authorizing the project is based on the PID and full business case produced during initiation.",
     "Authorizing initiation came earlier, after starting up a project.",
     "Authorizing project closure happens at the end of the project.",
     "Giving ongoing direction covers advice and exceptions during a stage, not the go-ahead for the whole project."
    ],
    "explain": "The board authorizes the project after initiation, using the PID and the full business case."
   },
   {
    "id": "directing-04",
    "topic": "directing",
    "type": "scenario",
    "q": "Midway through a stage, the project manager asks the project board for advice about a supplier dispute. Which directing activity handles this?",
    "options": [
     "Authorize a stage or exception plan",
     "Give ongoing direction",
     "Authorize the project",
     "Take corrective action"
    ],
    "answer": 1,
    "hint": "This happens during the stage, outside the formal authorization points.",
    "why": [
     "Authorizing a stage or exception plan happens when a plan is presented for approval, not for ad hoc advice.",
     "Right: giving ongoing direction covers advice requests, reports and exceptions raised during a stage.",
     "Authorizing the project is a one-off decision after initiation.",
     "Take corrective action is a project manager activity in controlling a stage, not a board activity."
    ],
    "explain": "Between authorization points, the board guides the project through give ongoing direction."
   },
   {
    "id": "directing-05",
    "topic": "directing",
    "type": "theory",
    "q": "Which management level carries out directing a project?",
    "options": [
     "The business layer",
     "The managing level (project manager)",
     "The directing level (project board)",
     "The delivering level (team managers)"
    ],
    "answer": 2,
    "hint": "The process name gives it away.",
    "why": [
     "The business layer sits outside the project management team and sets project tolerances, but does not run this process.",
     "The project manager makes requests to the board but does not carry out directing a project.",
     "Right: directing a project is the project board's process.",
     "Team managers work at the delivering level and report to the project manager."
    ],
    "explain": "Directing a project belongs to the project board, the directing level of the project management team."
   },
   {
    "id": "directing-06",
    "topic": "directing",
    "type": "theory",
    "q": "Which of these is an objective of directing a project?",
    "options": [
     "Ensure the stage's products meet the agreed quality expectations",
     "Agree the tailoring requirements for the project",
     "Prepare the stage plan for the next stage",
     "Ensure plans for realizing post-project benefits are managed and reviewed"
    ],
    "answer": 3,
    "hint": "Look for a responsibility that continues beyond the life of the project.",
    "why": [
     "Delivering stage products to quality is an objective of controlling a stage.",
     "Agreeing tailoring requirements is an activity in initiating a project.",
     "Preparing the next stage plan is done by the project manager in managing a stage boundary.",
     "Right: the board ensures that plans for realizing benefits after the project are managed and reviewed."
    ],
    "explain": "Directing a project also looks past closure, ensuring post-project benefits are planned for and reviewed."
   },
   {
    "id": "directing-07",
    "topic": "directing",
    "type": "scenario",
    "q": "After an exception report, the project manager presents an exception plan to the project board. Which activity does the board use to approve it?",
    "options": [
     "Authorize a stage or exception plan",
     "Give ongoing direction",
     "Authorize initiation",
     "Authorize the project"
    ],
    "answer": 0,
    "hint": "The same activity is used for a normal next stage plan.",
    "why": [
     "Right: the board approves both next stage plans and exception plans through authorize a stage or exception plan.",
     "Giving ongoing direction is how the board responds to the exception report and asks for an exception plan, not how it approves the plan.",
     "Authorize initiation is used only once, after starting up.",
     "Authorize the project is used once, after initiation."
    ],
    "explain": "An exception report leads to direction from the board; the resulting exception plan is approved through authorize a stage or exception plan."
   },
   {
    "id": "directing-08",
    "topic": "directing",
    "type": "theory",
    "q": "When the project board confirms that the project can be closed, what does it send out to notify the wider organization?",
    "options": [
     "A project authorization notice",
     "A closure notice",
     "An initiation notice",
     "A highlight report"
    ],
    "answer": 1,
    "hint": "The notification matches the board's final decision.",
    "why": [
     "A project authorization notice follows the decision to authorize the project after initiation.",
     "Right: authorizing project closure results in a closure notice to the business and other stakeholders.",
     "An initiation notice follows the decision to authorize initiation.",
     "A highlight report is sent by the project manager to the board, not by the board."
    ],
    "explain": "Each key board decision is communicated; authorizing project closure is announced with a closure notice."
   },
   {
    "id": "directing-09",
    "topic": "directing",
    "type": "scenario",
    "q": "Halfway through the project, the project board concludes that the business case is no longer viable. What should happen?",
    "options": [
     "The project manager continues to the end of the current stage and then simply stops",
     "Team managers finish their work packages and the project ends without any closure process",
     "The board triggers a premature close, and closing a project is used so the project is closed in an orderly way",
     "The business layer replaces the project with a new one before this project is closed"
    ],
    "answer": 2,
    "hint": "A project that is stopped early should not just be abandoned.",
    "why": [
     "Continuing to the end of the stage wastes money once the board knows the project is not justified.",
     "PRINCE2 does not let a project end without closure; open issues, risks and lessons still need handling.",
     "Right: the board issues a premature close notice, and closing a project ensures an orderly close rather than abandonment.",
     "Replacing the project is a business decision; it does not remove the need to close this project properly."
    ],
    "explain": "Directing a project ensures there is authority to close, including a premature close handled through closing a project."
   },
   {
    "id": "directing-10",
    "topic": "directing",
    "type": "scenario",
    "q": "A project board member wants to join the team's daily stand-ups and assign tasks directly to team members. What does directing a project say about this?",
    "options": [
     "Board members should allocate work directly to team members to speed up delivery",
     "Board members should approve each work package before the project manager authorizes it",
     "Board members should manage the team managers while the project manager reports on time",
     "The board exercises overall control through key decisions and leaves day-to-day management to the project manager"
    ],
    "answer": 3,
    "hint": "Think about management by exception and the division between levels.",
    "why": [
     "Allocating work directly bypasses the project manager and undermines the management levels.",
     "Authorizing work packages is the project manager's job in controlling a stage.",
     "Team managers report to the project manager, not to board members.",
     "Right: the board directs through key decisions and exceptions, delegating day-to-day management to the project manager."
    ],
    "explain": "Directing a project separates overall control by the board from day-to-day management by the project manager."
   },
   {
    "id": "initiating-01",
    "topic": "initiating",
    "type": "theory",
    "q": "What is the purpose of initiating a project?",
    "options": [
     "To establish solid foundations so the business understands the work needed to deliver the project product before committing significant expenditure",
     "To deliver the specialist products of the first delivery stage",
     "To decide whether there is a viable and worthwhile project before anyone is appointed",
     "To confirm that the users have accepted the project product"
    ],
    "answer": 0,
    "hint": "Think about what the business needs to know before spending serious money.",
    "why": [
     "Right: initiating a project lays the foundations and gives the business a clear view of the work before significant commitment.",
     "Specialist products are delivered in later stages through managing product delivery.",
     "The viable and worthwhile question is asked in starting up a project, which also makes the first appointments.",
     "Confirming acceptance of the project product happens in closing a project."
    ],
    "explain": "Initiating a project builds the understanding the board needs before committing significant resources."
   },
   {
    "id": "initiating-02",
    "topic": "initiating",
    "type": "scenario",
    "q": "During the initiation stage, the project manager prepares the document that the project board will use to authorize the project and to check its viability throughout. Which product is it?",
    "options": [
     "The outline business case",
     "The full business case",
     "The project brief",
     "The project mandate"
    ],
    "answer": 1,
    "hint": "It is a more developed version of something produced earlier.",
    "why": [
     "The outline business case is produced in starting up and is developed further during initiation.",
     "Right: the full business case is prepared in initiation and is the basis for authorizing the project and checking ongoing viability.",
     "The project brief is the starting point produced in starting up a project.",
     "The project mandate comes from the business layer and triggers starting up."
    ],
    "explain": "Initiating a project turns the outline business case into the full business case used for authorization."
   },
   {
    "id": "initiating-03",
    "topic": "initiating",
    "type": "theory",
    "q": "What is the project initiation documentation (PID)?",
    "options": [
     "A single progress report written at the end of each stage",
     "The document from the business layer that triggers starting up a project",
     "An aggregation of the management products created or updated during initiation, used to gain authorization for the project to proceed",
     "The plan used by a team manager for one work package"
    ],
    "answer": 2,
    "hint": "It is assembled near the end of the initiation stage from several other products.",
    "why": [
     "Reports at the end of a stage are end stage reports, not the PID.",
     "The document that triggers starting up is the project mandate.",
     "Right: the PID brings together products such as the business case, project plan and management approaches to gain authorization.",
     "A team plan covers one work package and is optional."
    ],
    "explain": "The PID is the aggregated set of initiation products that the board uses to authorize the project."
   },
   {
    "id": "initiating-04",
    "topic": "initiating",
    "type": "theory",
    "q": "Which activity is part of initiating a project?",
    "options": [
     "Plan the initiation stage",
     "Authorize a work package",
     "Prepare the next stage plan",
     "Agree the tailoring requirements"
    ],
    "answer": 3,
    "hint": "Tailor to suit the project is applied deliberately at the start of the project.",
    "why": [
     "Planning the initiation stage is done in starting up a project, before initiation begins.",
     "Authorizing work packages is part of controlling a stage.",
     "Preparing the next stage plan is part of managing a stage boundary.",
     "Right: initiating a project includes agreeing the tailoring requirements for the project."
    ],
    "explain": "Initiation agrees how PRINCE2 will be tailored, along with the management approaches, controls, plan and business case."
   },
   {
    "id": "initiating-05",
    "topic": "initiating",
    "type": "scenario",
    "q": "During initiation, the project manager sets out how risks, quality, issues and communication will be managed on the project. Which activity is this?",
    "options": [
     "Agree the management approaches",
     "Establish project controls",
     "Select the project approach",
     "Give ongoing direction"
    ],
    "answer": 0,
    "hint": "PRINCE2 7 groups these descriptions under one name.",
    "why": [
     "Right: agreeing the management approaches defines how risk, quality, issues, communication and other aspects will be handled.",
     "Establishing project controls sets up the stages, tolerances and reporting used to monitor progress.",
     "Selecting the project approach (how the solution will be delivered) is done in starting up a project.",
     "Giving ongoing direction is a project board activity."
    ],
    "explain": "Initiating a project agrees the management approaches that describe how each practice will be applied."
   },
   {
    "id": "initiating-06",
    "topic": "initiating",
    "type": "scenario",
    "q": "During initiation, the project manager decides the stage boundaries, how often highlight reports will be sent and how tolerances will be delegated. Which activity is this?",
    "options": [
     "Agree the management approaches",
     "Establish project controls",
     "Prepare the project plan",
     "Evaluate stage status"
    ],
    "answer": 1,
    "hint": "These arrangements let the board and project manager monitor and control the project.",
    "why": [
     "The management approaches describe how practices such as risk and quality are handled, not the control arrangements themselves.",
     "Right: establishing project controls sets up stages, tolerances and reporting so progress can be monitored and controlled.",
     "The project plan shows the major products, timescales and costs; the controls are set up in a separate activity.",
     "Evaluating stage status is part of controlling a stage, once delivery is under way."
    ],
    "explain": "Establish project controls defines how the board and project manager will monitor and control progress."
   },
   {
    "id": "initiating-07",
    "topic": "initiating",
    "type": "theory",
    "q": "Who carries out the activities of initiating a project?",
    "options": [
     "The business layer, which then hands the PID to the project board",
     "The team managers, as initiation is the first stage of work",
     "The project manager, with the project board authorizing the result",
     "The project board alone, without the project manager"
    ],
    "answer": 2,
    "hint": "Initiating is one of the processes at the managing level.",
    "why": [
     "The business layer provides the mandate and project tolerances; it does not write the PID.",
     "Team managers deliver specialist products in later stages; they do not run initiation.",
     "Right: the project manager carries out initiating a project and requests authorization from the project board.",
     "The board directs and decides; the work of initiation is delegated to the project manager."
    ],
    "explain": "Initiating a project is a managing-level process; its outputs go to the board for authorization."
   },
   {
    "id": "initiating-08",
    "topic": "initiating",
    "type": "scenario",
    "q": "The project manager has assembled the PID and the initiation stage is ending. What happens next?",
    "options": [
     "Authorize a work package for the first delivery team",
     "Close the initiation stage through closing a project",
     "Report highlights and wait for the next periodic review",
     "Request project authorization from the board, while managing a stage boundary prepares the plan for the next stage"
    ],
    "answer": 3,
    "hint": "The board needs both the PID and a plan for the next stage to decide.",
    "why": [
     "Work packages for delivery can only be authorized once the next stage has been authorized.",
     "Closing a project is for the end of the whole project, not the initiation stage.",
     "Highlight reports are time-driven; the end of initiation is an event that needs a decision.",
     "Right: initiating a project ends by requesting project authorization, and managing a stage boundary prepares the next stage plan."
    ],
    "explain": "Initiation ends with a request for project authorization alongside the stage boundary work for the next stage."
   },
   {
    "id": "initiating-09",
    "topic": "initiating",
    "type": "theory",
    "q": "Initiating a project ensures a common understanding of several aspects of the project. Which of these is one of them?",
    "options": [
     "How baselines will be established and controlled",
     "Which lessons were recorded at project closure",
     "Whether the users have accepted the project product",
     "Which team member will carry out each task in a work package"
    ],
    "answer": 0,
    "hint": "Initiation is about how the project will be managed, not about the detailed work.",
    "why": [
     "Right: initiation agrees how baselines will be established and controlled, among other foundations.",
     "Lessons from project closure are recorded at the end of the project.",
     "User acceptance of the project product is checked in closing a project.",
     "Task-level allocation within a work package is a team manager's concern in managing product delivery."
    ],
    "explain": "Initiation creates a shared understanding of reasons, scope, delivery, decision-making, quality, baselines, risks, progress and communication."
   },
   {
    "id": "initiating-10",
    "topic": "initiating",
    "type": "scenario",
    "q": "A sponsor wants suppliers to start building as soon as the project brief is approved. Why does PRINCE2 insist on an initiation stage first?",
    "options": [
     "Because the specialist products are built and tested during initiation",
     "So the business understands the work, costs, risks and benefits before committing significant expenditure",
     "Because the project manager can only be appointed during initiation",
     "Because the project mandate is written during initiation"
    ],
    "answer": 1,
    "hint": "Consider what the business has not yet seen when only the brief is approved.",
    "why": [
     "Initiation produces management products such as the PID, not the specialist products.",
     "Right: initiation gives the business a sound basis for committing resources before major spending starts.",
     "The project manager is appointed in starting up a project.",
     "The project mandate comes from the business layer before starting up."
    ],
    "explain": "Initiation protects the investment by establishing the project's foundations before significant spending."
   },
   {
    "id": "controlling-stage-01",
    "topic": "controlling-stage",
    "type": "theory",
    "q": "What is the purpose of controlling a stage?",
    "options": [
     "To give the board the information to review the stage and approve the next stage plan",
     "To agree the requirements for acceptance, execution and delivery with team managers",
     "To assign and monitor work, handle issues, report progress to the board and take corrective action so the stage stays within its tolerances",
     "To establish solid foundations before significant expenditure"
    ],
    "answer": 2,
    "hint": "This is the project manager's day-to-day process during a stage.",
    "why": [
     "Reviewing the stage and preparing the next stage plan is the purpose of managing a stage boundary.",
     "Agreeing work requirements with team managers is the purpose of managing product delivery.",
     "Right: controlling a stage covers assigning and monitoring work, issues, reporting and corrective action within stage tolerances.",
     "Establishing solid foundations is the purpose of initiating a project."
    ],
    "explain": "Controlling a stage is how the project manager keeps each stage within the tolerances set by the board."
   },
   {
    "id": "controlling-stage-02",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "The project manager formally hands a team manager the work to build a training module, with the agreed tolerances and reporting arrangements. Which activity is this?",
    "options": [
     "Accept a work package",
     "Receive completed work package",
     "Execute a work package",
     "Authorize a work package"
    ],
    "answer": 3,
    "hint": "Look for the project manager's side of the hand-over, not the team manager's.",
    "why": [
     "Accepting a work package is the team manager's response, in managing product delivery.",
     "Receiving a completed work package happens when the work is finished.",
     "Executing a work package is the team manager's activity in managing product delivery.",
     "Right: in controlling a stage the project manager authorizes a work package to pass work formally to a team."
    ],
    "explain": "The project manager authorizes work packages in controlling a stage; teams accept and execute them in managing product delivery."
   },
   {
    "id": "controlling-stage-03",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "Every two weeks, the project manager sends the project board a summary of stage progress. Which activity is this?",
    "options": [
     "Report highlights",
     "Evaluate stage status",
     "Escalate issues and risks",
     "Give ongoing direction"
    ],
    "answer": 0,
    "hint": "The report produced is a time-driven control for the board.",
    "why": [
     "Right: report highlights sends highlight reports to the board at the agreed frequency.",
     "Evaluating stage status is the project manager's own review of progress, which feeds the report.",
     "Escalating issues and risks is for situations beyond the project manager's authority.",
     "Giving ongoing direction is a board activity in directing a project."
    ],
    "explain": "Highlight reports keep the board informed at agreed intervals without them managing day to day."
   },
   {
    "id": "controlling-stage-04",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "The project manager forecasts that the current stage will exceed its cost tolerance. What should they do?",
    "options": [
     "Take corrective action, as the project manager can handle any deviation",
     "Escalate issues and risks by raising an exception to the project board",
     "Use the change budget to cover the overspend without informing the board",
     "Go straight to managing a stage boundary and prepare the next stage plan"
    ],
    "answer": 1,
    "hint": "A forecast beyond tolerance is outside the project manager's delegated authority.",
    "why": [
     "Corrective action is only for deviations that stay within the stage tolerances.",
     "Right: a forecast beyond stage tolerance is an exception, escalated to the board with an exception report.",
     "The change budget pays for approved changes; using it to hide an overspend bypasses management by exception.",
     "The board decides how to respond first; an exception plan may follow later through managing a stage boundary."
    ],
    "explain": "When a stage is forecast to exceed tolerance, the project manager escalates it to the board."
   },
   {
    "id": "controlling-stage-05",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "A work package is running a few days late, but the stage is still forecast to finish well within its time tolerance. What should the project manager do?",
    "options": [
     "Raise an exception report to the project board",
     "Ask the business layer to change the project tolerances",
     "Take corrective action, since the deviation is within stage tolerance",
     "Stop the stage and request premature closure"
    ],
    "answer": 2,
    "hint": "Ask whether the board needs to be involved at all.",
    "why": [
     "An exception report is only needed when a deviation is forecast to exceed tolerance.",
     "Project tolerances are only changed by the business layer when the project itself is at risk.",
     "Right: within tolerance, the project manager takes corrective action under their delegated authority.",
     "A small delay within tolerance is no reason to close the project."
    ],
    "explain": "Management by exception lets the project manager correct deviations that stay within the stage tolerances."
   },
   {
    "id": "controlling-stage-06",
    "topic": "controlling-stage",
    "type": "theory",
    "q": "What triggers the controlling a stage process?",
    "options": [
     "A project mandate from the business layer",
     "The project initiation request",
     "A premature close notice",
     "The project board authorizing a stage, or an exception plan"
    ],
    "answer": 3,
    "hint": "The project manager needs permission before work in the stage begins.",
    "why": [
     "The project mandate triggers starting up a project.",
     "The project initiation request goes to the board, which then authorizes initiation.",
     "A premature close notice leads to closing a project.",
     "Right: controlling a stage starts when the board authorizes the stage (or an exception plan)."
    ],
    "explain": "Controlling a stage begins once the board has authorized the stage or an exception plan."
   },
   {
    "id": "controlling-stage-07",
    "topic": "controlling-stage",
    "type": "theory",
    "q": "Which management level carries out controlling a stage?",
    "options": [
     "The managing level (project manager)",
     "The directing level (project board)",
     "The delivering level (team managers)",
     "The business layer"
    ],
    "answer": 0,
    "hint": "This is the level responsible for day-to-day management of the project.",
    "why": [
     "Right: controlling a stage is the project manager's process for day-to-day management of a stage.",
     "The project board receives reports and decisions from this process but does not run it.",
     "Team managers work through managing product delivery.",
     "The business layer sits outside the project management team."
    ],
    "explain": "Controlling a stage is a managing-level process run by the project manager."
   },
   {
    "id": "controlling-stage-08",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "The end of a stage that is not the final stage is approaching. To which process does controlling a stage pass control?",
    "options": [
     "Closing a project",
     "Managing a stage boundary",
     "Starting up a project",
     "Initiating a project"
    ],
    "answer": 1,
    "hint": "The board will need a plan for the next stage.",
    "why": [
     "Closing a project is used when the end of the final stage approaches.",
     "Right: when a stage boundary approaches, managing a stage boundary prepares for the board's decision on the next stage.",
     "Starting up a project happens before the project is initiated.",
     "Initiating a project is the first stage itself, not what follows a delivery stage."
    ],
    "explain": "A stage boundary approaching leads to managing a stage boundary; project end approaching leads to closing a project."
   },
   {
    "id": "controlling-stage-09",
    "topic": "controlling-stage",
    "type": "theory",
    "q": "Which of these is an objective of controlling a stage?",
    "options": [
     "Prepare the outline business case",
     "Confirm acceptance of the project product",
     "Keep the business case under review",
     "Appoint the project management team"
    ],
    "answer": 2,
    "hint": "Business justification is checked continually, including during stages.",
    "why": [
     "The outline business case is prepared in starting up a project.",
     "Confirming acceptance of the project product is part of closing a project.",
     "Right: during a stage, the business case is kept under review as one of the objectives of controlling a stage.",
     "The project management team is appointed in starting up a project."
    ],
    "explain": "Controlling a stage keeps attention on the stage's products while checking risks, issues and the business case."
   },
   {
    "id": "controlling-stage-10",
    "topic": "controlling-stage",
    "type": "scenario",
    "q": "A team manager reports a new risk that a key supplier may go out of business. What does the project manager do first in controlling a stage?",
    "options": [
     "Escalate issues and risks to the board",
     "Take corrective action",
     "Report highlights",
     "Capture issues and risks"
    ],
    "answer": 3,
    "hint": "Before deciding on any response, the risk has to be recorded and assessed.",
    "why": [
     "Escalation is only needed if the risk threatens to take the stage beyond tolerance, which is not yet known.",
     "Corrective action follows once the risk has been assessed.",
     "Highlight reports are periodic summaries, not the first step for a new risk.",
     "Right: the project manager first captures the risk so it can be assessed and handled."
    ],
    "explain": "New issues and risks are first captured, then assessed, then handled through corrective action or escalation."
   },
   {
    "id": "product-delivery-01",
    "topic": "product-delivery",
    "type": "theory",
    "q": "What is the purpose of the managing product delivery process?",
    "options": [
     "To control the link between the project manager and the team manager by agreeing how specialist products are accepted, executed, reported on and delivered",
     "To let the project board be accountable for the project by making key decisions while delegating day-to-day management",
     "To assign work, monitor it, handle issues and report progress so the stage stays within its tolerances",
     "To provide a fixed point at which acceptance of the project product is confirmed"
    ],
    "answer": 0,
    "hint": "Think about the hand-over point between the managing level and the delivering level.",
    "why": [
     "Right: managing product delivery governs the interface between the project manager and the team manager for the specialist work.",
     "This is the purpose of directing a project, the project board's process.",
     "This is the purpose of controlling a stage, which the project manager runs.",
     "This is the purpose of closing a project."
    ],
    "explain": "Managing product delivery is where agreed work is formally taken on, carried out and handed back at the delivering level."
   },
   {
    "id": "product-delivery-02",
    "topic": "product-delivery",
    "type": "scenario",
    "q": "A team manager receives a new work package and, before any work starts, agrees the tolerances, effort, reporting arrangements and delivery dates with the project manager. Which activity is this?",
    "options": [
     "Authorize a work package",
     "Accept a work package",
     "Execute a work package",
     "Evaluate work package status"
    ],
    "answer": 1,
    "hint": "The activity belongs to the team manager's process, not to the project manager's.",
    "why": [
     "Authorizing a work package is the project manager's activity in controlling a stage; it hands the work over.",
     "Right: in managing product delivery, the team manager first agrees and accepts the work package before carrying it out.",
     "Executing comes after acceptance, when the products are actually being built and checked.",
     "Evaluating work package status is a project manager activity in controlling a stage."
    ],
    "explain": "Work only starts once the team manager has agreed and accepted the work package, so both sides share the same expectations."
   },
   {
    "id": "product-delivery-03",
    "topic": "product-delivery",
    "type": "theory",
    "q": "Which role is responsible for carrying out the managing product delivery process?",
    "options": [
     "The project manager",
     "The project board",
     "The team manager",
     "Project assurance"
    ],
    "answer": 2,
    "hint": "Look at the delivering level of the organizational structure.",
    "why": [
     "The project manager authorizes and evaluates work packages in controlling a stage but does not run managing product delivery.",
     "The project board works at the directing level and is not involved in day-to-day product delivery.",
     "Right: managing product delivery is the team manager's process (or a team member's when there is no separate team manager).",
     "Project assurance checks the project independently on behalf of the board; it does not deliver products."
    ],
    "explain": "Managing product delivery is the only process run at the delivering level, by the team manager."
   },
   {
    "id": "product-delivery-04",
    "topic": "product-delivery",
    "type": "scenario",
    "q": "While building the products in a work package, a team manager sends the project manager a short progress report every Friday, as agreed. What is this report called?",
    "options": [
     "Highlight report",
     "End stage report",
     "Exception report",
     "Checkpoint report"
    ],
    "answer": 3,
    "hint": "Each management level has its own time-driven report; this one goes from the team manager to the project manager.",
    "why": [
     "A highlight report goes from the project manager to the project board.",
     "An end stage report is prepared by the project manager at the end of a stage, not weekly by a team manager.",
     "An exception report is event-driven and is used when a tolerance is forecast to be exceeded.",
     "Right: checkpoint reports are time-driven progress reports on a work package, sent from the team manager to the project manager."
    ],
    "explain": "Checkpoint reports keep the project manager informed about a work package at the frequency agreed in the work package description."
   },
   {
    "id": "product-delivery-05",
    "topic": "product-delivery",
    "type": "theory",
    "q": "What is the purpose of a work package description?",
    "options": [
     "To describe how one or more products will be produced and delivered, and to formally pass responsibility for that work to a team manager or team member",
     "To record the identified risks of the project with their status and history",
     "To describe the project's major products, including the user's quality expectations and acceptance criteria",
     "To give the project board a regular summary of the stage's progress"
    ],
    "answer": 0,
    "hint": "It is the document that travels from the project manager to the team manager.",
    "why": [
     "Right: the work package description defines the work and is the formal hand-over of responsibility to the delivering level.",
     "That is the risk register.",
     "That is the project product description, written for the project plan.",
     "That is the highlight report."
    ],
    "explain": "A work package description sets out what to deliver, how, within which tolerances and how progress is reported."
   },
   {
    "id": "product-delivery-06",
    "topic": "product-delivery",
    "type": "scenario",
    "q": "Halfway through a work package, the team manager forecasts that the work will finish two weeks later than its agreed time tolerance allows. What should the team manager do?",
    "options": [
     "Extend the deadline on their own authority, since the team manager owns the work package",
     "Raise an issue with the project manager",
     "Send an exception report directly to the project board",
     "Close the work package and start a new one with a later date"
    ],
    "answer": 1,
    "hint": "Exceptions are escalated one management level up.",
    "why": [
     "The team manager may only act within the work package tolerances; going beyond them needs the project manager's decision.",
     "Right: a forecast breach of work package tolerances is escalated to the project manager by raising an issue.",
     "Exception reports go from the project manager to the project board; the team manager reports to the project manager.",
     "Restarting the work package to hide the delay ignores management by exception."
    ],
    "explain": "Each level manages within its tolerances and escalates a forecast breach to the level that set them."
   },
   {
    "id": "product-delivery-07",
    "topic": "product-delivery",
    "type": "theory",
    "q": "Which of these is an objective of the managing product delivery process?",
    "options": [
     "To document the business justification for initiating the project in an outline business case",
     "To reach a common understanding of how quality will be achieved, documented in the PID",
     "To provide accurate progress information to the project manager at an agreed frequency",
     "To make sure plans for realizing post-project benefits are managed and reviewed"
    ],
    "answer": 2,
    "hint": "Look for the objective about what the team manager reports back.",
    "why": [
     "The outline business case is an objective of starting up a project.",
     "Agreeing how quality will be achieved is an objective of initiating a project.",
     "Right: one objective of managing product delivery is that the project manager receives accurate progress information to manage expectations.",
     "Reviewing post-project benefits plans is an objective of directing a project."
    ],
    "explain": "Managing product delivery ensures the work is agreed, delivered to quality within tolerance, and reported on as agreed."
   },
   {
    "id": "product-delivery-08",
    "topic": "product-delivery",
    "type": "scenario",
    "q": "All products in a work package have been built, checked and approved. What does the team manager do next in managing product delivery?",
    "options": [
     "Request project closure",
     "Report highlights to the project board",
     "Capture issues and risks",
     "Notify the project manager that the work package is complete"
    ],
    "answer": 3,
    "hint": "The work goes back to the person who authorized it.",
    "why": [
     "Requesting project closure is part of closing a project, done by the project manager.",
     "Highlight reports go from the project manager to the board, not from the team manager.",
     "Capturing issues and risks is an activity in controlling a stage, not the way a work package ends.",
     "Right: the team manager sends a completed work package notice back to the project manager, who then receives and checks it in controlling a stage."
    ],
    "explain": "Managing product delivery ends with a formal notification that the work package is complete."
   },
   {
    "id": "product-delivery-09",
    "topic": "product-delivery",
    "type": "theory",
    "q": "From which process does managing product delivery receive an authorized work package?",
    "options": [
     "Controlling a stage",
     "Directing a project",
     "Managing a stage boundary",
     "Initiating a project"
    ],
    "answer": 0,
    "hint": "Authorizing work packages is part of the project manager's day-to-day stage management.",
    "why": [
     "Right: the project manager authorizes work packages in controlling a stage, which triggers managing product delivery.",
     "The project board authorizes stages and the project, not individual work packages.",
     "Managing a stage boundary prepares the next stage; it does not hand out work packages.",
     "Initiating a project plans the project; work packages for specialist products are authorized during the stages."
    ],
    "explain": "Controlling a stage and managing product delivery are linked by work package authorization and completion notices."
   },
   {
    "id": "product-delivery-10",
    "topic": "product-delivery",
    "type": "scenario",
    "q": "A team manager wants a plan to organize and control their team's work on an accepted work package. Which plan fits, and is it mandatory?",
    "options": [
     "A stage plan, which the team manager must always produce",
     "A team plan, which is optional in PRINCE2",
     "An exception plan, because the work package is new",
     "The project plan, which the team manager updates"
    ],
    "answer": 1,
    "hint": "This plan sits at the lowest level of the PRINCE2 plan hierarchy.",
    "why": [
     "Stage plans are written by the project manager for a whole stage.",
     "Right: a team plan organizes and controls the work of a team for a work package, and team plans are optional.",
     "Exception plans respond to a forecast breach of tolerance; a new work package is not an exception.",
     "The project plan is the project manager's high-level plan; team managers do not maintain it."
    ],
    "explain": "Team plans are optional and are used when the work package needs its own detailed plan."
   },
   {
    "id": "stage-boundary-01",
    "topic": "stage-boundary",
    "type": "theory",
    "q": "What is the purpose of the managing a stage boundary process?",
    "options": [
     "To assign work, monitor it and take corrective action so the stage stays within tolerance",
     "To establish solid foundations for the project before significant expenditure is committed",
     "To give the project board enough information to review the current stage, approve the next stage plan, review the project plan and confirm continued business justification",
     "To control the link between the project manager and the team manager"
    ],
    "answer": 2,
    "hint": "Think about what the board needs to decide at the end of each stage.",
    "why": [
     "That is controlling a stage, the project manager's process during a stage.",
     "That is initiating a project.",
     "Right: managing a stage boundary lets the project manager supply the board with what it needs to decide on the next stage.",
     "That is managing product delivery."
    ],
    "explain": "Managing a stage boundary prepares the project board's go/no-go decision at the end of a stage."
   },
   {
    "id": "stage-boundary-02",
    "topic": "stage-boundary",
    "type": "scenario",
    "q": "The PID is almost complete and the initiation stage is drawing to a close. Which process does the project manager use to prepare the first delivery stage?",
    "options": [
     "Closing a project",
     "Controlling a stage",
     "Directing a project",
     "Managing a stage boundary"
    ],
    "answer": 3,
    "hint": "Initiation is a stage too, so it ends like other stages.",
    "why": [
     "Closing a project is used at the end of the final stage, not after initiation.",
     "Controlling a stage manages the work during a delivery stage once it has been authorized.",
     "Directing a project is the board's process for decisions; the project manager prepares the information elsewhere.",
     "Right: managing a stage boundary is first used at the end of the initiation stage to plan the next stage."
    ],
    "explain": "Managing a stage boundary runs at the end of initiation and at the end of every later stage except the last."
   },
   {
    "id": "stage-boundary-03",
    "topic": "stage-boundary",
    "type": "theory",
    "q": "At the end of which stage is managing a stage boundary normally NOT used?",
    "options": [
     "The final stage",
     "The initiation stage",
     "A delivery stage that is followed by another stage",
     "Any stage in which an exception plan is needed"
    ],
    "answer": 0,
    "hint": "One other process takes over when the project is about to end.",
    "why": [
     "Right: at the end of the final stage the project manager uses closing a project instead.",
     "Managing a stage boundary is first used at the end of initiation.",
     "It is repeated at the end of each subsequent stage that has a next stage.",
     "Exception plans are prepared in managing a stage boundary at any time, even in the final stage."
    ],
    "explain": "Normal stage ends use managing a stage boundary, except the last one, which uses closing a project."
   },
   {
    "id": "stage-boundary-04",
    "topic": "stage-boundary",
    "type": "scenario",
    "q": "During the final stage, the project board asks the project manager for an exception plan after a forecast cost overrun. Which process does the project manager use to prepare it?",
    "options": [
     "Closing a project",
     "Managing a stage boundary",
     "Controlling a stage",
     "Starting up a project"
    ],
    "answer": 1,
    "hint": "Exception plans are always prepared in the same process, regardless of the stage.",
    "why": [
     "Closing a project closes the project; it does not prepare exception plans.",
     "Right: exception plans are prepared in managing a stage boundary, which can be used at any time, including the final stage.",
     "Controlling a stage raises the exception report, but the replacement plan is prepared elsewhere.",
     "Starting up a project happens before initiation and has no role in exceptions."
    ],
    "explain": "Managing a stage boundary has two uses: normal stage ends and preparing exception plans."
   },
   {
    "id": "stage-boundary-05",
    "topic": "stage-boundary",
    "type": "theory",
    "q": "Which role carries out the activities of managing a stage boundary?",
    "options": [
     "The project board",
     "The executive",
     "The project manager",
     "The team manager"
    ],
    "answer": 2,
    "hint": "This role prepares information; the decision is made by others.",
    "why": [
     "The project board decides on the next stage in directing a project, using what this process produces.",
     "The executive chairs the board; they do not prepare stage plans.",
     "Right: the project manager prepares the stage plan, updates the project plan and business case, and requests the next stage.",
     "Team managers work at the delivering level in managing product delivery."
    ],
    "explain": "The project manager runs managing a stage boundary; the board decides in directing a project."
   },
   {
    "id": "stage-boundary-06",
    "topic": "stage-boundary",
    "type": "scenario",
    "q": "At the end of a stage, the project manager revises the expected costs, benefits and risks using what the stage has shown, so the board can check the project is still worthwhile. Which activity is this?",
    "options": [
     "Prepare the next stage plan",
     "Evaluate the stage",
     "Update the project plan",
     "Update the business case"
    ],
    "answer": 3,
    "hint": "Costs, benefits and risks together make up the project's justification.",
    "why": [
     "The next stage plan sets out the work for the coming stage, not the justification.",
     "Evaluating the stage reviews what was achieved in the current stage against its plan.",
     "Updating the project plan revises timescales and costs for the remaining project, not the full justification.",
     "Right: updating the business case refreshes the justification so the board can confirm the project is still viable."
    ],
    "explain": "Each stage boundary is a point to confirm continued business justification with an updated business case."
   },
   {
    "id": "stage-boundary-07",
    "topic": "stage-boundary",
    "type": "theory",
    "q": "Which of these is an objective of managing a stage boundary?",
    "options": [
     "To record information or lessons that can help later stages of this project or other projects",
     "To check user acceptance of the project product",
     "To ensure there is authority to initiate the project",
     "To ensure work on products allocated to the team is authorized and agreed"
    ],
    "answer": 0,
    "hint": "Stage ends are natural moments to look back as well as forward.",
    "why": [
     "Right: capturing lessons at the stage boundary is one of its objectives.",
     "Checking user acceptance of the project product is an objective of closing a project.",
     "Authority to initiate is an objective of directing a project.",
     "Authorizing and agreeing team work is an objective of managing product delivery."
    ],
    "explain": "Besides planning the next stage, managing a stage boundary records lessons for later stages and other projects."
   },
   {
    "id": "stage-boundary-08",
    "topic": "stage-boundary",
    "type": "scenario",
    "q": "A stage is forecast to exceed its cost tolerance. The project board asks for an exception plan, and later approves it. What does the approved exception plan replace?",
    "options": [
     "The business case",
     "The current stage plan (or the project plan, for a project-level exception)",
     "The whole project initiation documentation",
     "The work package that caused the problem"
    ],
    "answer": 1,
    "hint": "An exception plan is a plan, so it takes the place of another plan.",
    "why": [
     "The business case is updated, not replaced by a plan.",
     "Right: the exception plan replaces the plan whose tolerance was breached, usually the current stage plan.",
     "The PID is reviewed and updated, but it is not replaced as a whole.",
     "Work packages are managed by the project manager in controlling a stage; the exception plan works at stage or project level."
    ],
    "explain": "An exception plan replaces the stage plan or project plan that can no longer be achieved within tolerance."
   },
   {
    "id": "stage-boundary-09",
    "topic": "stage-boundary",
    "type": "theory",
    "q": "During managing a stage boundary, which part of the PID does the project manager review and, if necessary, update?",
    "options": [
     "The project mandate supplied by the business layer",
     "The checkpoint reports of the current stage",
     "The business case and the project plan",
     "The closure notice"
    ],
    "answer": 2,
    "hint": "Which documents describe why the project is done and how it will be delivered overall?",
    "why": [
     "The project mandate comes from the business layer before the project starts and is not part of the PID.",
     "Checkpoint reports are progress reports on work packages, not part of the PID.",
     "Right: the business case and project plan, along with items like management approaches and role descriptions, are kept current at each stage boundary.",
     "A closure notice is issued by the board at the end of the project."
    ],
    "explain": "The PID is a living set of documents that is refreshed at every stage boundary."
   },
   {
    "id": "stage-boundary-10",
    "topic": "stage-boundary",
    "type": "scenario",
    "q": "The project manager has evaluated the stage, prepared the next stage plan and updated the project plan and business case. What is the final step in managing a stage boundary?",
    "options": [
     "Notify work package completion",
     "Report highlights",
     "Request project closure",
     "Request authorization for the next stage from the project board"
    ],
    "answer": 3,
    "hint": "The project manager cannot start the next stage on their own authority.",
    "why": [
     "Notifying work package completion is done by the team manager in managing product delivery.",
     "Highlight reports are time-driven reports in controlling a stage.",
     "Requesting closure belongs to closing a project, at the end of the final stage.",
     "Right: managing a stage boundary ends with a next stage request (or exception plan approval request) to the board."
    ],
    "explain": "Every stage needs the board's authorization, which the project manager requests at the stage boundary."
   },
   {
    "id": "closing-01",
    "topic": "closing",
    "type": "theory",
    "q": "What is the purpose of the closing a project process?",
    "options": [
     "To provide a fixed point at which acceptance of the project product is confirmed and the objectives (or approved changes to them) are recognized as achieved",
     "To give the project board enough information to authorize the next stage",
     "To establish solid foundations for the project before committing significant resources",
     "To check that the prerequisites for initiating a project are in place"
    ],
    "answer": 0,
    "hint": "Think about what the end of the project needs to confirm.",
    "why": [
     "Right: closing a project confirms acceptance of the project product and that the objectives in the PID have been achieved.",
     "That is managing a stage boundary.",
     "That is initiating a project.",
     "That is starting up a project."
    ],
    "explain": "Closing a project gives the project a defined end with confirmed acceptance."
   },
   {
    "id": "closing-02",
    "topic": "closing",
    "type": "scenario",
    "q": "Halfway through a stage, the project board concludes that the business case is no longer viable and instructs the project manager to close the project. Which activity does the project manager carry out?",
    "options": [
     "Prepare planned closure",
     "Prepare premature closure",
     "Evaluate the stage",
     "Take corrective action"
    ],
    "answer": 1,
    "hint": "The project is ending before it delivered everything it planned.",
    "why": [
     "Planned closure applies when the project has delivered its products as planned.",
     "Right: a premature close request from the board leads to preparing premature closure.",
     "Evaluating the stage belongs to managing a stage boundary.",
     "Corrective action keeps a stage within tolerance; it does not end the project."
    ],
    "explain": "Closing a project has separate activities for a planned close and a premature close."
   },
   {
    "id": "closing-03",
    "topic": "closing",
    "type": "theory",
    "q": "Who carries out the activities of closing a project, and who authorizes the closure?",
    "options": [
     "The executive carries them out and the project manager authorizes closure",
     "The team manager carries them out and the project manager authorizes closure",
     "The project manager carries them out and the project board authorizes closure",
     "The business layer carries them out and authorizes closure"
    ],
    "answer": 2,
    "hint": "The same split as for every stage: one role prepares, another decides.",
    "why": [
     "The executive is part of the board that authorizes closure; they do not carry out the closing activities.",
     "Team managers deliver work packages; they do not close the project.",
     "Right: the project manager prepares closure and requests it; the board authorizes closure in directing a project.",
     "The business layer is informed of closure but does not run the project's closing activities."
    ],
    "explain": "The project manager prepares closure; the project board authorizes it."
   },
   {
    "id": "closing-04",
    "topic": "closing",
    "type": "scenario",
    "q": "Before closing, the project manager obtains confirmation that the users have accepted the project product and that the people who will operate and maintain it are ready to support it. Which activity is this?",
    "options": [
     "Evaluate the project",
     "Request project closure",
     "Prepare premature closure",
     "Confirm project acceptance"
    ],
    "answer": 3,
    "hint": "The activity is named after what the users give.",
    "why": [
     "Evaluating the project reviews performance against baselines and records lessons.",
     "Requesting closure is the last step, after acceptance has been confirmed.",
     "Premature closure applies when the project is stopped early.",
     "Right: confirming project acceptance checks user acceptance and that the business can support the products."
    ],
    "explain": "A project cannot be closed in a controlled way until acceptance of its product is confirmed."
   },
   {
    "id": "closing-05",
    "topic": "closing",
    "type": "theory",
    "q": "Which of these is an objective of closing a project?",
    "options": [
     "To review the performance of the project against its baselines",
     "To prepare a stage plan for the next stage",
     "To agree how the project will be tailored",
     "To authorize work packages for the final stage"
    ],
    "answer": 0,
    "hint": "At the end, compare what happened with what was approved.",
    "why": [
     "Right: closing a project reviews how the project performed against its baselines.",
     "Preparing the next stage plan belongs to managing a stage boundary.",
     "Agreeing tailoring happens during initiating a project.",
     "Work packages are authorized in controlling a stage."
    ],
    "explain": "Evaluating the project at closure compares results with the baselines and records lessons."
   },
   {
    "id": "closing-06",
    "topic": "closing",
    "type": "scenario",
    "q": "Several benefits of a project will only be realized a year after the project closes. What should happen during closing a project?",
    "options": [
     "Keep the project open until every benefit has been realized",
     "Update the benefits management approach to include post-project benefit reviews",
     "Remove those benefits from the business case because they fall outside the project",
     "Make the team manager responsible for measuring the benefits"
    ],
    "answer": 1,
    "hint": "Many benefits arise after the project, but they still need to be checked.",
    "why": [
     "Projects are temporary; waiting for all benefits would keep the project open far too long.",
     "Right: closing a project assesses benefits realized so far and plans post-project benefit reviews in the benefits management approach.",
     "Removing them would misstate the justification; they remain the reason for the project.",
     "Team managers deliver products; benefits are the business's concern, overseen by the executive and senior user."
    ],
    "explain": "Benefits that come after closure are confirmed through post-project benefit reviews."
   },
   {
    "id": "closing-07",
    "topic": "closing",
    "type": "theory",
    "q": "What happens to issues and risks that are still open when the project closes?",
    "options": [
     "They are deleted, because they stop being relevant when the project ends",
     "They are transferred unchanged to the next project",
     "Provision is made for them through follow-on action recommendations",
     "They must all be resolved before the project is allowed to close"
    ],
    "answer": 2,
    "hint": "Someone outside the project will need to deal with them.",
    "why": [
     "Open issues and risks can still affect the products in use, so deleting them loses information.",
     "There may be no next project; the recommendations go to whoever needs to act on them.",
     "Right: closing a project ensures open issues and risks are handed on as follow-on action recommendations.",
     "Requiring all to be resolved could keep the project open indefinitely; follow-on actions cover them."
    ],
    "explain": "Follow-on action recommendations pass unfinished matters to the people who will own the products."
   },
   {
    "id": "closing-08",
    "topic": "closing",
    "type": "scenario",
    "q": "A project is cancelled suddenly after a change in company strategy. Why should the project manager still go through closing a project?",
    "options": [
     "To start a new stage under a different business case",
     "To prepare an exception plan for the board",
     "To update the current stage plan",
     "To ensure the project is closed in an orderly way rather than simply abandoned"
    ],
    "answer": 3,
    "hint": "Even a stopped project leaves products, records and lessons behind.",
    "why": [
     "A cancelled project does not start a new stage.",
     "Exception plans are for continuing a project after a forecast breach, not for ending it.",
     "Updating the stage plan makes no sense when the project is stopping.",
     "Right: in a premature close, closing a project secures what has been produced, records lessons and hands over open matters."
    ],
    "explain": "Closing a project prevents a premature end from turning into an abandoned project."
   },
   {
    "id": "closing-09",
    "topic": "closing",
    "type": "theory",
    "q": "What normally triggers the closing a project process?",
    "options": [
     "Project end approaching (from controlling a stage), or a premature close request from the project board",
     "Stage boundary approaching (from controlling a stage)",
     "An exception raised by the project manager",
     "A work package authorized by the project manager"
    ],
    "answer": 0,
    "hint": "There are two ways a project can reach its end.",
    "why": [
     "Right: closing starts either near the planned end of the final stage or when the board asks for a premature close.",
     "Stage boundary approaching triggers managing a stage boundary.",
     "An exception leads to the board and possibly an exception plan, not directly to closure.",
     "A work package authorization triggers managing product delivery."
    ],
    "explain": "Closing a project is triggered by the planned end or by the board's decision to close early."
   },
   {
    "id": "closing-10",
    "topic": "closing",
    "type": "scenario",
    "q": "A project manager is nearing the end of the final stage. Should they use managing a stage boundary as at previous stage ends?",
    "options": [
     "Yes, managing a stage boundary is used at the end of every stage, including the final one",
     "No, at the end of the final stage they use closing a project instead",
     "Yes, to prepare a plan for the final stage",
     "No, the project board closes the project without the project manager's involvement"
    ],
    "answer": 1,
    "hint": "There is no next stage to prepare.",
    "why": [
     "Managing a stage boundary is not used at the end of the final stage (only for exception plans).",
     "Right: the final stage ends with closing a project, which the project manager carries out.",
     "The final stage plan was already prepared at the previous stage boundary.",
     "The board authorizes closure, but the project manager prepares it in closing a project."
    ],
    "explain": "Closing a project replaces the stage boundary at the end of the final stage."
   }
  ]
 }
]);
