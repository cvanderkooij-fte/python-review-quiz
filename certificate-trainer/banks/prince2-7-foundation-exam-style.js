window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([
 {
  "id": "prince2-7-foundation-exam-style",
  "title": "PRINCE2 7 Foundation (exam style)",
  "description": "Exam-style practice questions for PRINCE2 7 Foundation, weighted like the real exam: concepts, principles, people, the seven practices and the seven processes.",
  "groups": [
   {
    "id": "foundations",
    "name": "Foundations"
   },
   {
    "id": "people",
    "name": "People"
   },
   {
    "id": "practices-1",
    "name": "Practices (1): business case, organization, plans, quality"
   },
   {
    "id": "practices-2",
    "name": "Practices (2): risk, issues, progress"
   },
   {
    "id": "processes",
    "name": "Processes"
   }
  ],
  "topics": [
   {
    "id": "concepts",
    "group": "foundations",
    "name": "Key concepts and project context"
   },
   {
    "id": "principles",
    "group": "foundations",
    "name": "The seven principles and tailoring"
   },
   {
    "id": "people-change",
    "group": "people",
    "name": "Ecosystems, change management, stakeholders and culture"
   },
   {
    "id": "people-teams",
    "group": "people",
    "name": "Leadership, teams and communication"
   },
   {
    "id": "business-case",
    "group": "practices-1",
    "name": "Business case"
   },
   {
    "id": "organization",
    "group": "practices-1",
    "name": "Organization"
   },
   {
    "id": "plans",
    "group": "practices-1",
    "name": "Plans"
   },
   {
    "id": "quality",
    "group": "practices-1",
    "name": "Quality"
   },
   {
    "id": "risk",
    "group": "practices-2",
    "name": "Risk"
   },
   {
    "id": "issues",
    "group": "practices-2",
    "name": "Issues"
   },
   {
    "id": "progress",
    "group": "practices-2",
    "name": "Progress"
   },
   {
    "id": "proc-start-init",
    "group": "processes",
    "name": "Starting up and initiating a project"
   },
   {
    "id": "proc-direct-close",
    "group": "processes",
    "name": "Directing and closing a project"
   },
   {
    "id": "proc-stages",
    "group": "processes",
    "name": "Controlling a stage, managing product delivery, managing a stage boundary"
   }
  ],
  "types": [
   {
    "id": "standard",
    "label": "Standard",
    "description": "a direct question with four options, sometimes negatively worded (NOT)."
   },
   {
    "id": "scenario",
    "label": "Scenario",
    "description": "a short situation: which principle, role, product or process applies?"
   },
   {
    "id": "missing-word",
    "label": "Missing word",
    "description": "choose the word that completes the sentence."
   },
   {
    "id": "list",
    "label": "List",
    "description": "pick the option with the two correct statements."
   }
  ],
  "questions": [
   {
    "id": "concepts-01",
    "topic": "concepts",
    "type": "standard",
    "q": "Which is the PRINCE2 definition of a project?",
    "options": [
     "A set of ongoing activities that keeps day-to-day operations running smoothly",
     "A temporary organization created to deliver one or more business products according to an agreed business case",
     "A group of related changes coordinated to achieve strategic outcomes over several years",
     "A sequence of management stages separated by decision points of the business layer"
    ],
    "answer": 1,
    "hint": "Look for the option that combines 'temporary' with a reason for existing.",
    "why": [
     "Ongoing activities describe business as usual, which a project changes but is not.",
     "Correct: a project is a temporary organization that delivers business products in line with an agreed business case.",
     "Coordinating related changes towards strategic outcomes describes a programme rather than a single project.",
     "Stages are how a project is managed (manage by stages), not what a project is; stage decisions are made by the project board."
    ],
    "explain": "A project is a temporary organization, created to deliver one or more business products according to an agreed business case."
   },
   {
    "id": "concepts-02",
    "topic": "concepts",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. The seven [?] describe essential aspects of project management that must be applied consistently and throughout the project lifecycle.",
    "options": [
     "principles",
     "processes",
     "management approaches",
     "practices"
    ],
    "answer": 3,
    "hint": "Think of the element that covers aspects such as business case, risk and progress.",
    "why": [
     "The principles are the guiding obligations that determine whether a project is genuinely managed with PRINCE2.",
     "The processes describe the activities from pre-project through to closure, not aspects that apply throughout.",
     "Management approaches are parts of the PID that describe how a practice is applied on a specific project.",
     "Correct: the practices (business case, organization, plans, quality, risk, issues, progress) are applied throughout the lifecycle."
    ],
    "explain": "Practices are the aspects of project management that must be applied consistently and continually; processes are the step-by-step activities through the lifecycle."
   },
   {
    "id": "concepts-03",
    "topic": "concepts",
    "type": "scenario",
    "q": "To introduce a new expense system, people from finance, IT and HR work together temporarily. The change will affect how staff across the whole company claim their costs. Which characteristic of a project is shown by the mix of people from different departments?",
    "options": [
     "Unique",
     "Cross-functional",
     "Temporary",
     "Uncertainty"
    ],
    "answer": 1,
    "hint": "Focus on who is in the team, not on how long it exists.",
    "why": [
     "Unique means every project differs in some way from earlier ones (team, customer, product, location or timeframe).",
     "Correct: a project brings together people with different skills, often across the usual functional divisions.",
     "Temporary refers to the project ending once the change is implemented and business as usual resumes.",
     "Uncertainty refers to the threats and opportunities that projects introduce beyond those of business as usual."
    ],
    "explain": "Projects are cross-functional: people with different skills work together, temporarily, often across departments or organizations."
   },
   {
    "id": "concepts-04",
    "topic": "concepts",
    "type": "standard",
    "q": "Which is one of the seven aspects of project performance to be managed?",
    "options": [
     "Communication",
     "Stakeholders",
     "Sustainability",
     "Lessons"
    ],
    "answer": 2,
    "hint": "The seven aspects are the ones you can set tolerances for.",
    "why": [
     "Communication is important for the people element, but it is not one of the performance aspects.",
     "Stakeholders are managed through engagement, but they are not one of the seven performance aspects.",
     "Correct: the seven aspects are benefits, costs, time, quality, scope, sustainability and risk.",
     "Lessons are captured through the 'learn from experience' principle, not managed as a performance aspect."
    ],
    "explain": "The seven performance aspects are benefits, costs, time, quality, scope, sustainability and risk. Tolerances can be set for each of them."
   },
   {
    "id": "concepts-05",
    "topic": "concepts",
    "type": "standard",
    "q": "Which delivery approach repeats requirements gathering, design, development and testing throughout the project lifecycle, and is often called an agile approach?",
    "options": [
     "Linear-sequential",
     "Hybrid",
     "Product-based",
     "Iterative-incremental"
    ],
    "answer": 3,
    "hint": "Look for the approach where the same steps come back again and again.",
    "why": [
     "In linear-sequential delivery each step happens once, in sequence, with the product available during or at the end of the project.",
     "Hybrid combines linear-sequential elements with iterative-incremental elements in one project.",
     "Product-based planning is the PRINCE2 planning technique, not a delivery approach.",
     "Correct: iterative-incremental delivery repeats the delivery steps throughout the lifecycle and is often referred to as agile."
    ],
    "explain": "PRINCE2 recognizes three delivery approaches: linear-sequential, iterative-incremental (often called agile) and hybrid."
   },
   {
    "id": "concepts-06",
    "topic": "concepts",
    "type": "scenario",
    "q": "A company builds the infrastructure for a new service step by step, finishing the design before construction starts. It then develops the customer portal for that service in short cycles with frequent user feedback. Which delivery approach is the project using?",
    "options": [
     "Hybrid",
     "Linear-sequential",
     "Iterative-incremental",
     "Time-driven"
    ],
    "answer": 0,
    "hint": "The project uses two different ways of working for two different parts.",
    "why": [
     "Correct: some elements use a linear-sequential approach and others an iterative-incremental approach, which is a hybrid approach.",
     "Linear-sequential fits the infrastructure part only; the portal is developed in cycles.",
     "Iterative-incremental fits the portal part only; the infrastructure is delivered in sequence.",
     "Time-driven describes a type of progress control (such as periodic reports), not a delivery approach."
    ],
    "explain": "A hybrid approach mixes linear-sequential and iterative-incremental delivery within one project."
   },
   {
    "id": "concepts-07",
    "topic": "concepts",
    "type": "list",
    "q": "Which two statements about the features of PRINCE2 are CORRECT?\n1. It can be used alongside specialist, industry-specific models.\n2. It describes detailed techniques such as critical path analysis and earned value analysis.\n3. It provides a common vocabulary for everyone involved in the project.\n4. It requires a fixed organizational relationship between users and suppliers.",
    "options": [
     "1 and 2",
     "1 and 3",
     "2 and 4",
     "3 and 4"
    ],
    "answer": 1,
    "hint": "PRINCE2 is generic: think about what that means for specialist content and organizational structures.",
    "why": [
     "Statement 1 is correct, but detailed techniques are deliberately out of scope because they are well documented elsewhere.",
     "Correct: PRINCE2 is universal (it works with specialist models) and offers a common language and concepts.",
     "Both are wrong: detailed techniques are out of scope, and PRINCE2 does not assume any specific organizational relationships.",
     "Statement 3 is correct, but users, suppliers and business may come from one or several organizations in any arrangement."
    ],
    "explain": "PRINCE2 is generic and flexible: it leaves out specialist and detailed techniques and does not prescribe a particular organizational context."
   },
   {
    "id": "concepts-08",
    "topic": "concepts",
    "type": "standard",
    "q": "Projects often face ambiguity, competition for resources and stakeholders who need to be kept informed. How does project management address these common challenges?",
    "options": [
     "By removing all uncertainty from the project before any work is started",
     "By using the same management structure for the project as for day-to-day operations",
     "By uniting the parties involved and clarifying objectives and ways of working",
     "By making the project manager accountable for the business case and its benefits"
    ],
    "answer": 2,
    "hint": "Think of reducing ambiguity rather than eliminating it.",
    "why": [
     "Uncertainty is a characteristic of every project; it is managed, not removed in advance.",
     "Projects are temporary and cross-functional, so day-to-day line structures are usually not suited to them.",
     "Correct: project management reduces and manages ambiguity by uniting the parties and clarifying objectives and working practices.",
     "Accountability for the business case lies with the executive, not the project manager."
    ],
    "explain": "Project management exists to reduce and manage ambiguity by bringing the parties together and clarifying objectives and ways of working."
   },
   {
    "id": "concepts-09",
    "topic": "concepts",
    "type": "standard",
    "q": "PRINCE2 is designed to work within any project context. Which is **NOT** part of the project context that PRINCE2 is designed to take into account?",
    "options": [
     "Detailed specialist techniques such as critical path analysis",
     "The organizational and commercial context",
     "The delivery method used to create the products",
     "The scale of the project relative to the organization"
    ],
    "answer": 0,
    "hint": "One option describes something PRINCE2 deliberately leaves to other sources.",
    "why": [
     "Correct: detailed techniques are outside the scope of PRINCE2; they are documented elsewhere.",
     "The organizational and commercial context is part of the project context PRINCE2 works within.",
     "The delivery method is part of the project context; PRINCE2 provides the controlled environment around it.",
     "Scale is part of the project context; PRINCE2 can be simplified for small projects or expanded for large ones."
    ],
    "explain": "The project context covers the organizational and commercial context, delivery method, sustainability requirements and scale. Specialist techniques are out of scope."
   },
   {
    "id": "principles-01",
    "topic": "principles",
    "type": "scenario",
    "q": "The project board sets a cost tolerance of plus or minus 10% for the current stage. It asks the project manager to escalate only if the forecast goes beyond this range. Which principle is being applied?",
    "options": [
     "Manage by stages",
     "Ensure continued business justification",
     "Manage by exception",
     "Define roles, responsibilities and relationships"
    ],
    "answer": 2,
    "hint": "Think about limits of delegated authority.",
    "why": [
     "Manage by stages is about planning and controlling the project stage by stage, with decision points between stages.",
     "Ensure continued business justification is about the project remaining desirable, viable and achievable.",
     "Correct: setting tolerances and escalating only when they are forecast to be exceeded is manage by exception.",
     "Defining roles is about agreed accountabilities and relationships, not about setting tolerance limits."
    ],
    "explain": "Manage by exception: each level works within its tolerances and escalates only when a forecast exceeds them."
   },
   {
    "id": "principles-02",
    "topic": "principles",
    "type": "scenario",
    "q": "Before planning a new project, the project manager reviews the lessons reports of two similar projects and asks colleagues what went wrong on them. Which principle is being applied?",
    "options": [
     "Learn from experience",
     "Tailor to suit the project",
     "Focus on products",
     "Manage by exception"
    ],
    "answer": 0,
    "hint": "Where does the information come from?",
    "why": [
     "Correct: seeking, recording and acting on lessons from earlier projects and throughout this one is learn from experience.",
     "Tailoring adapts the method to the project context; lessons may inform it, but seeking lessons is a separate principle.",
     "Focus on products is about defining and delivering products and their quality requirements.",
     "Manage by exception is about tolerances and escalation, not about reviewing earlier projects."
    ],
    "explain": "Learn from experience applies at the start, during and at the end of a project. Everyone should seek lessons actively rather than wait for them."
   },
   {
    "id": "principles-03",
    "topic": "principles",
    "type": "scenario",
    "q": "The project board decides to authorize only the next stage, after reviewing the results of the current one and the plan for the next. Which principle is being applied?",
    "options": [
     "Manage by exception",
     "Manage by stages",
     "Learn from experience",
     "Focus on products"
    ],
    "answer": 1,
    "hint": "Look at how far ahead the board commits.",
    "why": [
     "Manage by exception concerns tolerances and escalation within an authorized stage or project.",
     "Correct: the project is planned, monitored and controlled stage by stage, with board decision points in between.",
     "Learning from experience may happen at the stage boundary, but committing one stage at a time is manage by stages.",
     "Focus on products is about defining products and their quality requirements before doing the work."
    ],
    "explain": "Manage by stages: the project board commits to one management stage at a time and reviews progress at each stage boundary."
   },
   {
    "id": "principles-04",
    "topic": "principles",
    "type": "scenario",
    "q": "Before estimating effort and costs, the project manager writes product descriptions that include the purpose, composition and quality criteria of each product. Which principle is being applied?",
    "options": [
     "Define roles, responsibilities and relationships",
     "Ensure continued business justification",
     "Tailor to suit the project",
     "Focus on products"
    ],
    "answer": 3,
    "hint": "What is defined first, before any work is planned?",
    "why": [
     "Defining roles is about who does what, not about describing what will be delivered.",
     "Business justification is about why the project is worthwhile, documented in the business case.",
     "Tailoring adapts the method to the project; writing product descriptions is a separate principle.",
     "Correct: focus on products means defining products and their quality requirements first; they drive estimates, resources and schedules."
    ],
    "explain": "Focus on products: product descriptions provide the basis for estimating effort, resource requirements, dependencies and schedules."
   },
   {
    "id": "principles-05",
    "topic": "principles",
    "type": "standard",
    "q": "What must be true for a project to be managed as a PRINCE2 project?",
    "options": [
     "Every management product is produced as a separate document",
     "All seven principles are applied",
     "Each of the seven processes is performed by a different person",
     "The PRINCE2 terminology is used without any changes"
    ],
    "answer": 1,
    "hint": "Some parts of PRINCE2 may be adapted, but one element may never be changed.",
    "why": [
     "Management products can be combined, informal or held in tools; PRINCE2 needs information, not necessarily documents.",
     "Correct: the principles are the guiding obligations; unless all seven are applied, it is not a PRINCE2 project.",
     "Roles and processes can be combined; one person may perform several roles on a small project.",
     "Terminology can be adapted to organizational standards as part of tailoring."
    ],
    "explain": "Everything in PRINCE2 can be tailored except the principles: all seven must be applied."
   },
   {
    "id": "principles-06",
    "topic": "principles",
    "type": "standard",
    "q": "Which statement about responsibility for tailoring PRINCE2 is CORRECT?",
    "options": [
     "The project manager recommends how to tailor the method, and the project board approves it",
     "The project board designs the tailoring, and the project manager approves it",
     "Project assurance decides on tailoring independently of the project manager",
     "Tailoring is agreed once during starting up a project and cannot be changed afterwards"
    ],
    "answer": 0,
    "hint": "One role is responsible and another is accountable.",
    "why": [
     "Correct: the project manager is responsible for tailoring and makes recommendations; the project board is accountable and approves them.",
     "This reverses the roles: the project board approves, it does not design the tailoring.",
     "Project assurance advises and checks, but it does not decide on tailoring.",
     "Tailoring is approved at the end of initiation and revisited whenever a change to the approach is proposed."
    ],
    "explain": "The project manager recommends tailoring after consulting lessons and standards; the project board approves it at the end of initiation and whenever the approach changes."
   },
   {
    "id": "principles-07",
    "topic": "principles",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. How PRINCE2 will be applied and tailored for a particular project is documented in the [?].",
    "options": [
     "project brief",
     "project initiation documentation",
     "project mandate",
     "daily log"
    ],
    "answer": 1,
    "hint": "Think of the product that is assembled during initiation and used to authorize the project.",
    "why": [
     "The project brief is created during starting up a project, before the tailoring has been fully agreed.",
     "Correct: the PID captures how PRINCE2 is applied and tailored for the project.",
     "The project mandate comes from the business layer and triggers the project; it does not describe tailoring.",
     "The daily log is the project manager's diary of informal issues and actions."
    ],
    "explain": "Tailoring decisions are recorded in the project initiation documentation (PID) and approved by the project board."
   },
   {
    "id": "principles-08",
    "topic": "principles",
    "type": "list",
    "q": "Which two statements about tailoring are CORRECT?\n1. Processes can be combined or simplified for a small, simple project.\n2. A principle can be left out if it is not relevant to the project.\n3. Effective project management requires information, but not necessarily documents.\n4. Tailoring is decided at the start and is never revisited.",
    "options": [
     "1 and 2",
     "2 and 4",
     "1 and 3",
     "3 and 4"
    ],
    "answer": 2,
    "hint": "Think about which part of the method can never be tailored away.",
    "why": [
     "Statement 1 is correct, but principles cannot be changed or omitted; all seven must be applied.",
     "Both are wrong: principles cannot be omitted, and tailoring is reviewed whenever a change to the approach is proposed.",
     "Correct: processes and products can be simplified or combined, and the method needs information and decisions rather than documents and meetings.",
     "Statement 3 is correct, but tailoring is approved again whenever the approach changes."
    ],
    "explain": "Tailoring adapts processes, practices and products to the project, but never the principles. Information matters, documents are optional."
   },
   {
    "id": "principles-09",
    "topic": "principles",
    "type": "standard",
    "q": "Which factors does the 'tailor to suit the project' principle take into account?",
    "options": [
     "The number of principles the organization considers relevant",
     "The project's environment, size, complexity, importance, delivery method, team capability and level of risk",
     "The personal preference of the executive for formal meetings and reports",
     "Only the size of the project budget compared with other projects"
    ],
    "answer": 1,
    "hint": "Look for the option that covers the whole project context.",
    "why": [
     "All seven principles always apply; the number of principles is not something to tailor.",
     "Correct: PRINCE2 is tailored to the project environment, size, complexity, importance, delivery method, team capability and risk.",
     "Personal preference is not a tailoring factor; tailoring is based on the project context.",
     "Budget size alone is too narrow; tailoring looks at many aspects of the project context."
    ],
    "explain": "Tailoring makes the method fit the project: environment, size, complexity, importance, delivery method, team capability and level of risk."
   },
   {
    "id": "principles-10",
    "topic": "principles",
    "type": "standard",
    "q": "According to the 'ensure continued business justification' principle, what should happen when a project no longer has a valid justification?",
    "options": [
     "The project manager should reduce the scope until the costs are acceptable",
     "The project should continue until the end of the current stage",
     "The project should be stopped",
     "The senior user should write a new business case to restore the justification"
    ],
    "answer": 2,
    "hint": "The justification must remain valid throughout the life of the project.",
    "why": [
     "Changing scope is a decision for the board within change control; it is not the automatic response.",
     "Continuing to the end of a stage without justification wastes investment; the project should not continue.",
     "Correct: a PRINCE2 project must remain justified; if it does not, it should be stopped.",
     "The business case is owned by the executive, and rewriting it to fit the project does not create justification."
    ],
    "explain": "A project needs a justifiable reason to start and that justification must stay valid. If it disappears, the project should be stopped."
   },
   {
    "id": "principles-11",
    "topic": "principles",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. A PRINCE2 project establishes limits of delegated authority by defining [?] for performance against its plans.",
    "options": [
     "baselines",
     "forecasts",
     "benchmarks",
     "tolerances"
    ],
    "answer": 3,
    "hint": "It is the permissible deviation before escalation is needed.",
    "why": [
     "Baselines are the approved versions of products that are subject to change control.",
     "Forecasts predict where the project will end up; they are compared with the limits, but they are not the limits.",
     "Benchmarks compare performance with other projects or standards; they do not delegate authority.",
     "Correct: tolerances set the limits of delegated authority; this is the 'manage by exception' principle."
    ],
    "explain": "Tolerances are the permissible deviations above and below a plan's targets. They define each management level's authority."
   },
   {
    "id": "principles-12",
    "topic": "principles",
    "type": "standard",
    "q": "The 'define roles, responsibilities and relationships' principle requires a structure that engages which three stakeholder interests?",
    "options": [
     "Business, user and supplier",
     "Programme, portfolio and project",
     "Executive, project manager and team manager",
     "Customer, regulator and supplier"
    ],
    "answer": 0,
    "hint": "These three interests are also represented on the project board.",
    "why": [
     "Correct: a PRINCE2 project engages the business, user and supplier interests in its organization structure.",
     "Programme and portfolio are possible contexts for a project, not the stakeholder interests it must engage.",
     "These are roles at different management levels, not the three stakeholder interests.",
     "Regulators may be stakeholders, but the three principal interests are business, user and supplier."
    ],
    "explain": "PRINCE2 engages three stakeholder interests: business (executive), user (senior user) and supplier (senior supplier)."
   },
   {
    "id": "principles-13",
    "topic": "principles",
    "type": "standard",
    "q": "What is a key benefit of the 'manage by exception' principle for senior management?",
    "options": [
     "It removes the need for the project board to approve each stage",
     "It allows the project manager to change the project tolerances when needed",
     "It lets team managers report directly to the project board on deviations",
     "It saves senior management time without removing their control"
    ],
    "answer": 3,
    "hint": "Think about decisions being made at the right level.",
    "why": [
     "Stage authorization remains a board decision; manage by exception works alongside manage by stages.",
     "The project manager works within tolerances set by the project board and cannot change them.",
     "Team managers report to the project manager; escalation follows the management levels.",
     "Correct: management by exception uses senior management time efficiently while keeping control, so decisions are made at the right level."
    ],
    "explain": "Manage by exception means senior managers are only involved when tolerances are forecast to be exceeded, so they keep control with less time spent."
   },
   {
    "id": "principles-14",
    "topic": "principles",
    "type": "standard",
    "q": "Which is **NOT** one of the seven PRINCE2 principles?",
    "options": [
     "Learn from experience",
     "Plan the whole project in detail at the start",
     "Focus on products",
     "Tailor to suit the project"
    ],
    "answer": 1,
    "hint": "PRINCE2 recognizes that it is hard to plan far ahead in detail.",
    "why": [
     "Learn from experience is one of the seven principles.",
     "Correct: PRINCE2 plans in detail only as far as the planning horizon allows, which is one reason for managing by stages.",
     "Focus on products is one of the seven principles.",
     "Tailor to suit the project is one of the seven principles."
    ],
    "explain": "The seven principles: continued business justification, learn from experience, defined roles, manage by stages, manage by exception, focus on products, tailor to suit the project."
   },
   {
    "id": "principles-15",
    "topic": "principles",
    "type": "scenario",
    "q": "Halfway through a stage, a competitor launches a cheaper product and the expected benefits of the project fall sharply. The executive asks for the business case to be reviewed to decide whether the investment is still worthwhile. Which principle is being applied?",
    "options": [
     "Manage by stages",
     "Learn from experience",
     "Ensure continued business justification",
     "Focus on products"
    ],
    "answer": 2,
    "hint": "What is being checked: the plan, the products or the reason for the investment?",
    "why": [
     "Manage by stages is about committing one stage at a time; here the trigger is a change in the justification mid-stage.",
     "Learn from experience is about lessons; here the issue is whether the project is still worth doing.",
     "Correct: the justification must remain valid throughout; the business case is reviewed to confirm the project is still desirable, viable and achievable.",
     "Focus on products is about defining and delivering products, not about the investment decision."
    ],
    "explain": "Ensure continued business justification: whenever something affects the benefits, costs or risks, check whether the project is still worth the investment."
   },
   {
    "id": "people-change-01",
    "topic": "people-change",
    "type": "standard",
    "q": "In PRINCE2, what does the 'people' element cover?",
    "options": [
     "Only the members of the project management team and their roles",
     "Those working on the project and the relationships between them, as well as those impacted by the project",
     "Only the stakeholders outside the project team who will use the products",
     "The project board and the project manager, who direct and manage the project"
    ],
    "answer": 1,
    "hint": "It is broader than the team itself.",
    "why": [
     "The project management team is included, but people impacted by the project are also part of the element.",
     "Correct: 'people' covers those working on the project, their relationships, and those impacted by the project.",
     "People outside the team are included, but so are the people working on the project.",
     "Directing and managing roles are part of it, but the element also covers delivery teams and everyone impacted."
    ],
    "explain": "People are at the centre of PRINCE2: both those who work on the project and those who are affected by the change it delivers."
   },
   {
    "id": "people-change-02",
    "topic": "people-change",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. A [?] is any individual, group or organization that can affect, be affected by, or perceive itself to be affected by the project.",
    "options": [
     "key influencer",
     "user",
     "stakeholder",
     "customer"
    ],
    "answer": 2,
    "hint": "The definition includes anyone who merely perceives an effect.",
    "why": [
     "A key influencer is a particular kind of stakeholder who can shape opinions; the definition is broader.",
     "Users are one stakeholder group: those who will use or be affected by the products.",
     "Correct: a stakeholder is anyone who can affect, is affected by, or perceives themselves to be affected by the project.",
     "A customer is one possible stakeholder, typically the party paying for the products."
    ],
    "explain": "Stakeholders include everyone who can affect the project, is affected by it, or believes they are affected by it."
   },
   {
    "id": "people-change-03",
    "topic": "people-change",
    "type": "standard",
    "q": "What is the purpose of the change management approach?",
    "options": [
     "To describe how proposed changes to the project baseline are recorded, assessed and approved",
     "To define the means and frequency of communication with stakeholders",
     "To establish the target organizational state and how the business will move to it from the current state",
     "To describe the actions and controls that ensure sustainability targets are achieved"
    ],
    "answer": 2,
    "hint": "This is about the change that the business itself must go through.",
    "why": [
     "Controlling changes to the baseline is covered by the issue management approach.",
     "Means and frequency of communication are described in the communication management approach.",
     "Correct: it sets out the target state and how the business moves from the current state, through any interim states.",
     "Sustainability targets are covered by the sustainability management approach."
    ],
    "explain": "The change management approach describes the current, interim and target states and the activities, resources and responsibilities for the transition."
   },
   {
    "id": "people-change-04",
    "topic": "people-change",
    "type": "scenario",
    "q": "A project manager is describing how the call centre works today, how it will operate temporarily during migration, and how it will work after go-live, including the training needed. Which management product is being developed?",
    "options": [
     "Communication management approach",
     "Benefits management approach",
     "Issue management approach",
     "Change management approach"
    ],
    "answer": 3,
    "hint": "Look at the three states that are being described.",
    "why": [
     "The communication management approach covers how and how often to communicate, not the organizational states.",
     "The benefits management approach covers how outcomes and benefits are measured and confirmed.",
     "The issue management approach covers how issues and changes to the baseline are handled.",
     "Correct: describing current, interim and target states and the enabling activities is the change management approach."
    ],
    "explain": "The change management approach (part of the PID) covers the current, interim and target states and how the organization transitions between them."
   },
   {
    "id": "people-change-05",
    "topic": "people-change",
    "type": "standard",
    "q": "Why is change management important to the success of a project?",
    "options": [
     "Because every change to the project baseline must be approved by the project board",
     "Because the project delivers change that affects people's routines, and performance depends on how well that change is implemented",
     "Because the project manager is responsible for realizing all benefits after the project closes",
     "Because a change budget must always be set before the project is authorized"
    ],
    "answer": 1,
    "hint": "Think about the people whose daily work changes.",
    "why": [
     "Approving changes to the baseline is change control within the issues practice, not change management.",
     "Correct: projects change people's business-as-usual activities; how well that change lands drives project performance.",
     "Benefits after closure are the responsibility of the business (via the senior user), not the project manager.",
     "A change budget is optional and relates to change control, not to organizational change management."
    ],
    "explain": "Change management is how an organization transitions from its current to its target state. A project succeeds only when people actually adopt the change."
   },
   {
    "id": "people-change-06",
    "topic": "people-change",
    "type": "standard",
    "q": "Which statement about project culture is CORRECT?",
    "options": [
     "At the start it tends to reflect the organization's culture, and a distinct project culture may emerge over time",
     "It is set by the executive at the start and should not change during the project",
     "It matters only when external suppliers are part of the project team",
     "It should always be identical to the culture of the commissioning organization"
    ],
    "answer": 0,
    "hint": "Culture evolves as relationships and key influencers change.",
    "why": [
     "Correct: project culture starts out like the organization's and can develop its own character as the project evolves.",
     "Culture cannot be fixed by one person; it evolves with key influencers and relationships.",
     "Culture affects every project, not just those with external suppliers.",
     "A distinct project culture may emerge; ways of working must stay aligned with the wider ecosystem, not identical to it."
    ],
    "explain": "Project culture usually mirrors the organization at first, but it can evolve. Keep the shared understanding of the project valid as it does."
   },
   {
    "id": "people-change-07",
    "topic": "people-change",
    "type": "scenario",
    "q": "A department head believes the project will reduce their team's influence and keeps delaying the input the project needs. What should the project manager do first?",
    "options": [
     "Remove the department head from all project communication to avoid further delays",
     "Raise an exception report to the project board straight away",
     "Engage the department head to understand their perceptions and concerns",
     "Ignore the delays, because the department head has no formal project role"
    ],
    "answer": 2,
    "hint": "Each stakeholder sees the project as either advancing or threatening their position.",
    "why": [
     "Cutting a stakeholder out usually increases opposition; communication should include listening, not exclusion.",
     "An exception report is only needed when a tolerance is forecast to be exceeded, which is not stated here.",
     "Correct: stakeholder buy-in is crucial; understanding perceptions and concerns is the starting point for engagement.",
     "People without a formal role can still block a project; they must be engaged, not ignored."
    ],
    "explain": "Without buy-in, stakeholders may oppose and even block a project. Engagement starts with listening to their perceptions and concerns."
   },
   {
    "id": "people-change-08",
    "topic": "people-change",
    "type": "list",
    "q": "Which two statements about the organizational and project ecosystems are CORRECT?\n1. The project ecosystem develops as a distinct entity with an effective interface to the organizational ecosystem.\n2. People affected by the project who are outside the project team are not part of either ecosystem.\n3. At closure, the project's products and people transition into the organizational ecosystem.\n4. The organizational ecosystem only needs to be understood at the start of the project.",
    "options": [
     "1 and 3",
     "1 and 2",
     "2 and 4",
     "3 and 4"
    ],
    "answer": 0,
    "hint": "The organizational ecosystem matters both at the beginning and at the end.",
    "why": [
     "Correct: the project ecosystem is designed as a distinct entity aligned with the organization, and it transitions back into it at closure.",
     "Statement 1 is correct, but people affected by the project are part of the organizational ecosystem and are stakeholders.",
     "Both are wrong: affected people are part of the organizational ecosystem, and it must be understood at the end as well as the start.",
     "Statement 3 is correct, but the organizational ecosystem also has to be understood when the project closes."
    ],
    "explain": "The project ecosystem is a temporary, distinct entity that interfaces with the organizational ecosystem and transitions back into it at closure."
   },
   {
    "id": "people-change-09",
    "topic": "people-change",
    "type": "standard",
    "q": "Which statement about project stakeholders is CORRECT?",
    "options": [
     "Only people with a formal role in the project management team are stakeholders",
     "Suppliers are not stakeholders because they are paid to deliver the products",
     "Stakeholders are identified once during starting up a project and the list then stays fixed",
     "Stakeholders can be inside or outside the business, for example regulators or unions"
    ],
    "answer": 3,
    "hint": "Think beyond the three principal interests of business, user and supplier.",
    "why": [
     "Many stakeholders have no formal role; they are impacted by or critical to the project.",
     "Suppliers are one of the three principal stakeholder interests and can be external to the business.",
     "Stakeholders and key influencers change as the project progresses, so engagement is ongoing.",
     "Correct: besides business, user and supplier, stakeholders may include government, regulators, unions and others."
    ],
    "explain": "PRINCE2 names three principal stakeholder interests (business, user, supplier), but many other groups inside and outside the business can be stakeholders."
   },
   {
    "id": "people-change-10",
    "topic": "people-change",
    "type": "scenario",
    "q": "Warehouse staff are not in the project team, but they will have to build a new scanning system into their daily routines after delivery. How does PRINCE2 view these warehouse staff?",
    "options": [
     "As team members who should report to a team manager",
     "As people affected by the project who contribute indirectly and must be led across organizational boundaries",
     "As project support, because they will help with the administration of the new system",
     "As outside the scope of the project because they have no formal role"
    ],
    "answer": 1,
    "hint": "They are not in the team, but the change still depends on them.",
    "why": [
     "They are not formally assigned to the project, so they do not report to a team manager.",
     "Correct: people affected by the project may contribute directly or indirectly, such as by integrating products into their area, and need leadership beyond formal authority.",
     "Project support provides administrative and specialist services to the project management team.",
     "People affected by the change are part of the people element and are stakeholders, even without a formal role."
    ],
    "explain": "Leading across organizational boundaries means influencing people who are affected by the project but are outside its formal authority."
   },
   {
    "id": "people-change-11",
    "topic": "people-change",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The change management approach and the communication management approach are both part of the [?].",
    "options": [
     "project brief",
     "project initiation documentation",
     "project log",
     "business case"
    ],
    "answer": 1,
    "hint": "Think of where all management approaches are brought together.",
    "why": [
     "The project brief is created in starting up a project; the approaches are developed during initiation.",
     "Correct: all management approaches, including change and communication, form part of the PID.",
     "The project log contains the registers and logs (risk, issue, quality, product, daily, lessons), not the approaches.",
     "The business case documents the justification; it does not contain the management approaches."
    ],
    "explain": "The PID brings together the management approaches, including change management and communication management."
   },
   {
    "id": "people-change-12",
    "topic": "people-change",
    "type": "standard",
    "q": "When deciding how much detail to put in the change management approach, which should be considered?",
    "options": [
     "The skills needed during and after the transition, and which areas of the organization will be impacted",
     "The number of requests for change expected during the project",
     "How often checkpoint reports will be produced by the team managers",
     "The size of the risk budget compared with the change budget"
    ],
    "answer": 0,
    "hint": "Focus on the people and areas that go through the change.",
    "why": [
     "Correct: considerations include skills and capabilities during and after transition, impacted areas, key relationships and the evolving culture.",
     "Requests for change relate to change control of the baseline, not to organizational change.",
     "Checkpoint frequency is agreed in work packages as part of progress control.",
     "Risk and change budgets are financial controls, not factors in the change management approach."
    ],
    "explain": "The change management approach should reflect the capabilities needed, the impacted areas, key relationships and how culture is changing."
   },
   {
    "id": "people-teams-01",
    "topic": "people-teams",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. [?] is instructing the execution of tasks in line with agreed ways of working.",
    "options": [
     "Leadership",
     "Co-creation",
     "Management",
     "Collaboration"
    ],
    "answer": 2,
    "hint": "Compare 'instructing' with 'motivating'.",
    "why": [
     "Leadership is motivating people to achieve the project's objectives, best done through collaboration.",
     "Co-creation involves users and key influencers in designing products and ways of working.",
     "Correct: management is instructing the execution of tasks in line with agreed ways of working.",
     "Collaboration is people across the project ecosystem working together towards the project's objectives."
    ],
    "explain": "Leadership motivates people towards the objectives. Management instructs the execution of tasks in line with agreed ways of working. Projects need both."
   },
   {
    "id": "people-teams-02",
    "topic": "people-teams",
    "type": "scenario",
    "q": "Before rollout, the project manager invites future users and key influencers to design the new onboarding process together with the project team, so that the process will actually be adopted. Which concept is being applied?",
    "options": [
     "Change control",
     "Co-creation",
     "Project assurance",
     "Delegation"
    ],
    "answer": 1,
    "hint": "Users and influencers help design both the product and the way of working.",
    "why": [
     "Change control handles proposed changes to the baseline; it is not about joint design with users.",
     "Correct: co-creation is a form of collaboration that involves users and key influencers in design, so the result is adopted.",
     "Project assurance independently checks the project on behalf of the board; it does not co-design products.",
     "Delegation passes authority to a lower level within tolerances; here the users are designing together with the team."
    ],
    "explain": "Co-creation involves users and key influencers in designing products and ways of working, which increases adoption."
   },
   {
    "id": "people-teams-03",
    "topic": "people-teams",
    "type": "scenario",
    "q": "A senior engineer assigned to the project outranks the project manager in the line organization and often gives priority to departmental work. What does PRINCE2 say about leading in this kind of situation?",
    "options": [
     "The project manager should raise an exception report, because team availability is a tolerance",
     "The project board should automatically replace the engineer with a more junior person",
     "The project manager should rely on formal authority and give direct instructions",
     "The project manager often has to rely on the ability to influence and motivate people"
    ],
    "answer": 3,
    "hint": "In a temporary team, the real power structure may differ from the formal one.",
    "why": [
     "Team availability is not a PRINCE2 tolerance; exceptions concern the seven performance targets.",
     "Replacing team members is not an automatic response; the challenge is a normal part of leading project teams.",
     "Formal authority is limited in temporary, cross-functional teams with multiple reporting lines.",
     "Correct: multiple reporting lines, competing priorities and seniority differences mean project managers rely on influence and motivation."
    ],
    "explain": "Temporary teams bring challenges such as competing priorities and senior team members, so leadership through influence matters as much as formal authority."
   },
   {
    "id": "people-teams-04",
    "topic": "people-teams",
    "type": "list",
    "q": "Which two statements about effective project teams are CORRECT?\n1. A team needs a diverse set of capabilities, competencies and perspectives that match the project's needs.\n2. People with the same competencies will always perform a role in the same way.\n3. Ways of working are more effective when they are co-created with the team.\n4. Building social cohesion is only relevant for co-located teams.",
    "options": [
     "1 and 2",
     "2 and 4",
     "3 and 4",
     "1 and 3"
    ],
    "answer": 3,
    "hint": "Think about how people actually behave in different team set-ups.",
    "why": [
     "Statement 1 is correct, but people with the same competencies may perform the same role differently, depending on who they work with.",
     "Both are wrong: performance varies between people and teams, and remote or hybrid teams need extra attention to social cohesion.",
     "Statement 3 is correct, but social cohesion matters for co-located, remote and hybrid teams alike.",
     "Correct: diversity matched to project needs and co-created ways of working help teams perform."
    ],
    "explain": "Effective teams combine diverse capabilities and co-created ways of working. Remote and hybrid teams may need extra work on social cohesion."
   },
   {
    "id": "people-teams-05",
    "topic": "people-teams",
    "type": "standard",
    "q": "What is cultural intelligence?",
    "options": [
     "The capability to relate and work across cultures within the organizational ecosystem",
     "The set of shared attitudes, values and goals of the project team",
     "The process of designing products together with users and key influencers",
     "A record of lessons about culture captured in the lessons log"
    ],
    "answer": 0,
    "hint": "It is a capability of a person, not a description of the team.",
    "why": [
     "Correct: cultural intelligence is the ability to relate and work across cultures, needed when leading beyond formal authority.",
     "Shared attitudes, values and goals describe culture itself, not the capability to work across cultures.",
     "Designing products together with users and key influencers is co-creation.",
     "The lessons log records lessons of all kinds; cultural intelligence is a personal capability."
    ],
    "explain": "Leading people beyond the project's direct authority, often across organizational boundaries, requires cultural intelligence."
   },
   {
    "id": "people-teams-06",
    "topic": "people-teams",
    "type": "standard",
    "q": "What is the purpose of the communication management approach?",
    "options": [
     "To establish the target organizational state and the transition to it",
     "To define the means and frequency of communication with, and feedback from, the project ecosystem",
     "To describe how the project's products will be reviewed and approved",
     "To describe how baselines will be established and protected"
    ],
    "answer": 1,
    "hint": "It creates a controlled flow of information in both directions.",
    "why": [
     "The target state and transition are covered by the change management approach.",
     "Correct: it defines how and how often the project communicates and receives feedback, creating a controlled, bidirectional flow of information.",
     "Reviewing and approving products is covered by the quality management approach.",
     "Baselines and their control are covered by the issue management approach."
    ],
    "explain": "The communication management approach supports stakeholder engagement through a controlled, two-way flow of information."
   },
   {
    "id": "people-teams-07",
    "topic": "people-teams",
    "type": "list",
    "q": "Which two statements describe what an effective communication management approach should do?\n1. Focus on listening and understanding concerns as much as on broadcasting messages.\n2. Involve key influencers in shaping messages.\n3. Use a single fixed format for all information so that it stays consistent.\n4. Be designed for co-located teams, because remote teams communicate informally.",
    "options": [
     "1 and 2",
     "2 and 3",
     "3 and 4",
     "1 and 4"
    ],
    "answer": 0,
    "hint": "Good communication is two-way and uses whoever has influence.",
    "why": [
     "Correct: listening to perceptions and concerns, and involving key influencers, make communication effective.",
     "Statement 2 is correct, but information should be offered in multiple formats rather than one.",
     "Both are wrong: multiple formats are recommended, and the approach must be adapted for co-located, remote and hybrid teams.",
     "Statement 1 is correct, but the approach should be adapted to remote and hybrid teams too."
    ],
    "explain": "Communication should listen as well as broadcast, use key influencers, offer multiple formats and suit co-located, remote and hybrid teams."
   },
   {
    "id": "people-teams-08",
    "topic": "people-teams",
    "type": "scenario",
    "q": "Team members are spread across three countries and only meet online. The project manager notices that there is little informal contact and that misunderstandings are increasing. What should the project manager do?",
    "options": [
     "Raise an exception report, because misunderstandings are an exception",
     "Reduce how often the team communicates, so that fewer misunderstandings occur",
     "Plan extra activities to build social cohesion and adapt communication for remote working",
     "Change the delivery approach to linear-sequential so that less coordination is needed"
    ],
    "answer": 2,
    "hint": "Virtual teams may need more effort to work well together.",
    "why": [
     "An exception concerns a forecast breach of tolerances, not team dynamics.",
     "Communicating less tends to increase misunderstandings rather than reduce them.",
     "Correct: when teams are virtual or hybrid, building social cohesion may need additional activities and adapted communication.",
     "The delivery approach depends on the products and context, not on fixing team communication."
    ],
    "explain": "Remote and hybrid teams need deliberate team-building and communication that suits how they work."
   },
   {
    "id": "people-teams-09",
    "topic": "people-teams",
    "type": "standard",
    "q": "People factors such as behaviour, culture and relationships are built into the PRINCE2 processes across four organizational layers. Which are these four layers?",
    "options": [
     "Starting, initiating, controlling and closing",
     "Business, user, supplier and team",
     "Strategic, tactical, operational and technical",
     "Commissioning, directing, managing and delivering"
    ],
    "answer": 3,
    "hint": "The top layer is outside the project management team.",
    "why": [
     "These are parts of process names, not organizational layers.",
     "Business, user and supplier are the three project interests; they are represented within the layers.",
     "These are general management levels, not the PRINCE2 layers.",
     "Correct: commissioning (business layer), directing (project board), managing (project manager) and delivering (team managers)."
    ],
    "explain": "The four layers are commissioning, directing, managing and delivering. The processes explain how people interface between them."
   },
   {
    "id": "people-teams-10",
    "topic": "people-teams",
    "type": "standard",
    "q": "Which management products most directly help build an effective team by making clear who does what and who reports to whom?",
    "options": [
     "The project management team structure and the role descriptions",
     "The risk register and the issue register",
     "The checkpoint reports and the highlight reports",
     "The product register and the quality register"
    ],
    "answer": 0,
    "hint": "Look for the products of the organization practice.",
    "why": [
     "Correct: the team structure and role descriptions define roles, responsibilities and reporting lines.",
     "These registers record risks and issues; they do not define roles.",
     "These reports communicate progress; they do not define who does what.",
     "These registers track products and quality activities, not team roles."
    ],
    "explain": "Effective teams are supported by the project plan, the team structure and role descriptions, the communication management approach, the PID and product-based planning."
   },
   {
    "id": "people-teams-11",
    "topic": "people-teams",
    "type": "standard",
    "q": "Which is **NOT** a typical challenge of leading a temporary project team?",
    "options": [
     "The actual power structure differs from the formal authority of the project manager",
     "Team members have competing priorities from their line roles",
     "Team members are more senior than the project manager",
     "All team members come from the same department and reporting line"
    ],
    "answer": 3,
    "hint": "Projects typically work across organizational boundaries.",
    "why": [
     "This is a typical challenge: formal authority and real power often differ on projects.",
     "This is a typical challenge: people may have to balance project work with their other duties.",
     "This is a typical challenge and can cause hierarchical tension.",
     "Correct: this is not typical. Project teams are usually cross-functional, with multiple reporting lines."
    ],
    "explain": "Temporary, cross-functional teams bring challenges: limited formal power, multiple reporting lines, competing priorities and seniority tension."
   },
   {
    "id": "people-teams-12",
    "topic": "people-teams",
    "type": "scenario",
    "q": "A project board has worked with a project manager on two earlier projects and has a high level of trust in them. As a result, it sets wider stage tolerances than it normally would. Which principle does this people aspect relate to most directly?",
    "options": [
     "Manage by stages",
     "Manage by exception",
     "Learn from experience",
     "Focus on products"
    ],
    "answer": 1,
    "hint": "What is being widened here?",
    "why": [
     "Manage by stages concerns committing one stage at a time, not how much authority is delegated.",
     "Correct: the amount of delegation through tolerances often depends on the confidence and trust in key relationships.",
     "The board's past experience plays a role, but the principle that sets limits of authority is manage by exception.",
     "Focus on products concerns product definitions and quality requirements, not delegation."
    ],
    "explain": "People and principles interact: the level of trust in relationships often determines how much authority is delegated through tolerances."
   },
   {
    "id": "business-case-01",
    "topic": "business-case",
    "type": "standard",
    "q": "What is the purpose of the business case practice?",
    "options": [
     "To document the user's requirements and establish how they will be met",
     "To establish mechanisms to judge whether the project is, and remains, desirable, viable and achievable",
     "To define the project's structure of accountability and responsibilities",
     "To define the products to be delivered and the means to deliver them"
    ],
    "answer": 1,
    "hint": "Think of supporting the decision to keep investing.",
    "why": [
     "Documenting user requirements and how they will be met is the purpose of the quality practice.",
     "Correct: the business case practice supports decisions on continued investment by judging desirability, viability and achievability.",
     "Defining accountability and responsibilities (the 'who') is the purpose of the organization practice.",
     "Defining products and the means to deliver them is the purpose of the plans practice."
    ],
    "explain": "The business case practice answers the 'why': is the project (still) desirable, viable and achievable enough to keep investing in?"
   },
   {
    "id": "business-case-02",
    "topic": "business-case",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. A [?] is the measurable improvement resulting from an outcome that is perceived as an advantage by the investing organization and contributes to one or more business objectives.",
    "options": [
     "capability",
     "benefit",
     "output",
     "outcome"
    ],
    "answer": 1,
    "hint": "It is measurable and comes at the end of the chain.",
    "why": [
     "A capability is the completed set of project outputs needed to deliver an outcome.",
     "Correct: a benefit is the measurable improvement from an outcome, contributing to business objectives.",
     "An output is the tangible or intangible deliverable of an activity, such as a new system.",
     "An outcome is the result of change, affecting real-world behaviour or circumstances; the benefit is its measurable improvement."
    ],
    "explain": "Output \u2192 capability \u2192 outcome \u2192 benefit. A benefit is the measurable improvement that an outcome brings."
   },
   {
    "id": "business-case-03",
    "topic": "business-case",
    "type": "scenario",
    "q": "A project delivers a new customer relationship system. As a result, sales staff now answer customer questions within one day instead of three, and annual customer retention rises by 5%. How should 'sales staff now answer customer questions within one day' be classified?",
    "options": [
     "Output",
     "Benefit",
     "Outcome",
     "Capability"
    ],
    "answer": 2,
    "hint": "It describes changed behaviour, but it is not yet the measurable gain for the business.",
    "why": [
     "The output is the new customer relationship system itself.",
     "The benefit is the measurable improvement for the business: the 5% rise in customer retention.",
     "Correct: faster answers are the result of the change in how people work, which is an outcome.",
     "The capability is the completed set of outputs (the working system) that makes the outcome possible."
    ],
    "explain": "Outputs are what the project delivers, outcomes are the resulting changes in behaviour, and benefits are the measurable improvements."
   },
   {
    "id": "business-case-04",
    "topic": "business-case",
    "type": "scenario",
    "q": "Two offices are merged into one site. This will improve joint working, but some staff will have a longer commute. The business expects this effect and has given it a value in the investment appraisal. What is the longer commute?",
    "options": [
     "A threat",
     "A dis-benefit",
     "An issue",
     "An off-specification"
    ],
    "answer": 1,
    "hint": "Is the effect uncertain, or expected?",
    "why": [
     "A threat is uncertain and may never happen; the longer commute is an expected consequence.",
     "Correct: a dis-benefit is an expected, measurable negative result of an outcome, and it must be valued in the investment appraisal.",
     "An issue is an event that has happened and needs management consideration; this is a planned consequence.",
     "An off-specification is a product that does not meet its quality specifications."
    ],
    "explain": "Dis-benefits are expected negative consequences. Risks are uncertain. Value dis-benefits and include them in the business case."
   },
   {
    "id": "business-case-05",
    "topic": "business-case",
    "type": "standard",
    "q": "What is the key difference between a dis-benefit and a risk?",
    "options": [
     "A dis-benefit is an expected consequence, while a risk is uncertain and may never happen",
     "A dis-benefit only affects suppliers, while a risk affects the business",
     "A dis-benefit is recorded in the risk register, while a risk is recorded in the business case",
     "A dis-benefit can be avoided with a risk response, while a risk cannot"
    ],
    "answer": 0,
    "hint": "Think about certainty.",
    "why": [
     "Correct: dis-benefits are expected results of an outcome; risks are uncertain events.",
     "Dis-benefits are perceived as negative by the investing organization or stakeholders, not only by suppliers.",
     "Dis-benefits are valued in the business case; risks are recorded in the risk register.",
     "Risk responses apply to risks; dis-benefits are expected and are accounted for in the investment appraisal."
    ],
    "explain": "A dis-benefit is certain enough to be valued in the business case; a risk is uncertain and is managed through the risk practice."
   },
   {
    "id": "business-case-06",
    "topic": "business-case",
    "type": "standard",
    "q": "Which role is responsible for the business case and the continued business justification of the project?",
    "options": [
     "Senior user",
     "Project manager",
     "Project assurance",
     "Executive"
    ],
    "answer": 3,
    "hint": "It is the single point of accountability for the project.",
    "why": [
     "The senior user specifies the benefits and ensures they are realized, but does not own the business case.",
     "The project manager prepares and updates the business case on the executive's behalf, but is not responsible for it.",
     "Project assurance checks the business case independently; it does not own it.",
     "Correct: the executive secures funding and is responsible for the business case and continued business justification."
    ],
    "explain": "The executive owns the business case. The project manager helps prepare it, and the senior user specifies the benefits."
   },
   {
    "id": "business-case-07",
    "topic": "business-case",
    "type": "standard",
    "q": "In which process is the outline business case prepared?",
    "options": [
     "Initiating a project",
     "Starting up a project",
     "Managing a stage boundary",
     "Directing a project"
    ],
    "answer": 1,
    "hint": "It is based on information from the project mandate, before initiation is authorized.",
    "why": [
     "In initiating a project, the outline business case is developed into the full business case.",
     "Correct: the outline business case is prepared in starting up a project, based on the project mandate.",
     "In managing a stage boundary, the business case is updated, not created in outline.",
     "In directing a project, the project board uses the outline business case to decide on initiation; it does not prepare it."
    ],
    "explain": "Outline business case: starting up a project. Full business case: initiating a project. Updated business case: at each stage boundary."
   },
   {
    "id": "business-case-08",
    "topic": "business-case",
    "type": "list",
    "q": "Which two statements about the steps of the business case technique are CORRECT?\n1. 'Develop' explores options to get the right information for investment appraisal decisions.\n2. 'Confirm' mostly takes place after the project has closed.\n3. 'Maintain' is the step in which the project board decides whether to authorize the next stage.\n4. 'Check' is used to create the project mandate.",
    "options": [
     "1 and 2",
     "1 and 3",
     "2 and 4",
     "3 and 4"
    ],
    "answer": 0,
    "hint": "The four steps are develop, check, maintain and confirm.",
    "why": [
     "Correct: develop prepares the information for investment decisions, and confirming benefits mostly happens post-project.",
     "Statement 1 is correct, but 'maintain' keeps the business case up to date with actuals and forecasts; it is not a board decision step.",
     "Statement 2 is correct, but the project mandate comes from the business layer; 'check' assesses whether the project is still worthwhile.",
     "Both are wrong: maintain means updating the business case, and the mandate is not created by any business case step."
    ],
    "explain": "Develop (get the information), check (still worthwhile?), maintain (keep up to date) and confirm (benefits realized, mostly after closure)."
   },
   {
    "id": "business-case-09",
    "topic": "business-case",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. The [?] step of the business case technique assesses whether the intended benefits have been, or will be, realized.",
    "options": [
     "develop",
     "check",
     "maintain",
     "confirm"
    ],
    "answer": 3,
    "hint": "This step mostly happens after the project.",
    "why": [
     "Develop explores options and gathers the information needed for investment appraisal.",
     "Check assesses whether the project is still worthwhile.",
     "Maintain keeps the business case updated with actual progress and current forecasts.",
     "Correct: confirm assesses whether benefits have been or will be realized, mostly after closure."
    ],
    "explain": "Benefits are confirmed mostly after the project, although some can be realized earlier when products are released iteratively."
   },
   {
    "id": "business-case-10",
    "topic": "business-case",
    "type": "standard",
    "q": "What is the purpose of the benefits management approach?",
    "options": [
     "To define the actions, reviews and controls that ensure sustainability targets are met",
     "To document the business justification based on costs, benefits and risks",
     "To define the management actions that ensure outcomes are achieved and confirm that benefits are realized",
     "To establish the target organizational state and how the business will move to it"
    ],
    "answer": 2,
    "hint": "It looks beyond delivery to what happens with the outcomes.",
    "why": [
     "This describes the sustainability management approach.",
     "This describes the business case itself.",
     "Correct: the benefits management approach covers the actions needed to achieve the outcomes and to confirm the benefits.",
     "This describes the change management approach."
    ],
    "explain": "The benefits management approach (part of the PID) explains how and when outcomes and benefits will be measured and confirmed, often after the project."
   },
   {
    "id": "business-case-11",
    "topic": "business-case",
    "type": "scenario",
    "q": "The organization has committed to cutting its carbon emissions. The project must record performance targets and tolerances for the emissions of its own work and products. Where should these be documented?",
    "options": [
     "Benefits management approach",
     "Quality management approach",
     "Risk management approach",
     "Sustainability management approach"
    ],
    "answer": 3,
    "hint": "Sustainability is one of the seven performance aspects.",
    "why": [
     "The benefits management approach covers achieving outcomes and confirming benefits, not sustainability targets.",
     "The quality management approach covers quality techniques, standards and responsibilities.",
     "The risk management approach covers how uncertainty will be managed.",
     "Correct: sustainability performance targets and tolerances are documented in the sustainability management approach."
    ],
    "explain": "The sustainability management approach sets out the targets, actions, reviews and controls for sustainability. It supports the business case and links to the organization's ESG goals."
   },
   {
    "id": "business-case-12",
    "topic": "business-case",
    "type": "standard",
    "q": "What is the purpose of the project brief?",
    "options": [
     "To provide a full and firm foundation for the initiation of the project",
     "To authorize the project to deliver its products",
     "To provide the detailed plan for the first delivery stage",
     "To record the lessons that may be useful for future projects"
    ],
    "answer": 0,
    "hint": "It is created before initiation starts.",
    "why": [
     "Correct: the project brief gives a commonly understood, well-defined starting point for initiation.",
     "Project authorization is given by the project board based on the PID, not by the project brief.",
     "Stage plans for delivery stages are produced in managing a stage boundary.",
     "Lessons are recorded in the lessons log and lessons reports."
    ],
    "explain": "The project brief (from starting up a project) is the firm foundation for initiation. Together with the outline business case it supports the decision to initiate."
   },
   {
    "id": "business-case-13",
    "topic": "business-case",
    "type": "standard",
    "q": "Which statement best describes business justification?",
    "options": [
     "Choosing the option with the lowest total project cost",
     "The perceived benefits or importance of the outcomes in proportion to the resources used to achieve them",
     "Confirming that all products have been delivered to their quality specifications",
     "Making sure that the project is completed within its time tolerance"
    ],
    "answer": 1,
    "hint": "It is about value, not just cost.",
    "why": [
     "Business justification is not only about cost; the cheapest option may not offer the best overall value.",
     "Correct: business justification weighs the value of the outcomes against the resources required, selecting the best overall value.",
     "Meeting quality specifications is about quality control and acceptance, not justification.",
     "Delivering on time is one performance target; it does not by itself justify the investment."
    ],
    "explain": "Business justification is about value: the benefits or importance of the outcomes in proportion to the resources needed."
   },
   {
    "id": "business-case-14",
    "topic": "business-case",
    "type": "standard",
    "q": "As a minimum, when should the forecast benefits be checked during the project?",
    "options": [
     "Only during the closing of the project",
     "Only when a request for change is raised",
     "At the end of every stage",
     "Only once, during the initiation stage"
    ],
    "answer": 2,
    "hint": "Think of the regular decision points in a PRINCE2 project.",
    "why": [
     "Waiting until closure would be too late to act on falling benefits.",
     "Requests for change trigger an impact assessment, but benefits must also be checked regularly.",
     "Correct: forecast benefits are checked at least at the end of every stage, and escalated if outside tolerance.",
     "One check at initiation is not enough; justification must remain valid throughout the project."
    ],
    "explain": "Forecast benefits are checked at least at every stage end. If they fall outside tolerance, they are escalated."
   },
   {
    "id": "business-case-15",
    "topic": "business-case",
    "type": "list",
    "q": "Which two statements about the business case are CORRECT?\n1. It is at the centre of the impact assessment of risks, issues and changes.\n2. It only needs to consider the costs of the project.\n3. Dis-benefits should be valued and included in the investment appraisal.\n4. It is fixed once the project has been authorized and is not updated afterwards.",
    "options": [
     "2 and 4",
     "1 and 3",
     "1 and 2",
     "3 and 4"
    ],
    "answer": 1,
    "hint": "The business case is a living product that weighs costs, benefits and risks.",
    "why": [
     "Both are wrong: the business case weighs benefits and risks as well as costs, and it is updated throughout the project.",
     "Correct: every risk, issue and change is assessed against the business case, and dis-benefits must be valued.",
     "Statement 1 is correct, but the business case covers costs, benefits and risks, not only costs.",
     "Statement 3 is correct, but the business case is maintained and updated, for example at every stage boundary."
    ],
    "explain": "The business case is a living product: it is used to assess every risk, issue and change, and it includes benefits, dis-benefits, costs and risks."
   },
   {
    "id": "organization-01",
    "topic": "organization",
    "type": "standard",
    "q": "What is the purpose of the organization practice?",
    "options": [
     "To define and establish the project's structure of accountability and responsibilities",
     "To judge whether the project is desirable, viable and achievable",
     "To facilitate communication and control by defining products and how to deliver them",
     "To identify, assess and control uncertainty"
    ],
    "answer": 0,
    "hint": "This practice answers the question 'who?'.",
    "why": [
     "Correct: the organization practice defines and establishes the structure of accountability and responsibilities.",
     "This is the purpose of the business case practice.",
     "This is the purpose of the plans practice.",
     "This is the purpose of the risk practice."
    ],
    "explain": "The organization practice covers the 'who': roles, responsibilities, accountability and relationships."
   },
   {
    "id": "organization-02",
    "topic": "organization",
    "type": "standard",
    "q": "Which statement about the executive role is CORRECT?",
    "options": [
     "A large project may have several executives to share the accountability",
     "On a small project, the executive and project manager roles can be combined",
     "There is only one executive, and their accountability for the project cannot be delegated",
     "The executive is accountable for the quality of the products delivered by suppliers"
    ],
    "answer": 2,
    "hint": "The executive is the single point of accountability.",
    "why": [
     "There cannot be more than one executive for a project.",
     "The executive role cannot be combined with the project manager role, even on small projects.",
     "Correct: there is one executive, who is ultimately accountable for the project and cannot delegate that accountability.",
     "Accountability for the quality of supplier products lies with the senior supplier."
    ],
    "explain": "One project, one executive. The executive is ultimately accountable, cannot delegate that accountability and cannot also be the project manager."
   },
   {
    "id": "organization-03",
    "topic": "organization",
    "type": "scenario",
    "q": "One member of the project board must make sure that the external IT company commits enough developers to the project, and that the software it delivers is technically sound. Which role is this?",
    "options": [
     "Executive",
     "Senior user",
     "Team manager",
     "Senior supplier"
    ],
    "answer": 3,
    "hint": "This board member represents those who deliver the products.",
    "why": [
     "The executive represents the business interest and owns the business case.",
     "The senior user represents those who will use the products and specifies the benefits.",
     "A team manager delivers work packages but is not a member of the project board.",
     "Correct: the senior supplier secures supplier resources and is accountable for the quality and technical integrity of supplier products."
    ],
    "explain": "The senior supplier represents the supplier interest: resources from suppliers, quality of their products and technical integrity."
   },
   {
    "id": "organization-04",
    "topic": "organization",
    "type": "standard",
    "q": "Which is a responsibility of the senior user?",
    "options": [
     "Securing the funding for the project",
     "Demonstrating to the business that the forecast benefits are on track to be realized",
     "Ensuring the technical integrity of the project",
     "Managing the project on a day-to-day basis"
    ],
    "answer": 1,
    "hint": "This role represents the people who will use the products and gain the benefits.",
    "why": [
     "Securing funding is a responsibility of the executive.",
     "Correct: the senior user specifies the benefits and shows that the forecast benefits are on track.",
     "Technical integrity is the responsibility of the senior supplier.",
     "Day-to-day management is the responsibility of the project manager."
    ],
    "explain": "The senior user represents users: capturing requirements, specifying benefits, monitoring products against requirements and making sure products are handed over and adopted."
   },
   {
    "id": "organization-05",
    "topic": "organization",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The [?] provides the project mandate, identifies the executive and defines the project-level tolerances within which the project board will work.",
    "options": [
     "business layer",
     "project board",
     "senior user",
     "project assurance"
    ],
    "answer": 0,
    "hint": "This level sits outside the project management team.",
    "why": [
     "Correct: the commissioning business layer provides the mandate, appoints the executive and sets project tolerances.",
     "The project board works within the project tolerances; it does not set them.",
     "The senior user is a project board role representing users.",
     "Project assurance checks the project on behalf of the board; it does not commission the project."
    ],
    "explain": "The business layer (commissioning) sits outside the project management team and sets project-level tolerances. It also decides on any breach of them."
   },
   {
    "id": "organization-06",
    "topic": "organization",
    "type": "standard",
    "q": "Which combination of roles is **NOT** allowed in PRINCE2?",
    "options": [
     "Executive and senior user",
     "Project manager and team manager",
     "Executive and project manager",
     "Project manager and project support"
    ],
    "answer": 2,
    "hint": "One combination would remove the separation between directing and managing.",
    "why": [
     "On smaller projects, the executive role can be combined with the senior user role.",
     "On small projects, the project manager may also perform the team manager role.",
     "Correct: the executive role cannot be combined with the project manager role.",
     "Project support is the project manager's responsibility, and the project manager may perform it."
    ],
    "explain": "Roles can be combined as long as responsibilities are allocated. The executive and project manager roles may never be combined, and combining senior user and senior supplier is not recommended."
   },
   {
    "id": "organization-07",
    "topic": "organization",
    "type": "standard",
    "q": "Which statement about project assurance is CORRECT?",
    "options": [
     "Project assurance is the responsibility of the project manager",
     "When project assurance tasks are delegated, the project board members remain accountable",
     "Project assurance is another name for quality assurance",
     "Project support can perform project assurance to reduce costs"
    ],
    "answer": 1,
    "hint": "Board members can hand over the work, but not the accountability.",
    "why": [
     "Project assurance is the responsibility of the project board, independent of the project manager.",
     "Correct: board members are accountable for assurance of their areas, even when assurance tasks are delegated.",
     "Quality assurance is usually an independent organizational function; project assurance acts for the project board.",
     "Project support must be kept separate from project assurance to keep assurance independent."
    ],
    "explain": "Each board member is accountable for assurance of their own area of interest. Assurance must be independent of the project manager and of project support."
   },
   {
    "id": "organization-08",
    "topic": "organization",
    "type": "scenario",
    "q": "To save money, the project manager proposes that the project support officer also carry out the project assurance checks for the executive. Is this acceptable?",
    "options": [
     "Yes, if the project board agrees to it",
     "Yes, but only on small projects",
     "Yes, if a team manager reviews the results",
     "No, because project support must be kept separate from project assurance"
    ],
    "answer": 3,
    "hint": "Assurance has to be independent of the people who run the project.",
    "why": [
     "Board approval does not solve the problem: assurance would no longer be independent of the project manager.",
     "Even on small projects, project support and project assurance should not be combined.",
     "A team manager review does not restore the independence of assurance.",
     "Correct: project support works for the project manager, so combining it with assurance would undermine its independence."
    ],
    "explain": "Project support is the project manager's responsibility. Keep it separate from project assurance so that assurance stays independent."
   },
   {
    "id": "organization-09",
    "topic": "organization",
    "type": "list",
    "q": "Which two statements about the project board are CORRECT?\n1. It must include the executive, senior user and senior supplier roles.\n2. It sets the stage tolerances for the project manager.\n3. It sets the project-level tolerances for the project.\n4. It manages the project on a day-to-day basis.",
    "options": [
     "3 and 4",
     "2 and 3",
     "1 and 2",
     "1 and 4"
    ],
    "answer": 2,
    "hint": "Each management level sets the tolerances for the level below it.",
    "why": [
     "Both are wrong: project-level tolerances are set by the business layer, and day-to-day management belongs to the project manager.",
     "Statement 2 is correct, but project-level tolerances are set by the business layer.",
     "Correct: every project board includes the three roles and sets stage tolerances to enable management by exception.",
     "Statement 1 is correct, but the project manager manages day to day on the board's behalf."
    ],
    "explain": "The project board (executive, senior user, senior supplier) works within the project tolerances from the business layer and sets the stage tolerances."
   },
   {
    "id": "organization-10",
    "topic": "organization",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. A [?] is a hierarchy of all the work to be done during a project, forming the link between the product breakdown structure and the work packages.",
    "options": [
     "product flow diagram",
     "project management team structure",
     "work breakdown structure",
     "product breakdown structure"
    ],
    "answer": 2,
    "hint": "It breaks down work, not products.",
    "why": [
     "A product flow diagram shows the sequence in which products are developed and their dependencies.",
     "The project management team structure shows who is involved and how they relate.",
     "Correct: the work breakdown structure shows the hierarchy of work and links products to work packages.",
     "The product breakdown structure is a hierarchy of products, not of work."
    ],
    "explain": "Product breakdown structure = hierarchy of products. Work breakdown structure = hierarchy of work, linking products to work packages."
   },
   {
    "id": "organization-11",
    "topic": "organization",
    "type": "standard",
    "q": "To whom is a team manager accountable for delivering the work allocated to them?",
    "options": [
     "The senior supplier",
     "The project manager",
     "The executive",
     "Project assurance"
    ],
    "answer": 1,
    "hint": "Think about who agrees the work package with the team manager.",
    "why": [
     "The senior supplier represents supplier interests on the board, but the team manager works within constraints set by the project manager.",
     "Correct: the team manager delivers work packages within the tolerances and constraints agreed with the project manager.",
     "The executive is accountable for the whole project; team managers do not report directly to the executive.",
     "Project assurance checks the project for the board; it does not allocate work."
    ],
    "explain": "The delivering level (team managers) works within the constraints set by the managing level (project manager)."
   },
   {
    "id": "organization-12",
    "topic": "organization",
    "type": "scenario",
    "q": "Close to the end of the project, the project manager works out how the project's products and people will move into the operational departments, and gathers lessons on how the team was set up. Which step of the organizational design and development technique is this?",
    "options": [
     "Understand the organizational ecosystem",
     "Design the project ecosystem",
     "Develop the project ecosystem",
     "Transition the project into the organizational ecosystem"
    ],
    "answer": 3,
    "hint": "This is the last of the five steps.",
    "why": [
     "Understanding the organizational ecosystem is the first step, done to design the project organization.",
     "Designing the project ecosystem covers team structure, resources, working practices and culture at the start.",
     "Developing the project ecosystem covers implementing and adapting the design, such as onboarding people.",
     "Correct: at closure, products and people transition into the organizational ecosystem, and lessons are incorporated."
    ],
    "explain": "The five steps: understand the organizational ecosystem, design the project ecosystem, develop it, manage changes to it, and transition into the organizational ecosystem."
   },
   {
    "id": "organization-13",
    "topic": "organization",
    "type": "standard",
    "q": "Which management approach describes how products and services from external suppliers will be obtained and how the commercial relationships with them will be managed?",
    "options": [
     "Commercial management approach",
     "Communication management approach",
     "Change management approach",
     "Issue management approach"
    ],
    "answer": 0,
    "hint": "Think of procurement and contracts.",
    "why": [
     "Correct: the commercial management approach covers obtaining products and services from suppliers and managing those commercial relationships.",
     "The communication management approach covers the means and frequency of communication with stakeholders.",
     "The change management approach covers the transition to the target organizational state.",
     "The issue management approach covers how issues and changes to the baseline are handled."
    ],
    "explain": "The commercial management approach is part of the PID and supports the organization practice, for example when bringing supplier capabilities on and off the project."
   },
   {
    "id": "organization-14",
    "topic": "organization",
    "type": "standard",
    "q": "What is the purpose of the project management team structure?",
    "options": [
     "To describe each role's specific responsibilities in detail",
     "To show the hierarchy of the work to be done during the project",
     "To define who is involved in the project, their relationships and how they will work together",
     "To describe how and how often the project will communicate with stakeholders"
    ],
    "answer": 2,
    "hint": "It shows the people and how they relate, not their detailed tasks.",
    "why": [
     "Detailed responsibilities per role are described in the role descriptions.",
     "The hierarchy of work is shown in the work breakdown structure.",
     "Correct: the team structure shows who is involved, their relationships and how they will work together.",
     "Communication means and frequency are covered by the communication management approach."
    ],
    "explain": "Team structure = who and how they relate. Role descriptions = what each role is responsible for. Both are part of the PID."
   },
   {
    "id": "organization-15",
    "topic": "organization",
    "type": "list",
    "q": "Which two statements about the organizational levels are CORRECT?\n1. The project manager manages the project day to day within the constraints set by the project board.\n2. The business layer is part of the project management team.\n3. Team managers manage their element of the work day to day within the constraints set by the project manager.\n4. The project board decides whether to authorize a breach of a project-level tolerance.",
    "options": [
     "1 and 3",
     "2 and 4",
     "1 and 2",
     "3 and 4"
    ],
    "answer": 0,
    "hint": "Three of the four levels form the project management team.",
    "why": [
     "Correct: each level works within the constraints set by the level above it.",
     "Both are wrong: the business layer sits outside the project management team, and it decides on breaches of project tolerances.",
     "Statement 1 is correct, but the business layer is outside the project management team.",
     "Statement 3 is correct, but a breach of project-level tolerance is decided by the business layer."
    ],
    "explain": "Commissioning (business layer, outside the team), directing (project board), managing (project manager) and delivering (team managers)."
   },
   {
    "id": "plans-01",
    "topic": "plans",
    "type": "standard",
    "q": "What is the purpose of the plans practice?",
    "options": [
     "To define the project's structure of accountability and responsibilities",
     "To facilitate communication and control by defining the products to be delivered and the means to deliver them",
     "To establish mechanisms to monitor and compare actual achievements against those planned",
     "To document the user's requirements and how they will be met"
    ],
    "answer": 1,
    "hint": "It covers the what, who, how, where, when and how much.",
    "why": [
     "Defining accountability and responsibilities is the purpose of the organization practice.",
     "Correct: plans facilitate communication and control by defining what will be delivered and how, by whom, when and at what cost.",
     "Comparing actuals with plans is part of the purpose of the progress practice.",
     "Documenting user requirements is the purpose of the quality practice."
    ],
    "explain": "Plans define the 'what' (products) and the means to deliver them (who, how, where, when, how much) to satisfy the business case (why)."
   },
   {
    "id": "plans-02",
    "topic": "plans",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. A [?] is a detailed plan used as the basis for project management control throughout a stage.",
    "options": [
     "project plan",
     "team plan",
     "stage plan",
     "exception plan"
    ],
    "answer": 2,
    "hint": "It is the plan the project manager uses for day-to-day control.",
    "why": [
     "The project plan is high-level and shows the major products for the whole project.",
     "A team plan is optional and is used by a team to organize and control a work package.",
     "Correct: the stage plan is the detailed basis for the project manager's control during a stage.",
     "An exception plan follows an exception report and shows the response to a forecast tolerance breach."
    ],
    "explain": "Project plan (high-level, whole project), stage plan (detailed, current stage), team plan (optional, work package), exception plan (response to an exception)."
   },
   {
    "id": "plans-03",
    "topic": "plans",
    "type": "standard",
    "q": "Which statement about team plans is CORRECT?",
    "options": [
     "They are mandatory for every work package",
     "They are created by the project manager during initiating a project",
     "They replace the stage plan once delivery starts",
     "They are optional and are created in the managing product delivery process"
    ],
    "answer": 3,
    "hint": "Their use depends on the size and complexity of the work.",
    "why": [
     "Team plans are optional; their use depends on the project's size, complexity and resources.",
     "Team plans are produced by team managers when accepting work packages, not during initiation.",
     "The stage plan remains the basis for the project manager's control; team plans sit below it.",
     "Correct: team plans are optional and are created in managing product delivery."
    ],
    "explain": "Team plans are optional. Where used, they are created by the team manager in managing product delivery to organize a work package."
   },
   {
    "id": "plans-04",
    "topic": "plans",
    "type": "scenario",
    "q": "The current stage is forecast to go beyond its cost tolerance. After receiving the exception report, the project board asks for a plan that shows how the project will respond to the situation. Which plan is needed?",
    "options": [
     "Exception plan",
     "Revised team plan",
     "Next stage plan",
     "Benefits management approach"
    ],
    "answer": 0,
    "hint": "It follows directly from an exception report.",
    "why": [
     "Correct: an exception plan follows an exception report and shows the actions to recover from or avoid the forecast deviation.",
     "Team plans are optional and cover a single work package, not the response to a stage exception.",
     "A next stage plan is prepared at the end of a stage for the following stage, not as a response to an exception.",
     "The benefits management approach is about confirming benefits, not responding to a cost exception."
    ],
    "explain": "When a stage or project is in exception, the board may ask for an exception plan, prepared in managing a stage boundary."
   },
   {
    "id": "plans-05",
    "topic": "plans",
    "type": "standard",
    "q": "What happens when the project board approves an exception plan?",
    "options": [
     "It is added to the project plan as an extra stage",
     "It replaces the plan that is in exception and becomes the new baseline",
     "It is kept alongside the original plan for comparison only",
     "It is passed to the business layer for approval before it can be used"
    ],
    "answer": 1,
    "hint": "Think about what happens to the baseline.",
    "why": [
     "An exception plan replaces the plan in exception; it is not added as an extra stage.",
     "Correct: an approved exception plan replaces the plan in exception and becomes the new baselined plan.",
     "The original plan is replaced as the baseline, not kept in parallel as the control basis.",
     "The project board approves exception plans for stages; only project-level exceptions go to the business layer."
    ],
    "explain": "An approved exception plan replaces the plan in exception. It may also require a change to the project plan."
   },
   {
    "id": "plans-06",
    "topic": "plans",
    "type": "standard",
    "q": "In which process is the project plan created?",
    "options": [
     "Starting up a project",
     "Controlling a stage",
     "Initiating a project",
     "Directing a project"
    ],
    "answer": 2,
    "hint": "It is part of the PID.",
    "why": [
     "In starting up a project, the initiation stage plan is created, not the project plan.",
     "In controlling a stage, the stage plan is monitored; the project plan is not created here.",
     "Correct: the project plan is created in initiating a project and updated in managing a stage boundary.",
     "Directing a project is the project board's process; the board approves plans but does not create them."
    ],
    "explain": "The project plan is created in initiating a project and updated at each stage boundary. The initiation stage plan is created in starting up a project."
   },
   {
    "id": "plans-07",
    "topic": "plans",
    "type": "list",
    "q": "Which two statements about management stages and work packages are CORRECT?\n1. Management stages do not overlap.\n2. Ideally, work packages should not span stage boundaries.\n3. Work packages can never run in parallel.\n4. A project must always have at least four management stages.",
    "options": [
     "1 and 3",
     "3 and 4",
     "2 and 4",
     "1 and 2"
    ],
    "answer": 3,
    "hint": "Stages are separated by stop/go decisions; work packages are more flexible.",
    "why": [
     "Statement 1 is correct, but work packages may run in parallel and overlap.",
     "Both are wrong: work packages may run in parallel, and the minimum is two stages.",
     "Statement 2 is correct, but the minimum number of stages is two.",
     "Correct: stages partition the project at decision points, and work packages ideally stay within a stage."
    ],
    "explain": "Management stages do not overlap. Work packages can run in parallel, but ideally do not span a stage boundary."
   },
   {
    "id": "plans-08",
    "topic": "plans",
    "type": "standard",
    "q": "What is the minimum number of management stages in a PRINCE2 project?",
    "options": [
     "One, because a small project can be managed as a single stage",
     "Two: an initiation stage and at least one further stage",
     "Three: initiation, delivery and closure stages",
     "Four: one for each management level"
    ],
    "answer": 1,
    "hint": "The first stage is always the same one.",
    "why": [
     "PRINCE2 always separates initiation from delivery, so one stage is not enough.",
     "Correct: there are at least two stages, the first of which is the initiation stage.",
     "Closing a project happens at the end of the final stage; it is not a separate stage.",
     "Management levels and management stages are different concepts."
    ],
    "explain": "A simple project may have only an initiation stage and one delivery stage. Closing happens within the final stage."
   },
   {
    "id": "plans-09",
    "topic": "plans",
    "type": "scenario",
    "q": "A project will run for three years, but the project manager can only estimate the work reliably for the next four months. How does PRINCE2 deal with this?",
    "options": [
     "By planning the whole project in full detail at the start and adjusting it through change control",
     "By postponing the project plan until all work can be estimated reliably",
     "By using a high-level project plan together with a detailed stage plan for the current stage",
     "By asking each team manager to produce a three-year team plan"
    ],
    "answer": 2,
    "hint": "This is about the planning horizon.",
    "why": [
     "Detailed planning beyond the planning horizon gives false accuracy; PRINCE2 avoids this.",
     "The project plan is created in initiation at a high level; it is not postponed.",
     "Correct: manage by stages keeps detailed plans within the planning horizon; the project plan stays high-level.",
     "Team plans cover work packages, not the whole project, and are optional."
    ],
    "explain": "The planning horizon is how far ahead you can plan accurately. PRINCE2 uses a high-level project plan and detailed stage plans."
   },
   {
    "id": "plans-10",
    "topic": "plans",
    "type": "standard",
    "q": "What is a key benefit of product-based planning?",
    "options": [
     "It reduces the risk of scope being neglected or overlooked",
     "It removes the need for estimates of effort and cost",
     "It replaces the need for management stages",
     "It ensures that work packages never overlap"
    ],
    "answer": 0,
    "hint": "Products are clearly identified before activities are planned.",
    "why": [
     "Correct: identifying and documenting products and their dependencies reduces the risk of missing scope.",
     "Estimates are still needed; product descriptions are the basis for them.",
     "Product-based planning complements management stages; it does not replace them.",
     "Work packages may still run in parallel and overlap."
    ],
    "explain": "Product-based planning starts with the products (focus on products principle) and derives the activities, estimates and schedule from them."
   },
   {
    "id": "plans-11",
    "topic": "plans",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The [?] describes the project's major products and their purpose, including the user's quality expectations and the acceptance criteria and methods for the project.",
    "options": [
     "project brief",
     "work package description",
     "project product description",
     "product description"
    ],
    "answer": 2,
    "hint": "It is about the project's main product as a whole.",
    "why": [
     "The project brief is the foundation for initiation; it includes the project product description but is broader.",
     "A work package description passes responsibility for work to a team manager or team member.",
     "Correct: the project product description covers the major products, user's quality expectations and acceptance criteria.",
     "A product description describes a single product in the plan, not the project's overall product."
    ],
    "explain": "The project product description is created in starting up a project and refined during initiation. It is written for the project plan only."
   },
   {
    "id": "plans-12",
    "topic": "plans",
    "type": "standard",
    "q": "Which step is part of 'defining and analysing the products' in the PRINCE2 planning technique?",
    "options": [
     "Preparing the budget",
     "Organizing work packages",
     "Analysing risks",
     "Creating a product flow diagram"
    ],
    "answer": 3,
    "hint": "The step is about products themselves, not about work, money or risk.",
    "why": [
     "Preparing the budget is a separate planning step after the products are defined.",
     "Organizing work packages follows once the products are defined and the delivery method is known.",
     "Analysing risks happens throughout planning, but it is a separate step.",
     "Correct: defining and analysing products includes the project product description, product breakdown structure, product descriptions and product flow diagram."
    ],
    "explain": "Defining and analysing products: write the project product description, create a product breakdown structure, write product descriptions and create a product flow diagram."
   },
   {
    "id": "plans-13",
    "topic": "plans",
    "type": "scenario",
    "q": "The project manager formally hands responsibility for producing the training materials to an external team manager. The handover sets out the products, tolerances and reporting arrangements. Which management product is being used?",
    "options": [
     "Work package description",
     "Product description",
     "Team plan",
     "Stage plan"
    ],
    "answer": 0,
    "hint": "It is the formal 'contract' between project manager and team manager.",
    "why": [
     "Correct: a work package description describes how products will be produced and formally passes responsibility for that work.",
     "A product description describes one product; it is included in the work package but does not hand over work.",
     "A team plan may be created by the team manager after accepting the work package.",
     "The stage plan is the project manager's plan for the stage; it does not hand over work."
    ],
    "explain": "A work package description describes how one or more products will be produced and delivered. It formally passes responsibility to a team manager or team member."
   },
   {
    "id": "plans-14",
    "topic": "plans",
    "type": "list",
    "q": "Which two statements about planning concepts are CORRECT?\n1. There are at least two types of dependency relevant to a project: internal and external.\n2. Scope is the sum of the product, delivery and management activities represented by an approved plan and its product and work package descriptions.\n3. A stage schedule only needs to include the critical work packages.\n4. Dependencies only exist between products within the same stage.",
    "options": [
     "3 and 4",
     "1 and 2",
     "2 and 3",
     "1 and 4"
    ],
    "answer": 1,
    "hint": "Projects often rely on products that are not created by the project itself.",
    "why": [
     "Both are wrong: all work packages for a stage must be in its schedule, and dependencies can cross stages and the project boundary.",
     "Correct: dependencies can be internal or external, and scope is defined by the approved plan and its descriptions.",
     "Statement 2 is correct, but the schedule must include all work packages for the stage.",
     "Statement 1 is correct, but dependencies can exist across stages and with external products."
    ],
    "explain": "Dependencies can be internal or external. Scope is defined by the approved plan with its product and work package descriptions."
   },
   {
    "id": "plans-15",
    "topic": "plans",
    "type": "standard",
    "q": "Besides the costs of the activities, what should the budget of a plan include?",
    "options": [
     "Only the benefits tolerance",
     "The costs of the lessons log and daily log",
     "The risk budget, the change budget and the cost tolerances",
     "The costs of producing the project mandate"
    ],
    "answer": 2,
    "hint": "Think about money set aside for things that may or may not happen.",
    "why": [
     "The benefits tolerance relates to the business case, not to the plan budget.",
     "Logs are part of normal project management; they are not budget elements.",
     "Correct: a plan's budget includes activity costs, risk budget, change budget and cost tolerances.",
     "The project mandate comes from the business layer before the project starts."
    ],
    "explain": "A plan's budget = activity costs + risk budget + change budget + cost tolerances."
   },
   {
    "id": "quality-01",
    "topic": "quality",
    "type": "standard",
    "q": "What is the purpose of the quality practice?",
    "options": [
     "To document the user's requirements of the project's products and establish the means by which they will be met",
     "To judge whether the project remains desirable, viable and achievable",
     "To collect and assess issues and control changes to the project baseline",
     "To provide confidence to the project board that the project is being run correctly"
    ],
    "answer": 0,
    "hint": "It starts with what the users require of the products.",
    "why": [
     "Correct: the quality practice documents the user's requirements and establishes how they will be met.",
     "This is the purpose of the business case practice.",
     "This is the purpose of the issues practice.",
     "Confidence that the project is being run correctly is provided by project assurance."
    ],
    "explain": "Quality = documenting what users require of the products and establishing how those requirements will be met."
   },
   {
    "id": "quality-02",
    "topic": "quality",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. [?] are a prioritized list of criteria that the project product must meet before the user will accept it.",
    "options": [
     "Quality specifications",
     "Requirements",
     "User's quality expectations",
     "Acceptance criteria"
    ],
    "answer": 3,
    "hint": "These criteria decide whether the user takes the product.",
    "why": [
     "Quality specifications describe the quality measures and levels used by those performing quality control.",
     "Requirements are needs or expectations documented in an approved management product.",
     "User's quality expectations are a statement about the quality expected, captured in the project product description.",
     "Correct: acceptance criteria are the prioritized list the project product must meet before the user accepts it."
    ],
    "explain": "Acceptance criteria are prioritized and measurable, and decide acceptance. They are documented in the project product description."
   },
   {
    "id": "quality-03",
    "topic": "quality",
    "type": "standard",
    "q": "What are quality specifications?",
    "options": [
     "A statement about the quality expected from the project product",
     "A description of the quality measures applied by those performing quality control, and the levels the finished product must meet",
     "A summary of all quality activities that are planned or have taken place",
     "A planned and systematic activity that provides confidence that products will meet their specifications"
    ],
    "answer": 1,
    "hint": "These are used by the people doing the checks.",
    "why": [
     "This is the definition of the user's quality expectations.",
     "Correct: quality specifications describe the measures and the levels the product must meet.",
     "This describes the quality register.",
     "This describes quality assurance."
    ],
    "explain": "Quality specifications are included in product descriptions and are used during quality control."
   },
   {
    "id": "quality-04",
    "topic": "quality",
    "type": "standard",
    "q": "Where are the user's quality expectations captured?",
    "options": [
     "In the quality register",
     "In the work package description",
     "In the project product description",
     "In the quality management approach"
    ],
    "answer": 2,
    "hint": "It is the description of the project's main product.",
    "why": [
     "The quality register records quality activities and their results.",
     "A work package description covers a specific set of products for a team, not the user's overall expectations.",
     "Correct: the user's quality expectations are captured in the project product description, together with acceptance criteria.",
     "The quality management approach describes techniques, standards and responsibilities, not the user's expectations."
    ],
    "explain": "User's quality expectations and acceptance criteria are both captured in the project product description during starting up a project."
   },
   {
    "id": "quality-05",
    "topic": "quality",
    "type": "standard",
    "q": "Which statement describes quality assurance?",
    "options": [
     "Monitoring specific products to check whether they comply with the relevant standards",
     "The responsibility of the project board to confirm that the project is conducted correctly",
     "A planned, systematic activity that provides confidence that products will meet their quality specifications, typically independent of the project team",
     "The transfer of ownership of a product from the project to the users"
    ],
    "answer": 2,
    "hint": "It gives confidence and is usually independent of the project.",
    "why": [
     "Monitoring specific products against standards is quality control.",
     "This describes project assurance, which should not be confused with quality assurance.",
     "Correct: quality assurance provides confidence in quality and is typically managed independently of the project team.",
     "Transferring ownership is part of product acceptance."
    ],
    "explain": "Quality control checks products. Quality assurance gives independent confidence in the quality approach. Project assurance works on behalf of the project board."
   },
   {
    "id": "quality-06",
    "topic": "quality",
    "type": "scenario",
    "q": "The organization's central quality department reviews whether the project's quality standards and procedures are adequate, independently of the project team. What is this an example of?",
    "options": [
     "Quality control",
     "Quality assurance",
     "Project assurance",
     "Quality planning"
    ],
    "answer": 1,
    "hint": "An independent function outside the project checks the quality approach.",
    "why": [
     "Quality control checks specific products against their quality specifications.",
     "Correct: quality assurance is typically an independent function confirming that the quality approach will deliver the required quality.",
     "Project assurance is carried out on behalf of the project board, not by a central quality function.",
     "Quality planning captures quality specifications and creates product descriptions and the quality management approach."
    ],
    "explain": "Quality assurance is typically independent of the project team and engaged from start-up to closure."
   },
   {
    "id": "quality-07",
    "topic": "quality",
    "type": "scenario",
    "q": "A team tests each module of a new application against its quality specifications and records the results. Which element of quality management is this?",
    "options": [
     "Quality planning",
     "Quality assurance",
     "Project assurance",
     "Quality control"
    ],
    "answer": 3,
    "hint": "Specific products are being checked.",
    "why": [
     "Quality planning defines the specifications and the approach before products are made.",
     "Quality assurance gives independent confidence in the quality approach, rather than testing individual products.",
     "Project assurance checks the project on behalf of the project board.",
     "Correct: checking specific products against their quality specifications is quality control."
    ],
    "explain": "Quality control is the series of activities for each product that monitors whether it complies with its quality specifications."
   },
   {
    "id": "quality-08",
    "topic": "quality",
    "type": "standard",
    "q": "What is the purpose of the quality register?",
    "options": [
     "To summarize all quality management activities that are planned or have taken place",
     "To list all products required of a plan and their status",
     "To describe the quality techniques and standards to be applied",
     "To record the issues that relate to the quality of products"
    ],
    "answer": 0,
    "hint": "It records activities, not products.",
    "why": [
     "Correct: the quality register summarizes planned and completed quality activities and is used to review progress.",
     "This describes the product register.",
     "This describes the quality management approach.",
     "Quality-related issues, such as off-specifications, are recorded in the issue register."
    ],
    "explain": "The quality register (part of the project log) tracks quality activities. The project manager and project assurance use it to review progress."
   },
   {
    "id": "quality-09",
    "topic": "quality",
    "type": "standard",
    "q": "What does the product register contain?",
    "options": [
     "All quality review results for the project",
     "All products required of a plan and the status of those products",
     "The product descriptions for all products in the project",
     "The approved changes to the project baseline"
    ],
    "answer": 1,
    "hint": "It lists products and shows where each one stands.",
    "why": [
     "Quality results are recorded in the quality register.",
     "Correct: the product register lists all products required of a plan and their status.",
     "Product descriptions are separate management products; the register only lists products and their status.",
     "Approved changes are recorded through the issue register and the updated baselines."
    ],
    "explain": "Product register = list of products and their status. Quality register = list of quality activities and their results."
   },
   {
    "id": "quality-10",
    "topic": "quality",
    "type": "standard",
    "q": "Which is **NOT** typically part of a product description?",
    "options": [
     "The purpose of the product",
     "The composition of the product",
     "The quality specifications of the product",
     "The stage cost tolerance"
    ],
    "answer": 3,
    "hint": "A product description describes the product itself.",
    "why": [
     "The purpose is a standard part of a product description.",
     "The composition is a standard part of a product description.",
     "Quality specifications are a key part of a product description.",
     "Correct: stage cost tolerances are set by the project board in the stage plan, not in a product description."
    ],
    "explain": "A product description covers the product's purpose, composition, derivation and quality specifications. It is written as soon as the need for the product is identified."
   },
   {
    "id": "quality-11",
    "topic": "quality",
    "type": "list",
    "q": "Which two statements about the quality management procedure are CORRECT?\n1. Quality planning produces product descriptions and the quality management approach.\n2. Quality control of a product begins when its product description is approved and recorded in the product register.\n3. Quality should mainly be tested at the end of the project.\n4. Quality assurance and project assurance are the same activity.",
    "options": [
     "1 and 2",
     "2 and 3",
     "3 and 4",
     "1 and 4"
    ],
    "answer": 0,
    "hint": "Quality is built in from the start.",
    "why": [
     "Correct: quality planning creates the product descriptions and the approach, and quality control starts once a product description is approved.",
     "Statement 2 is correct, but quality should be built into everything, not just tested at the end.",
     "Both are wrong: quality is built in throughout, and quality assurance differs from project assurance.",
     "Statement 1 is correct, but project assurance is a project board responsibility, separate from quality assurance."
    ],
    "explain": "The three steps are planning quality, controlling quality and accepting products. Quality is built in from the start, not only tested at the end."
   },
   {
    "id": "quality-12",
    "topic": "quality",
    "type": "scenario",
    "q": "Stakeholders have far more requirements for the new product than the budget and timescale allow. What does PRINCE2 recommend?",
    "options": [
     "Deliver all the requirements and request extra budget later",
     "Let each team manager decide which requirements to deliver",
     "Prioritize the requirements and agree them in a controlled way",
     "Reject all requirements raised after the project mandate"
    ],
    "answer": 2,
    "hint": "No project can satisfy every requirement.",
    "why": [
     "Delivering everything regardless of the constraints ignores the business case and the tolerances.",
     "Team managers work within agreed work packages; they do not decide which requirements the project meets.",
     "Correct: requirements need to be prioritized and agreed in a controlled manner, because no project can meet them all.",
     "New requirements are handled through the issue management approach, not rejected automatically."
    ],
    "explain": "No project can satisfy every requirement, so requirements are prioritized and agreed in a controlled way."
   },
   {
    "id": "quality-13",
    "topic": "quality",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The [?] describes the quality techniques and standards to be applied, and the roles and responsibilities for achieving the required quality specifications and acceptance criteria.",
    "options": [
     "quality register",
     "project product description",
     "quality management approach",
     "product description"
    ],
    "answer": 2,
    "hint": "It is one of the management approaches in the PID.",
    "why": [
     "The quality register records quality activities and results.",
     "The project product description captures user's quality expectations and acceptance criteria.",
     "Correct: the quality management approach describes techniques, standards, roles and responsibilities for quality.",
     "A product description describes a single product, including its quality specifications."
    ],
    "explain": "The quality management approach (part of the PID) describes how quality will be achieved on the project."
   },
   {
    "id": "quality-14",
    "topic": "quality",
    "type": "standard",
    "q": "How does PRINCE2 define quality?",
    "options": [
     "Delivering the project on time and within budget",
     "The absence of any defects in the project product",
     "The degree to which a set of inherent characteristics of a product, service or process fulfils its requirements",
     "The level of satisfaction of the project board with the project's progress"
    ],
    "answer": 2,
    "hint": "Quality is measured against requirements.",
    "why": [
     "Time and cost are separate performance aspects; a product can be on time and within budget but still not fit for purpose.",
     "Zero defects is not the definition; quality is about fulfilling requirements.",
     "Correct: quality is the degree to which the inherent characteristics fulfil the requirements.",
     "Board satisfaction with progress concerns the progress practice, not product quality."
    ],
    "explain": "Quality is the degree to which a set of inherent characteristics of a product, service, process, person, organization, system or resource fulfils its requirements."
   },
   {
    "id": "quality-15",
    "topic": "quality",
    "type": "list",
    "q": "Which two statements about quality assurance are CORRECT?\n1. It should be engaged throughout the project lifecycle, from starting up to closing.\n2. It is typically managed independently of the project team.\n3. It is carried out by team managers on their own products.\n4. It replaces the need for quality control.",
    "options": [
     "3 and 4",
     "1 and 3",
     "2 and 4",
     "1 and 2"
    ],
    "answer": 3,
    "hint": "Assurance is about independent confidence across the whole project.",
    "why": [
     "Both are wrong: team managers checking their own products is quality control, and quality assurance does not replace it.",
     "Statement 1 is correct, but checks by team managers on their own products are quality control.",
     "Statement 2 is correct, but quality assurance complements quality control; it does not replace it.",
     "Correct: quality assurance is engaged throughout the lifecycle and is typically independent of the project team."
    ],
    "explain": "Quality assurance is independent and runs throughout the project. Quality control checks the individual products."
   },
   {
    "id": "risk-01",
    "topic": "risk",
    "type": "standard",
    "q": "What is the purpose of the risk practice?",
    "options": [
     "To guarantee that the agreed scope is delivered on time and within budget",
     "To resolve problems before they affect the project",
     "To identify, assess and control uncertainties that would affect the project's objectives",
     "To collect and assess issues and control changes to the baseline"
    ],
    "answer": 2,
    "hint": "A risk is uncertain, and it can be positive or negative.",
    "why": [
     "No practice can guarantee delivery; risk management improves the project's ability to succeed.",
     "Problems are issues that have already happened; they are handled by the issues practice.",
     "Correct: the risk practice identifies, assesses and controls uncertainty, improving the project's ability to succeed.",
     "This is the purpose of the issues practice."
    ],
    "explain": "Risk = uncertainty that would affect the objectives, as a threat (negative) or an opportunity (positive)."
   },
   {
    "id": "risk-02",
    "topic": "risk",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. [?] is the amount and type of risk that the business is willing to take in pursuit of its objectives.",
    "options": [
     "Risk appetite",
     "Risk tolerance",
     "Risk exposure",
     "Risk budget"
    ],
    "answer": 0,
    "hint": "It reflects the attitude of the business towards risk.",
    "why": [
     "Correct: risk appetite is the amount and type of risk the business is willing to take.",
     "Risk tolerance is a measurable threshold for the tolerable range of outcomes per objective.",
     "Risk exposure is the degree to which a particular objective is at risk.",
     "A risk budget is money set aside to fund specific risk responses."
    ],
    "explain": "Appetite is the general willingness to take risk. Tolerance is the measurable threshold per objective."
   },
   {
    "id": "risk-03",
    "topic": "risk",
    "type": "standard",
    "q": "Which describes risk tolerance?",
    "options": [
     "The amount and type of risk the business is willing to take",
     "A measurable threshold for the tolerable range of outcomes for each objective at risk, using the same units as that objective",
     "How quickly a risk would affect the objectives if it occurred",
     "A sum of money set aside to fund responses to threats and opportunities"
    ],
    "answer": 1,
    "hint": "It is expressed in the same units as the objective itself.",
    "why": [
     "This describes risk appetite.",
     "Correct: risk tolerance is a measurable threshold per objective, in the same units used to measure that objective.",
     "This describes risk velocity.",
     "This describes the risk budget."
    ],
    "explain": "Risk tolerance turns risk appetite into measurable thresholds, such as days or money, for each objective at risk."
   },
   {
    "id": "risk-04",
    "topic": "risk",
    "type": "standard",
    "q": "Which describes a risk action owner?",
    "options": [
     "The person responsible for managing, monitoring and controlling all aspects of a particular risk",
     "The project board member accountable for the risk management approach",
     "The person nominated to own an agreed action to respond to a risk",
     "The person who first identified and reported the risk"
    ],
    "answer": 2,
    "hint": "This person owns an action, not the whole risk.",
    "why": [
     "This describes the risk owner, who is responsible for the risk as a whole.",
     "Board members ensure risks in their area are managed, but this is not the definition of a risk action owner.",
     "Correct: the risk action owner (or risk actionee) owns an agreed action to respond to a risk.",
     "Whoever identifies a risk is not automatically its owner or action owner."
    ],
    "explain": "The risk owner is responsible for the whole risk. The risk action owner carries out a specific response action."
   },
   {
    "id": "risk-05",
    "topic": "risk",
    "type": "scenario",
    "q": "A risk is written as follows: \"Because the supplier's factory is in a flood-prone area, heavy rainfall may flood the factory, which would delay delivery by six weeks.\" Which part is 'heavy rainfall may flood the factory'?",
    "options": [
     "Risk cause",
     "Risk effect",
     "Risk proximity",
     "Risk event"
    ],
    "answer": 3,
    "hint": "This part describes the uncertain area itself.",
    "why": [
     "The cause is the source or situation: the factory being in a flood-prone area.",
     "The effect is the impact on objectives: a six-week delay.",
     "Proximity is how near in time a risk might occur; it is not part of the risk description.",
     "Correct: the risk event describes the area of uncertainty, here the possible flooding."
    ],
    "explain": "Write risks as cause, event and effect: 'Because of [cause], [event] may occur, which would lead to [effect]'."
   },
   {
    "id": "risk-06",
    "topic": "risk",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. Risk [?] is how quickly a risk would have an impact on objectives should it occur.",
    "options": [
     "proximity",
     "velocity",
     "exposure",
     "impact"
    ],
    "answer": 1,
    "hint": "Speed, not timing.",
    "why": [
     "Proximity is how near in time a risk might occur.",
     "Correct: velocity is how quickly a risk would affect the objectives once it occurs.",
     "Exposure is the degree to which a particular objective is at risk.",
     "Impact is the estimated effect on the objectives if the risk occurs."
    ],
    "explain": "Probability and impact are the minimum assessments. Proximity (when) and velocity (how fast) add further insight."
   },
   {
    "id": "risk-07",
    "topic": "risk",
    "type": "scenario",
    "q": "A design depends on a technology that has never been tested in production. The project manager proposes switching to a proven technology, which removes the uncertainty completely. Which risk response is this?",
    "options": [
     "Reduce the threat",
     "Accept the risk",
     "Avoid the threat",
     "Prepare contingent plans"
    ],
    "answer": 2,
    "hint": "The uncertain situation is made certain.",
    "why": [
     "Reducing changes the probability or impact but leaves some risk; here the risk is removed.",
     "Accepting means taking the chance and living with the effect, without action.",
     "Correct: avoiding a threat removes the risk, for example by removing its cause.",
     "Contingent plans are actions prepared in advance, to be taken only if the risk occurs."
    ],
    "explain": "Avoid (threat) and exploit (opportunity) make an uncertain situation certain by removing the risk."
   },
   {
    "id": "risk-08",
    "topic": "risk",
    "type": "scenario",
    "q": "The team agrees: if the main vendor has not delivered by month three, the project will switch to a backup vendor, and the extra cost will be covered by the risk budget. No action is taken now. Which risk response is this?",
    "options": [
     "Prepare contingent plans",
     "Transfer the risk",
     "Share the risk",
     "Reduce the threat"
    ],
    "answer": 0,
    "hint": "The actions are planned now, but only carried out if the risk occurs.",
    "why": [
     "Correct: a contingent plan is a set of actions prepared in advance and triggered if the risk materializes.",
     "Transfer passes part of the risk to a third party, such as an insurer.",
     "Sharing divides gain and pain between several parties, typically in a supply chain.",
     "Reducing takes definite action now; here nothing is done unless the risk occurs."
    ],
    "explain": "Contingent plans are prepared now and carried out only if the risk occurs. They are often funded from the risk budget."
   },
   {
    "id": "risk-09",
    "topic": "risk",
    "type": "standard",
    "q": "Which statement about risk exposure is CORRECT?",
    "options": [
     "It only refers to threats that could harm the project",
     "It is the degree to which a particular objective is at risk, and it can be positive or negative",
     "It is the amount of risk the business is willing to accept",
     "It is the time remaining before a risk might occur"
    ],
    "answer": 1,
    "hint": "It is a neutral concept.",
    "why": [
     "Exposure is neutral and also covers opportunities.",
     "Correct: risk exposure is the degree to which an objective is at risk; it can be positive or negative.",
     "This describes risk appetite.",
     "This relates to risk proximity."
    ],
    "explain": "Risk exposure is neutral: it shows how much an objective is 'at risk', whether up or down."
   },
   {
    "id": "risk-10",
    "topic": "risk",
    "type": "list",
    "q": "Which two statements about the PRINCE2 risk management procedure are CORRECT?\n1. 'Identify' includes reviewing the plan's context and objectives.\n2. 'Communicate' runs in parallel with the other steps.\n3. The steps are carried out once each, in a fixed order.\n4. Risks are first prioritized in the 'implement' step.",
    "options": [
     "2 and 3",
     "3 and 4",
     "1 and 2",
     "1 and 4"
    ],
    "answer": 2,
    "hint": "The steps are identify, assess, plan and implement, plus one more.",
    "why": [
     "Statement 2 is correct, but all steps are repeatable when new information becomes available.",
     "Both are wrong: steps can be repeated, and prioritizing risks happens in the 'assess' step.",
     "Correct: identify starts from context and objectives, and communicate runs in parallel throughout.",
     "Statement 1 is correct, but risks are prioritized in the 'assess' step."
    ],
    "explain": "Identify, assess, plan and implement, with communicate in parallel. All steps can be repeated as information changes."
   },
   {
    "id": "risk-11",
    "topic": "risk",
    "type": "standard",
    "q": "Which decision bias leads people to discount unfavourable risks because they assume things will go well for them?",
    "options": [
     "Groupthink",
     "Optimism bias",
     "Loss aversion",
     "Proximity bias"
    ],
    "answer": 1,
    "hint": "It assumes success.",
    "why": [
     "Groupthink values social cohesion in a group over expressing alternative views.",
     "Correct: optimism bias discounts disadvantageous risks on the assumption that things will be successful.",
     "Loss aversion values avoiding a loss over making a gain.",
     "Proximity bias sees situations closer in time as riskier and more important."
    ],
    "explain": "Decision bias is natural and often useful, but optimism bias, loss aversion, groupthink and proximity can distort risk decisions."
   },
   {
    "id": "risk-12",
    "topic": "risk",
    "type": "standard",
    "q": "What is a risk budget?",
    "options": [
     "Money set aside to fund approved changes to the baseline",
     "The permitted overspend on a stage before escalation",
     "A sum of money to fund specific management responses to the project's threats and opportunities",
     "The total cost of the project's risk management activities, such as risk workshops"
    ],
    "answer": 2,
    "hint": "Think of the costs of contingent plans.",
    "why": [
     "Money for approved changes is the change budget.",
     "Permitted overspend is the cost tolerance.",
     "Correct: the risk budget funds specific responses to threats and opportunities, such as contingent plans.",
     "The risk budget funds responses to risks, not the general running costs of risk management."
    ],
    "explain": "The risk budget funds risk responses. It may include a provision for unknown risks, with access controlled through the risk management approach."
   },
   {
    "id": "risk-13",
    "topic": "risk",
    "type": "standard",
    "q": "What is the purpose of the risk register?",
    "options": [
     "To describe the procedures, techniques and standards for managing risk",
     "To keep a record of identified risks, including their status and history",
     "To record the project manager's informal notes and observations",
     "To summarize risks for the project board at regular intervals"
    ],
    "answer": 1,
    "hint": "It is a register, part of the project log.",
    "why": [
     "This describes the risk management approach, which is part of the PID.",
     "Correct: the risk register records all identified threats and opportunities with their status and history.",
     "This describes the daily log.",
     "Regular summaries to the board are given in highlight reports."
    ],
    "explain": "Risk management approach (PID) = how. Risk register (project log) = the record of the risks themselves."
   },
   {
    "id": "risk-14",
    "topic": "risk",
    "type": "list",
    "q": "Which two statements about risk responses are CORRECT?\n1. Reducing a threat involves a definite action now to change its probability and/or impact.\n2. Transferring a risk passes part of it to a third party.\n3. Accepting a risk means escalating it to the project board.\n4. Exploiting is a response that applies to threats.",
    "options": [
     "1 and 2",
     "2 and 3",
     "3 and 4",
     "1 and 4"
    ],
    "answer": 0,
    "hint": "Some responses apply only to threats, others only to opportunities.",
    "why": [
     "Correct: reduce acts now on probability or impact, and transfer passes part of the risk to a third party.",
     "Statement 2 is correct, but accepting means the organization takes the chance and accepts the effect; it is not escalation.",
     "Both are wrong: accepting is not escalating, and exploit applies to opportunities (avoid is its threat counterpart).",
     "Statement 1 is correct, but exploit is a response for opportunities, not threats."
    ],
    "explain": "Avoid/exploit, reduce/enhance, transfer, share, accept and prepare contingent plans. More than one response may be used for a risk."
   },
   {
    "id": "risk-15",
    "topic": "risk",
    "type": "standard",
    "q": "A threat has been reduced, but not removed. What is the remaining risk called?",
    "options": [
     "Secondary risk",
     "Risk exposure",
     "Risk appetite",
     "Residual risk"
    ],
    "answer": 3,
    "hint": "It is what is left over.",
    "why": [
     "A secondary risk is a new risk that arises because a response has been implemented.",
     "Risk exposure is the degree to which an objective is at risk overall.",
     "Risk appetite is how much risk the business is willing to take.",
     "Correct: the largest realistic probability or impact that remains after a response is the residual risk."
    ],
    "explain": "If the residual risk is still significant, more than one response may be appropriate. Secondary risks caused by responses must also be managed."
   },
   {
    "id": "issues-01",
    "topic": "issues",
    "type": "standard",
    "q": "What is the purpose of the issues practice?",
    "options": [
     "To collect and assess issues and control changes to the project's baseline",
     "To identify and respond to uncertain events that may affect objectives",
     "To make sure that products meet their quality specifications",
     "To forecast whether the project will stay within tolerance"
    ],
    "answer": 0,
    "hint": "Issues have happened; risks have not.",
    "why": [
     "Correct: the issues practice collects and assesses issues and controls changes to the baseline.",
     "Responding to uncertain events is the risk practice.",
     "Meeting quality specifications is the quality practice.",
     "Forecasting against tolerances is part of the progress practice."
    ],
    "explain": "In PRINCE2, issue management includes change control: the baseline only changes after an approved decision."
   },
   {
    "id": "issues-02",
    "topic": "issues",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. The project [?] is the set of current approved versions of the management products and project products that are subject to change control.",
    "options": [
     "register",
     "log",
     "baseline",
     "plan"
    ],
    "answer": 2,
    "hint": "Changes are measured against it.",
    "why": [
     "Registers are formal records, such as the issue register; they are not the approved product versions.",
     "The project log holds the registers and logs, not the approved product versions.",
     "Correct: the project baseline is the set of approved versions that are under change control.",
     "The project plan is one baselined management product, not the whole baseline."
    ],
    "explain": "A change is a modification to any approved product in the baseline. Changes are only included once approved by the right authority."
   },
   {
    "id": "issues-03",
    "topic": "issues",
    "type": "scenario",
    "q": "Midway through the project, the senior user asks for the new booking system to support 300 users instead of the agreed 200. What type of issue is this?",
    "options": [
     "Off-specification",
     "Business opportunity",
     "Problem",
     "Request for change"
    ],
    "answer": 3,
    "hint": "Someone proposes to change something already agreed.",
    "why": [
     "An off-specification is something the project should deliver but will not.",
     "A business opportunity is an unexpected positive consequence; this is a proposal to change the baseline.",
     "A problem is an issue with an immediate negative impact.",
     "Correct: a proposal to change a baseline is a request for change; it must state the products to change and a justification."
    ],
    "explain": "A request for change proposes a change to the baseline. It is approved by the project board or a delegated change authority."
   },
   {
    "id": "issues-04",
    "topic": "issues",
    "type": "scenario",
    "q": "A supplier reports that one of the delivered pumps will not meet the noise level set out in its quality specifications. What type of issue is this?",
    "options": [
     "Concern",
     "Off-specification",
     "Request for change",
     "Risk"
    ],
    "answer": 1,
    "hint": "Something the project should deliver will not meet its specification.",
    "why": [
     "A concern is an issue whose timing and impact still need to be assessed; here the shortfall is already known.",
     "Correct: a product that does not or will not meet its quality specifications is an off-specification.",
     "A request for change is a proposal to change the baseline, not a failure to meet it.",
     "The shortfall is already known, so it is not an uncertain event."
    ],
    "explain": "An off-specification is something the project should provide but does not, or is forecast not to, such as a product failing its specifications."
   },
   {
    "id": "issues-05",
    "topic": "issues",
    "type": "scenario",
    "q": "Overnight, the server room is flooded and the test environment is unavailable, which stops all testing immediately. What type of issue is this?",
    "options": [
     "Business opportunity",
     "Request for change",
     "Problem",
     "Concession"
    ],
    "answer": 2,
    "hint": "It has already happened and the effect is immediate and negative.",
    "why": [
     "A business opportunity has positive consequences.",
     "A request for change proposes a change to the baseline.",
     "Correct: a problem is an issue with an immediate and negative impact.",
     "A concession is an off-specification that the project board accepts without corrective action."
    ],
    "explain": "Problems (immediate and negative), concerns (to be assessed), events external to the project, business opportunities, requests for change and off-specifications are all types of issue."
   },
   {
    "id": "issues-06",
    "topic": "issues",
    "type": "standard",
    "q": "What is a concession?",
    "options": [
     "An off-specification that the project board accepts without corrective action",
     "A request for change that is rejected by the change authority",
     "A risk that the business has decided to accept",
     "A reduction of the project scope agreed with the supplier"
    ],
    "answer": 0,
    "hint": "It concerns a product that does not fully meet its specification.",
    "why": [
     "Correct: a concession is an off-specification accepted by the project board without corrective action.",
     "A rejected request for change is simply rejected; it is not called a concession.",
     "Accepting a risk is a risk response, not a concession.",
     "Scope reductions go through change control; a concession concerns accepting an off-specification."
    ],
    "explain": "When the board accepts an off-specification as it is, without corrective action, this is called a concession."
   },
   {
    "id": "issues-07",
    "topic": "issues",
    "type": "standard",
    "q": "Who is the ultimate authority for approving requests for change and off-specifications?",
    "options": [
     "The project manager",
     "The senior user",
     "The project board",
     "Project assurance"
    ],
    "answer": 2,
    "hint": "This authority can be delegated, but it starts with this group.",
    "why": [
     "The project manager may decide on minor issues if the change control approach allows, but is not the ultimate authority.",
     "The senior user represents user interests on the board, but the authority lies with the board as a whole.",
     "Correct: the project board is the ultimate authority, although it may delegate authority for approving changes.",
     "Project assurance advises the board; it does not approve changes."
    ],
    "explain": "The project board may delegate change authority, for example to a change authority or the project manager, together with a change budget."
   },
   {
    "id": "issues-08",
    "topic": "issues",
    "type": "standard",
    "q": "What is a change budget?",
    "options": [
     "Money set aside to fund the responses to identified risks",
     "Money or authorized constraints set aside to fund approved changes, used by those with delegated authority",
     "The permitted overspend of a stage before an exception is raised",
     "The cost of preparing issue reports and impact analyses"
    ],
    "answer": 1,
    "hint": "It lets delegated authorities actually implement the changes they approve.",
    "why": [
     "Money for risk responses is the risk budget.",
     "Correct: the change budget funds approved changes and can also be a set of authorized constraints for trade-offs.",
     "Permitted overspend is the cost tolerance.",
     "Preparing issue reports is normal project management work, not the purpose of the change budget."
    ],
    "explain": "Delegated change authority should come with a change budget, so approved changes can be delivered without going back to the board each time."
   },
   {
    "id": "issues-09",
    "topic": "issues",
    "type": "list",
    "q": "Which two statements about the issue management technique are CORRECT?\n1. In 'capture', the project manager determines the issue type and makes an initial assessment of severity and priority.\n2. In 'assess', the project manager considers whether a detailed impact analysis is worth the effort.\n3. In 'decide', every issue must be escalated to the project board.\n4. In 'implement', an exception plan is never created.",
    "options": [
     "3 and 4",
     "1 and 2",
     "2 and 3",
     "1 and 4"
    ],
    "answer": 1,
    "hint": "The project manager can resolve some issues within delegated authority.",
    "why": [
     "Both are wrong: the project manager can decide on some issues, and implementing may involve an exception plan.",
     "Correct: capture determines the type and initial severity and priority, and assess weighs whether a detailed impact analysis is worthwhile.",
     "Statement 2 is correct, but the project manager can resolve issues within delegated authority.",
     "Statement 1 is correct, but implementing can mean taking corrective action or creating an exception plan."
    ],
    "explain": "Capture, assess, recommend, decide and implement. Only issues beyond delegated authority are escalated."
   },
   {
    "id": "issues-10",
    "topic": "issues",
    "type": "standard",
    "q": "Which is a type of issue in PRINCE2?",
    "options": [
     "Dis-benefit",
     "Residual risk",
     "Business opportunity",
     "Risk appetite"
    ],
    "answer": 2,
    "hint": "Issues can also be positive.",
    "why": [
     "A dis-benefit is an expected negative result of an outcome, valued in the business case.",
     "Residual risk is the risk left after a response; it belongs to the risk practice.",
     "Correct: a business opportunity is an issue representing unanticipated positive consequences.",
     "Risk appetite is how much risk the business is willing to take."
    ],
    "explain": "Issue types: problem, concern, event external to the project, business opportunity, request for change and off-specification."
   },
   {
    "id": "issues-11",
    "topic": "issues",
    "type": "standard",
    "q": "What is the purpose of the issue register?",
    "options": [
     "To log all issues raised during the project, with their current status and date of closure",
     "To describe how changes to the baseline will be assessed and controlled",
     "To describe the impact of one issue and recommend a decision",
     "To record informal observations that may later become issues"
    ],
    "answer": 0,
    "hint": "It is the formal list of issues in the project log.",
    "why": [
     "Correct: the issue register logs the issues with their current status and date of closure.",
     "This describes the issue management approach.",
     "This describes an issue report.",
     "Informal observations are recorded in the daily log."
    ],
    "explain": "Issue management approach = how. Issue register = the list. Issue report = the analysis and recommendation for one issue."
   },
   {
    "id": "issues-12",
    "topic": "issues",
    "type": "standard",
    "q": "What does an issue report describe?",
    "options": [
     "The status of all issues for the project board at regular intervals",
     "The rules for delegating change authority",
     "The issue's impact on the baseline, the options for resolving it and a recommended decision",
     "The forecast deviation of a stage beyond its tolerances"
    ],
    "answer": 2,
    "hint": "It is about one issue that needs formal handling.",
    "why": [
     "Regular status summaries for the board are given in highlight reports.",
     "Rules for delegating change authority are part of the issue management approach.",
     "Correct: an issue report describes the impact, identifies ways to resolve the issue and recommends a decision.",
     "A forecast breach of stage tolerance is reported in an exception report."
    ],
    "explain": "An issue report is used for issues that need formal handling: impact, options and a recommendation."
   },
   {
    "id": "issues-13",
    "topic": "issues",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. When assessing and categorizing issues, it is good practice to check whether the issue is actually a [?], as these are inherently uncertain.",
    "options": [
     "concession",
     "risk",
     "problem",
     "concern"
    ],
    "answer": 1,
    "hint": "Issues have happened; this has not (yet).",
    "why": [
     "A concession is an accepted off-specification, not something uncertain.",
     "Correct: something that has not happened and may never happen is a risk, not an issue.",
     "A problem is an issue with an immediate negative impact, so it has already happened.",
     "A concern is a type of issue whose timing and impact still need to be assessed."
    ],
    "explain": "An issue has occurred and needs management consideration. A risk is uncertain. Check which one you are dealing with."
   },
   {
    "id": "issues-14",
    "topic": "issues",
    "type": "standard",
    "q": "Why might the project board delegate authority for approving changes?",
    "options": [
     "So that the project manager can change the project-level tolerances",
     "So that changes can be implemented without being recorded",
     "So that no change budget is needed",
     "Because many changes are expected or specific technical expertise is needed"
    ],
    "answer": 3,
    "hint": "Think about the board's time and knowledge.",
    "why": [
     "Project-level tolerances are set by the business layer and cannot be changed by the project manager.",
     "All changes must still be formally recorded, whoever approves them.",
     "Delegated authority should be accompanied by an appropriate change budget.",
     "Correct: delegating change authority to the appropriate level saves board time and brings in expertise where needed."
    ],
    "explain": "Delegated change authority, supported by a change budget, lets changes be decided at the right level while still being recorded."
   },
   {
    "id": "issues-15",
    "topic": "issues",
    "type": "list",
    "q": "Which two statements about handling issues are CORRECT?\n1. Issues may be raised at any time by any team member or stakeholder.\n2. Changes are added to the baseline as soon as they are raised.\n3. Capturing every minor concern as a formal issue can swamp the team with trivial decisions.\n4. The project manager should filter out problems before they are captured.",
    "options": [
     "1 and 3",
     "2 and 4",
     "1 and 2",
     "3 and 4"
    ],
    "answer": 0,
    "hint": "Balance: don't ignore issues, but don't drown in them either.",
    "why": [
     "Correct: anyone can raise issues at any time, and judgement is needed to avoid formalizing trivial matters.",
     "Both are wrong: changes enter the baseline only after approval, and project managers should not prejudge problems.",
     "Statement 1 is correct, but changes only enter the baseline after approval by the right authority.",
     "Statement 3 is correct, but project managers should avoid filtering or prejudging problems and concerns."
    ],
    "explain": "Anyone can raise an issue. Don't prejudge them, use judgement on formality, and update the baseline only after approval."
   },
   {
    "id": "progress-01",
    "topic": "progress",
    "type": "standard",
    "q": "Which is a purpose of the progress practice?",
    "options": [
     "To define the project's structure of accountability",
     "To establish mechanisms to monitor and compare actual achievements against those planned",
     "To capture and assess changes to the project baseline",
     "To confirm the benefits after the project has closed"
    ],
    "answer": 1,
    "hint": "Actual versus planned.",
    "why": [
     "Defining accountability is the purpose of the organization practice.",
     "Correct: progress monitors and compares actuals with plans, forecasts the objectives and controls deviations.",
     "Controlling changes to the baseline is the issues practice.",
     "Confirming benefits after closure is part of the business case practice."
    ],
    "explain": "Progress: compare actual with planned, forecast the objectives and viability, and control unacceptable deviations (exceptions)."
   },
   {
    "id": "progress-02",
    "topic": "progress",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. An [?] is a situation where it can be forecast that there will be a deviation beyond the tolerance levels agreed between management levels.",
    "options": [
     "issue",
     "exception",
     "off-specification",
     "concession"
    ],
    "answer": 1,
    "hint": "It is based on a forecast; you do not have to wait for the deviation to happen.",
    "why": [
     "An issue is any event that requires management consideration; not every issue is an exception.",
     "Correct: an exception is a forecast deviation beyond the agreed tolerances.",
     "An off-specification is a product that does not or will not meet its specifications.",
     "A concession is an off-specification accepted without corrective action."
    ],
    "explain": "Exceptions are based on forecasts. Escalate as soon as a tolerance breach is forecast, not after it has happened."
   },
   {
    "id": "progress-03",
    "topic": "progress",
    "type": "scenario",
    "q": "A team manager forecasts that their work package will finish two weeks later than its time tolerance allows. What should the team manager do?",
    "options": [
     "Send an exception report to the project board",
     "Extend the work package tolerance to cover the delay",
     "Raise an issue with the project manager",
     "Prepare an exception plan for the work package"
    ],
    "answer": 2,
    "hint": "Escalate to the level that set the tolerance.",
    "why": [
     "Exception reports go from the project manager to the project board for stage or project exceptions.",
     "Team managers cannot change their own tolerances; they are set by the project manager.",
     "Correct: work package exceptions are escalated to the project manager by raising an issue.",
     "Exception plans are for stages or the project and are approved by the project board."
    ],
    "explain": "Work package exception: team manager raises an issue with the project manager. Stage exception: exception report to the board. Project exception: board to business layer."
   },
   {
    "id": "progress-04",
    "topic": "progress",
    "type": "scenario",
    "q": "The project manager forecasts that the current stage will exceed its cost tolerance. What should the project manager do?",
    "options": [
     "Capture the deviation in an issue report and send an exception report to the project board",
     "Take corrective action and report it in the next highlight report",
     "Refer the matter directly to the business layer",
     "Use the change budget to cover the overspend without telling anyone"
    ],
    "answer": 0,
    "hint": "The forecast is beyond the project manager's delegated authority.",
    "why": [
     "Correct: for a stage-level exception, the project manager analyses the deviation in an issue report and informs the board with an exception report.",
     "Corrective action within tolerance is fine, but this forecast is beyond tolerance, so it must be escalated now.",
     "The business layer handles project-level exceptions, escalated by the project board.",
     "The change budget funds approved changes, not overspends, and all decisions must be recorded."
    ],
    "explain": "Stage-level exception: issue report, then exception report to the board. The board then decides, for example by asking for an exception plan."
   },
   {
    "id": "progress-05",
    "topic": "progress",
    "type": "scenario",
    "q": "The project board learns that the project as a whole is forecast to exceed its project-level time tolerance. What should the project board do?",
    "options": [
     "Approve an exception plan itself to recover the delay",
     "Refer the matter to the business layer for a decision",
     "Ask the project manager to extend the project tolerance",
     "Close the project prematurely without consulting anyone"
    ],
    "answer": 1,
    "hint": "Who set the project-level tolerances?",
    "why": [
     "The board no longer has authority once project tolerances are forecast to be exceeded.",
     "Correct: project tolerances are set by the business layer, so a forecast breach is referred there for a decision.",
     "The project manager cannot change tolerances set by a higher level.",
     "The board should escalate to the business layer, which set the tolerances, rather than act alone."
    ],
    "explain": "Each level escalates to the level that set its tolerances. Project tolerances come from the business layer."
   },
   {
    "id": "progress-06",
    "topic": "progress",
    "type": "standard",
    "q": "Which is an example of an event-driven control?",
    "options": [
     "A weekly checkpoint report",
     "A monthly highlight report",
     "A team meeting every Friday",
     "An end stage report at the end of a management stage"
    ],
    "answer": 3,
    "hint": "It is triggered by something happening, not by the calendar.",
    "why": [
     "Checkpoint reports are produced at regular intervals, so they are a time-driven control.",
     "Highlight reports are produced at intervals defined by the board, so they are a time-driven control.",
     "A fixed weekly meeting is time-driven.",
     "Correct: the end of a stage is an event, so the end stage report is an event-driven control."
    ],
    "explain": "Event-driven controls are triggered by events (end of stage, completion of the PID, an exception report). Time-driven controls happen at set intervals (checkpoint and highlight reports)."
   },
   {
    "id": "progress-07",
    "topic": "progress",
    "type": "standard",
    "q": "What is the purpose of a highlight report?",
    "options": [
     "To report the status of a work package to the project manager",
     "To give the project board a summary of the stage status at intervals the board has defined",
     "To inform the project board that a stage is forecast to exceed its tolerances",
     "To review how the project performed against the PID used to authorize it"
    ],
    "answer": 1,
    "hint": "It is a regular summary for the board.",
    "why": [
     "Work package status for the project manager is given in a checkpoint report.",
     "Correct: highlight reports summarize stage status for the board and other stakeholders at agreed intervals.",
     "A forecast tolerance breach is reported in an exception report.",
     "Reviewing the whole project against the PID is the end project report."
    ],
    "explain": "Highlight reports are time-driven: project manager to project board, at intervals the board has defined."
   },
   {
    "id": "progress-08",
    "topic": "progress",
    "type": "standard",
    "q": "What is a checkpoint report used for?",
    "options": [
     "To report the status of a work package to the project manager, at a frequency defined in the work package",
     "To give the project board a summary of the stage status",
     "To capture lessons that can be applied to other projects",
     "To request authorization for the next stage"
    ],
    "answer": 0,
    "hint": "It goes from the delivering level to the managing level.",
    "why": [
     "Correct: checkpoint reports go from the team manager to the project manager, at the frequency set in the work package.",
     "Stage status summaries for the board are highlight reports.",
     "Lessons for other projects are shared in lessons reports.",
     "Authorization for the next stage is requested with the end stage report and next stage plan."
    ],
    "explain": "Checkpoint report: team manager to project manager. Highlight report: project manager to project board."
   },
   {
    "id": "progress-09",
    "topic": "progress",
    "type": "standard",
    "q": "What does the end project report review?",
    "options": [
     "The progress of the final stage against its stage plan only",
     "The benefits that were realized after the project closed",
     "How the project performed against the version of the PID used to authorize it",
     "The lessons from other projects that can be used in future"
    ],
    "answer": 2,
    "hint": "Compare the outcome with the original basis for authorization.",
    "why": [
     "The end project report covers the whole project, not just the final stage.",
     "Most benefits are confirmed after closure, in benefits reviews planned in the benefits management approach.",
     "Correct: the end project report reviews performance against the PID that was used to authorize the project.",
     "Lessons for future projects are captured in the lessons report."
    ],
    "explain": "The end project report is produced in closing a project and compares performance with the authorized PID."
   },
   {
    "id": "progress-10",
    "topic": "progress",
    "type": "standard",
    "q": "What is the daily log used for?",
    "options": [
     "To record all formal issues and their status",
     "To report progress to the project board every day",
     "To list all products required of a plan",
     "To record individual observations that may alert the project manager to a new issue or risk"
    ],
    "answer": 3,
    "hint": "It is the project manager's informal diary.",
    "why": [
     "Formal issues are recorded in the issue register.",
     "Progress is reported to the board through highlight reports at agreed intervals.",
     "Products are listed in the product register.",
     "Correct: the daily log records observations, actions and events that may reveal new issues or risks."
    ],
    "explain": "The daily log is part of the project log and holds informal information that does not need a register."
   },
   {
    "id": "progress-11",
    "topic": "progress",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The [?] describes how digital technology will be used to support the project and how data will be created, used and managed across the project ecosystem.",
    "options": [
     "communication management approach",
     "digital and data management approach",
     "quality management approach",
     "project log"
    ],
    "answer": 1,
    "hint": "It is the approach that deals with data and technology.",
    "why": [
     "The communication management approach covers the means and frequency of communication.",
     "Correct: the digital and data management approach covers digital technology and the management of data and information.",
     "The quality management approach covers quality techniques, standards and responsibilities.",
     "The project log holds the registers and logs; it does not describe the use of technology."
    ],
    "explain": "The digital and data management approach (part of the PID) supports the progress practice by describing how technology and data are used."
   },
   {
    "id": "progress-12",
    "topic": "progress",
    "type": "list",
    "q": "Which two statements about tolerances are CORRECT?\n1. Cost tolerance is the permissible overspend or underspend against an agreed budget.\n2. Time tolerance is how much later or earlier than the target date the work may be delivered.\n3. Risk tolerance limits the number of issues in the issue register.\n4. Benefits tolerance allows the project manager to change the business case.",
    "options": [
     "1 and 2",
     "2 and 3",
     "3 and 4",
     "1 and 4"
    ],
    "answer": 0,
    "hint": "Tolerances are permitted deviations from a plan's targets.",
    "why": [
     "Correct: cost and time tolerances are permitted deviations above and below the budget and the target date.",
     "Statement 2 is correct, but risk tolerance limits the plan's aggregated risks, not the number of issues.",
     "Both are wrong: risk tolerance is about aggregated risks, and benefits tolerance does not give authority to change the business case.",
     "Statement 1 is correct, but benefits tolerance is the permitted under- or over-delivery of benefits."
    ],
    "explain": "Tolerances can be set for benefits, cost, time, quality, scope, sustainability and risk. They define each level's authority."
   },
   {
    "id": "progress-13",
    "topic": "progress",
    "type": "standard",
    "q": "Why is forecasting essential to the 'manage by exception' principle?",
    "options": [
     "Because an exception can only be raised after a tolerance has actually been exceeded",
     "Because forecasts replace the need for highlight reports",
     "Because an exception is raised when a deviation beyond tolerance can be forecast, before it happens",
     "Because only the business layer can produce forecasts"
    ],
    "answer": 2,
    "hint": "You do not have to wait until the deviation has happened.",
    "why": [
     "Waiting until the tolerance is exceeded is too late; exceptions are based on forecasts.",
     "Highlight reports include forecasts; forecasting does not replace them.",
     "Correct: forecasting lets the project manager escalate as soon as a breach is predicted.",
     "Forecasts are made at every level, especially by the project manager and team managers."
    ],
    "explain": "Forecasting across all seven performance targets lets the project spot exceptions early and check its continued justification."
   },
   {
    "id": "progress-14",
    "topic": "progress",
    "type": "list",
    "q": "Which two statements about lessons are CORRECT?\n1. The lessons log is used to capture and report lessons when reviewing progress.\n2. A lessons report helps embed lessons in the organization's way of working.\n3. Lessons should only be captured at the end of the project.\n4. Lessons should only record what went wrong.",
    "options": [
     "3 and 4",
     "2 and 3",
     "1 and 2",
     "1 and 4"
    ],
    "answer": 2,
    "hint": "Lessons are captured throughout the project and can be positive or negative.",
    "why": [
     "Both are wrong: lessons are captured throughout the project, and they include positive experiences.",
     "Statement 2 is correct, but lessons are captured throughout, for example when issues occur or in checkpoint and highlight reports.",
     "Correct: the lessons log captures lessons as the project goes, and the lessons report shares and embeds them.",
     "Statement 1 is correct, but lessons reflect both positive and negative experiences."
    ],
    "explain": "Capture lessons throughout the project in the lessons log. Share them through lessons reports so the organization learns."
   },
   {
    "id": "progress-15",
    "topic": "progress",
    "type": "standard",
    "q": "What is the purpose of the end stage report?",
    "options": [
     "To summarize progress and the overall project situation, giving the board enough information to decide what to do next",
     "To request a change to the project-level tolerances from the business layer",
     "To report the status of the final work package to the project manager",
     "To confirm that the benefits of the project have been realized"
    ],
    "answer": 0,
    "hint": "It supports the board's decision at the stage boundary.",
    "why": [
     "Correct: the end stage report summarizes the stage and the overall situation so the board can decide on the next step.",
     "Project tolerances are set by the business layer and are not changed through an end stage report.",
     "Work package status is reported through checkpoint reports.",
     "Benefits are mostly confirmed after closure, as planned in the benefits management approach."
    ],
    "explain": "The end stage report (from managing a stage boundary) supports the project board's decision on whether, and how, to continue."
   },
   {
    "id": "proc-start-init-01",
    "topic": "proc-start-init",
    "type": "standard",
    "q": "What is the purpose of the starting up a project process?",
    "options": [
     "To establish solid foundations for the project before committing significant resources",
     "To make sure the prerequisites for initiating a project are in place by answering: do we have a viable and worthwhile project?",
     "To give the project board control through key decisions while delegating day-to-day management",
     "To provide a fixed point at which acceptance of the project product is confirmed"
    ],
    "answer": 1,
    "hint": "It is a light process that comes before the decision to initiate.",
    "why": [
     "Establishing solid foundations is the purpose of initiating a project.",
     "Correct: starting up a project checks whether the project is viable and worthwhile enough to initiate.",
     "This is the purpose of directing a project.",
     "This is the purpose of closing a project."
    ],
    "explain": "Starting up a project is as much about stopping poorly conceived ideas as about approving viable ones. Do the minimum needed to decide whether to initiate."
   },
   {
    "id": "proc-start-init-02",
    "topic": "proc-start-init",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. The [?] is the information that triggers the project, provides its terms of reference and identifies the prospective executive.",
    "options": [
     "project brief",
     "project initiation documentation",
     "project mandate",
     "business case"
    ],
    "answer": 2,
    "hint": "It comes from the business layer, before starting up a project.",
    "why": [
     "The project brief is developed from this information during starting up a project.",
     "The PID is assembled during initiating a project, much later.",
     "Correct: the project mandate triggers the project and is developed into the project brief.",
     "The outline business case is prepared during starting up a project; it does not trigger the project."
    ],
    "explain": "Project mandate (trigger from the business layer) \u2192 project brief and outline business case (starting up) \u2192 PID (initiating)."
   },
   {
    "id": "proc-start-init-03",
    "topic": "proc-start-init",
    "type": "standard",
    "q": "Which plan is created during starting up a project?",
    "options": [
     "The project plan",
     "A team plan",
     "An exception plan",
     "The initiation stage plan"
    ],
    "answer": 3,
    "hint": "The work of the next stage needs to be planned before it is authorized.",
    "why": [
     "The project plan is created during initiating a project.",
     "Team plans are created in managing product delivery.",
     "Exception plans are prepared in managing a stage boundary, following an exception report.",
     "Correct: the work for the initiation stage is planned in starting up a project and documented in a stage plan."
    ],
    "explain": "Starting up a project ends with a request to initiate, supported by the project brief and the initiation stage plan."
   },
   {
    "id": "proc-start-init-04",
    "topic": "proc-start-init",
    "type": "scenario",
    "q": "A director has a rough idea for a new service. Before anyone spends time on detailed planning, the organization wants a quick, light check of whether the idea is worth pursuing. Which PRINCE2 process does this describe?",
    "options": [
     "Initiating a project",
     "Starting up a project",
     "Managing a stage boundary",
     "Controlling a stage"
    ],
    "answer": 1,
    "hint": "This process comes before the more thorough one.",
    "why": [
     "Initiating a project is the detailed, thorough process that follows once initiation is authorized.",
     "Correct: starting up a project is the light process that decides whether the project is worth initiating.",
     "Managing a stage boundary happens at the end of a stage, after the project has started.",
     "Controlling a stage is the project manager's day-to-day management of a stage."
    ],
    "explain": "Starting up a project prevents time being wasted on initiating projects that are based on unsound assumptions."
   },
   {
    "id": "proc-start-init-05",
    "topic": "proc-start-init",
    "type": "standard",
    "q": "Which activity takes place in starting up a project?",
    "options": [
     "Appoint the executive and the project manager",
     "Prepare the full business case",
     "Agree the tailoring requirements",
     "Establish the project controls"
    ],
    "answer": 0,
    "hint": "Someone has to lead the work before anything else can be prepared.",
    "why": [
     "Correct: starting up a project begins by appointing the executive and the project manager.",
     "The full business case is prepared in initiating a project.",
     "Tailoring requirements are agreed in initiating a project.",
     "Project controls are established in initiating a project."
    ],
    "explain": "Starting up: appoint executive and project manager, assess previous lessons, appoint the team, prepare the outline business case, select the approach, assemble the brief, plan initiation."
   },
   {
    "id": "proc-start-init-06",
    "topic": "proc-start-init",
    "type": "standard",
    "q": "What is the purpose of the initiating a project process?",
    "options": [
     "To check whether the project is worth initiating at all",
     "To control the link between the project manager and the team managers",
     "To establish solid foundations so the business understands the work before committing significant expenditure",
     "To decide whether to authorize the next stage"
    ],
    "answer": 2,
    "hint": "It is about understanding the work before the big spending starts.",
    "why": [
     "Checking whether a project is worth initiating is the purpose of starting up a project.",
     "This is the purpose of managing product delivery.",
     "Correct: initiating a project establishes solid foundations before significant resources are committed.",
     "Authorizing stages is done by the project board in directing a project."
    ],
    "explain": "Initiating a project creates the PID, so everyone understands what, why, how, when, at what cost and who, before major commitment."
   },
   {
    "id": "proc-start-init-07",
    "topic": "proc-start-init",
    "type": "list",
    "q": "Which two are objectives of the initiating a project process?\n1. To ensure a common understanding of how baselines will be established and controlled.\n2. To ensure a common understanding of who needs information, in what format and at what time.\n3. To check that the users have accepted the project product.\n4. To authorize the start of the next stage.",
    "options": [
     "3 and 4",
     "2 and 3",
     "1 and 4",
     "1 and 2"
    ],
    "answer": 3,
    "hint": "Initiation creates common understanding of how the project will be run.",
    "why": [
     "Both are wrong: checking user acceptance belongs to closing a project, and authorizing stages to directing a project.",
     "Statement 2 is correct, but checking user acceptance is an objective of closing a project.",
     "Statement 1 is correct, but authorizing a stage is a project board activity in directing a project.",
     "Correct: initiation creates a common understanding of, among other things, baselines and information needs."
    ],
    "explain": "Initiation objectives cover common understanding of reasons, scope, delivery, decision-making, quality, baselines, risks and issues, progress, information needs and business policies."
   },
   {
    "id": "proc-start-init-08",
    "topic": "proc-start-init",
    "type": "scenario",
    "q": "During initiation, the project manager updates the outline business case with the estimated time and costs from the project plan and with the aggregated risks. Which activity is this?",
    "options": [
     "Prepare the outline business case",
     "Prepare the full business case",
     "Update the business case at the stage boundary",
     "Confirm the benefits"
    ],
    "answer": 1,
    "hint": "The outline version is developed further during this process.",
    "why": [
     "The outline business case is prepared earlier, in starting up a project.",
     "Correct: in initiating a project, the outline business case becomes the full business case.",
     "Updating the business case at a stage boundary happens later, in managing a stage boundary.",
     "Confirming benefits happens mostly after the project, not during initiation."
    ],
    "explain": "The full business case, prepared in initiating a project, is used by the project board to authorize the project and to check its viability."
   },
   {
    "id": "proc-start-init-09",
    "topic": "proc-start-init",
    "type": "standard",
    "q": "Why is the version of the PID that was used to authorize the project kept?",
    "options": [
     "So that the actual performance of the project can later be compared with the original basis for approval",
     "So that it can replace the project brief in the next project",
     "So that team managers can use it instead of work package descriptions",
     "Because the PID may not be updated after authorization"
    ],
    "answer": 0,
    "hint": "Think about what the end project report compares against.",
    "why": [
     "Correct: the authorized PID forms a baseline against which actual performance is compared, for example in the end project report.",
     "Each project has its own brief; the PID is not reused as a brief.",
     "Work package descriptions are still needed to hand over work to teams.",
     "The PID is a living set of information and is updated, for example at stage boundaries."
    ],
    "explain": "The PID is updated during the project, but the authorized version stays the reference for judging performance at closure."
   },
   {
    "id": "proc-start-init-10",
    "topic": "proc-start-init",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. In starting up a project, preparing the outline business case and assembling the project brief are [?] and iterative activities that need frequent consultation with stakeholders.",
    "options": [
     "sequential",
     "optional",
     "parallel",
     "separate"
    ],
    "answer": 2,
    "hint": "The two products influence each other.",
    "why": [
     "They are not done one after the other; each informs the other.",
     "Both are needed to request initiation, so they are not optional.",
     "Correct: the outline business case and the project brief are developed in parallel and iteratively.",
     "They are closely linked, not separate, and require regular interaction."
    ],
    "explain": "The outline business case and project brief are developed together, in close consultation with board members and stakeholders."
   },
   {
    "id": "proc-direct-close-01",
    "topic": "proc-direct-close",
    "type": "standard",
    "q": "What is the purpose of the directing a project process?",
    "options": [
     "To enable the project board to be accountable through key decisions and overall control, while delegating day-to-day management to the project manager",
     "To prevent poorly conceived ideas from being initiated",
     "To assign work, monitor it and take corrective action within the stage",
     "To confirm that the objectives in the PID have been achieved"
    ],
    "answer": 0,
    "hint": "This is the process of the project board.",
    "why": [
     "Correct: directing a project lets the board stay accountable without being involved in day-to-day management.",
     "This is the purpose of starting up a project.",
     "This is the purpose of controlling a stage.",
     "This is part of the purpose of closing a project."
    ],
    "explain": "Directing a project: the board makes key decisions, gives direction and manages by exception, and delegates daily management."
   },
   {
    "id": "proc-direct-close-02",
    "topic": "proc-direct-close",
    "type": "standard",
    "q": "Which activity is part of directing a project?",
    "options": [
     "Report highlights",
     "Evaluate the stage",
     "Authorize initiation",
     "Prepare planned closure"
    ],
    "answer": 2,
    "hint": "Look for a decision made by the project board.",
    "why": [
     "Reporting highlights is a project manager activity in controlling a stage.",
     "Evaluating the stage is a project manager activity in managing a stage boundary.",
     "Correct: authorizing initiation is a project board activity in directing a project.",
     "Preparing planned closure is a project manager activity in closing a project."
    ],
    "explain": "Directing a project: authorize initiation, authorize the project, authorize a stage or exception plan, give ongoing direction and authorize project closure."
   },
   {
    "id": "proc-direct-close-03",
    "topic": "proc-direct-close",
    "type": "scenario",
    "q": "A project board member suggests holding weekly progress meetings with the project manager, in addition to the highlight reports. How should this be viewed?",
    "options": [
     "As good practice, because the board should monitor every work package",
     "As unnecessary, because the board manages by exception through reports and a small number of decision points",
     "As required, because the board cannot give advice in any other way",
     "As a replacement for the end stage report"
    ],
    "answer": 1,
    "hint": "Think about how the board keeps control without being overloaded.",
    "why": [
     "Work packages are controlled by the project manager, not by the board.",
     "Correct: the board monitors through reports and controls through decision points, so there should be no need for extra progress meetings.",
     "The board can still give informal advice and guidance when needed, without regular progress meetings.",
     "The end stage report supports the board's decision at the stage boundary and is not replaced by meetings."
    ],
    "explain": "The project board manages by exception. It is not involved in day-to-day work but remains available for informal advice."
   },
   {
    "id": "proc-direct-close-04",
    "topic": "proc-direct-close",
    "type": "standard",
    "q": "Which is an objective of the directing a project process?",
    "options": [
     "To ensure that the user has accepted the project product",
     "To ensure that plans for realizing the post-project benefits are managed and reviewed",
     "To ensure that risks and issues are kept under control within the stage",
     "To ensure that the business can support the products after closure"
    ],
    "answer": 1,
    "hint": "The board's responsibility continues beyond delivery.",
    "why": [
     "Checking user acceptance is an objective of closing a project.",
     "Correct: directing a project ensures plans for post-project benefits are managed and reviewed.",
     "Controlling risks and issues within the stage is an objective of controlling a stage.",
     "Ensuring the business can support the products is an objective of closing a project."
    ],
    "explain": "Directing objectives include authority to initiate, deliver and close; ongoing direction and viability; a link to the business layer; and managing post-project benefit plans."
   },
   {
    "id": "proc-direct-close-05",
    "topic": "proc-direct-close",
    "type": "standard",
    "q": "What is the purpose of the closing a project process?",
    "options": [
     "To decide whether there is still a viable business case for the next stage",
     "To provide a fixed point at which acceptance of the project product is confirmed and the achievement of objectives is recognized",
     "To hand over the remaining project budget to business-as-usual operations",
     "To confirm that all benefits have been fully realized"
    ],
    "answer": 1,
    "hint": "A project is finite and needs a clear end.",
    "why": [
     "Deciding on the next stage happens at a stage boundary.",
     "Correct: closing a project provides a fixed point for confirming acceptance and recognizing that the objectives have been achieved.",
     "Handing over the budget is not a purpose of closing; ownership of the products is transferred.",
     "Most benefits are confirmed after closure through post-project benefit reviews."
    ],
    "explain": "Closing a project confirms acceptance, reviews performance, plans follow-on actions and benefit reviews, and transfers ownership."
   },
   {
    "id": "proc-direct-close-06",
    "topic": "proc-direct-close",
    "type": "scenario",
    "q": "Halfway through the project, the project board decides that the business case is no longer valid and instructs the project manager to stop the project. Which activity should the project manager carry out?",
    "options": [
     "Prepare planned closure",
     "Request the next stage",
     "Prepare premature closure",
     "Take corrective action"
    ],
    "answer": 2,
    "hint": "The project ends earlier than planned, but still in an orderly way.",
    "why": [
     "Planned closure applies when the project reaches its planned end.",
     "Requesting the next stage would continue the project, which the board has decided against.",
     "Correct: the closing a project process is still used, starting with preparing premature closure.",
     "Corrective action keeps a stage within tolerance; it does not close the project."
    ],
    "explain": "Even a premature close uses the closing a project process, so the project is closed in an orderly way and not simply abandoned."
   },
   {
    "id": "proc-direct-close-07",
    "topic": "proc-direct-close",
    "type": "list",
    "q": "Which two are objectives of the closing a project process?\n1. To check user acceptance of the project product.\n2. To ensure the business can support the products when the project is closed.\n3. To prepare the stage plan for the next stage.\n4. To authorize project closure.",
    "options": [
     "1 and 2",
     "2 and 3",
     "3 and 4",
     "1 and 4"
    ],
    "answer": 0,
    "hint": "One option is a project board activity from another process.",
    "why": [
     "Correct: closing a project checks user acceptance and makes sure the business can support the products.",
     "Statement 2 is correct, but preparing a next stage plan belongs to managing a stage boundary.",
     "Both are wrong: next stage plans belong to managing a stage boundary, and authorizing closure is a directing a project activity.",
     "Statement 1 is correct, but authorizing closure is done by the project board in directing a project."
    ],
    "explain": "In closing a project the project manager prepares closure. The project board then authorizes it in directing a project."
   },
   {
    "id": "proc-direct-close-08",
    "topic": "proc-direct-close",
    "type": "missing-word",
    "q": "Identify the missing word in the following sentence. Authorizing project [?] is the last activity of the project board before it is disbanded.",
    "options": [
     "initiation",
     "closure",
     "delivery",
     "stages"
    ],
    "answer": 1,
    "hint": "It is the very end of the board's work.",
    "why": [
     "Authorizing initiation is the first decision of the project board.",
     "Correct: authorizing project closure is the board's last activity, and may need endorsement from the business.",
     "Authorizing the project to deliver happens after initiation, not at the end.",
     "Authorizing stages happens at each stage boundary, before the final closure."
    ],
    "explain": "The project board's decisions: authorize initiation, the project, each stage or exception plan, and finally project closure."
   },
   {
    "id": "proc-direct-close-09",
    "topic": "proc-direct-close",
    "type": "standard",
    "q": "During closing a project, how are benefits handled that will only be realized after the project has ended?",
    "options": [
     "They are removed from the business case because the project can no longer influence them",
     "The project manager stays on after closure to measure them",
     "The benefits management approach is updated to include post-project benefit reviews",
     "They are recorded in the issue register as open issues"
    ],
    "answer": 2,
    "hint": "Someone must still check them after the project team has gone.",
    "why": [
     "Post-project benefits remain part of the justification; they are reviewed later, not removed.",
     "The project management team is disbanded; post-project reviews are the business's responsibility.",
     "Correct: benefits already realized are assessed, and the benefits management approach is updated with post-project reviews.",
     "Open issues get follow-on action recommendations; benefits are handled through the benefits management approach."
    ],
    "explain": "At closure, assess the benefits realized so far and plan the post-project benefit reviews in the benefits management approach."
   },
   {
    "id": "proc-stages-01",
    "topic": "proc-stages",
    "type": "standard",
    "q": "What is the purpose of the controlling a stage process?",
    "options": [
     "To assign and monitor work, handle issues, report progress and take corrective action so the stage stays within tolerance",
     "To agree the requirements for acceptance, execution and delivery of a work package between project manager and team manager",
     "To give the project board enough information to authorize the next stage",
     "To establish solid foundations for the project"
    ],
    "answer": 0,
    "hint": "This is the project manager's day-to-day management.",
    "why": [
     "Correct: controlling a stage covers assigning and monitoring work, issues, reporting and corrective action within stage tolerances.",
     "This describes managing product delivery.",
     "This describes managing a stage boundary.",
     "This describes initiating a project."
    ],
    "explain": "Controlling a stage is used in every delivery stage: authorize work, monitor, deal with issues and risks, report highlights and take corrective action."
   },
   {
    "id": "proc-stages-02",
    "topic": "proc-stages",
    "type": "standard",
    "q": "What is the purpose of the managing product delivery process?",
    "options": [
     "To report stage progress to the project board",
     "To control the link between the project manager and the team manager by agreeing the requirements for acceptance, execution and delivery",
     "To prepare the plan for the next stage",
     "To decide whether to approve requests for change"
    ],
    "answer": 1,
    "hint": "It is the team manager's view of the work.",
    "why": [
     "Stage progress is reported to the board in controlling a stage, through highlight reports.",
     "Correct: managing product delivery controls the link between project manager and team manager through agreed work packages.",
     "Next stage plans are prepared in managing a stage boundary.",
     "Requests for change are decided by the board or a delegated change authority."
    ],
    "explain": "Managing product delivery: accept a work package, execute it and notify completion, all from the team manager's viewpoint."
   },
   {
    "id": "proc-stages-03",
    "topic": "proc-stages",
    "type": "scenario",
    "q": "During a delivery stage, the project manager reviews checkpoint reports, sends a highlight report to the board and resolves a new issue that is within tolerance. Which process is being carried out?",
    "options": [
     "Managing product delivery",
     "Managing a stage boundary",
     "Directing a project",
     "Controlling a stage"
    ],
    "answer": 3,
    "hint": "This is everyday management by the project manager during a stage.",
    "why": [
     "Managing product delivery is carried out by team managers, not the project manager.",
     "Managing a stage boundary happens at or near the end of a stage.",
     "Directing a project is the project board's process.",
     "Correct: reviewing progress, reporting highlights and handling issues within tolerance is controlling a stage."
    ],
    "explain": "Controlling a stage is a cycle: authorize work, monitor, review, handle issues and risks, take corrective action, escalate if needed, and report."
   },
   {
    "id": "proc-stages-04",
    "topic": "proc-stages",
    "type": "scenario",
    "q": "A team manager agrees the content of a work package with the project manager and then creates a team plan to manage the work. Which activity is this?",
    "options": [
     "Authorize a work package",
     "Accept a work package",
     "Execute a work package",
     "Evaluate a work package"
    ],
    "answer": 1,
    "hint": "This is the first activity in managing product delivery.",
    "why": [
     "Authorizing a work package is done by the project manager in controlling a stage.",
     "Correct: accepting a work package is an agreement on what is to be delivered, often followed by a team plan.",
     "Executing a work package is producing the products and reporting through checkpoint reports.",
     "Evaluating a work package is the project manager's review of its status in controlling a stage."
    ],
    "explain": "Project manager authorizes (controlling a stage). Team manager accepts, executes and notifies completion (managing product delivery)."
   },
   {
    "id": "proc-stages-05",
    "topic": "proc-stages",
    "type": "standard",
    "q": "What is the purpose of the managing a stage boundary process?",
    "options": [
     "To take corrective action to keep the stage within tolerance",
     "To confirm user acceptance of the project product",
     "To give the project board enough information to review the current stage, approve the next stage plan and confirm continued business justification",
     "To agree work packages with team managers"
    ],
    "answer": 2,
    "hint": "It prepares the board's stop/go decision.",
    "why": [
     "Corrective action within tolerance is part of controlling a stage.",
     "Confirming user acceptance is part of closing a project.",
     "Correct: the project manager provides the information the board needs to review the stage and decide on the next one.",
     "Agreeing work packages is part of controlling a stage and managing product delivery."
    ],
    "explain": "A decision not to proceed is not a failure. Giving the board too little information to decide is."
   },
   {
    "id": "proc-stages-06",
    "topic": "proc-stages",
    "type": "standard",
    "q": "When is the managing a stage boundary process used?",
    "options": [
     "At the end of every stage, including the final stage",
     "Only when a stage is in exception",
     "At the end of the initiation stage and each later stage except the final one, and to prepare exception plans",
     "Only once, at the end of the initiation stage"
    ],
    "answer": 2,
    "hint": "The final stage ends with closing a project instead.",
    "why": [
     "At the end of the final stage, closing a project is used rather than managing a stage boundary.",
     "It is used at every stage end (except the final stage), not only for exceptions.",
     "Correct: it is used at the end of each stage except the final one, and also to prepare exception plans at any time.",
     "It is repeated at the end of every stage except the final stage."
    ],
    "explain": "Managing a stage boundary is first used at the end of initiation, repeated for each later stage except the last, and also used for exception plans."
   },
   {
    "id": "proc-stages-07",
    "topic": "proc-stages",
    "type": "list",
    "q": "Which two items are typically part of a work package description?\n1. The tolerances for the work package.\n2. The product descriptions of the products to be delivered.\n3. The stage plan for the next stage.\n4. The full business case.",
    "options": [
     "3 and 4",
     "1 and 4",
     "2 and 3",
     "1 and 2"
    ],
    "answer": 3,
    "hint": "A work package tells the team what to produce and within which limits.",
    "why": [
     "Both are wrong: the next stage plan and the business case are project manager and board products, not part of a work package.",
     "Statement 1 is correct, but the full business case is not part of a work package.",
     "Statement 2 is correct, but the next stage plan is prepared in managing a stage boundary.",
     "Correct: a work package includes the product descriptions and the targets and tolerances for the work."
    ],
    "explain": "A work package description includes the work to be done, product descriptions, techniques, constraints, reporting arrangements, tolerances and approval."
   },
   {
    "id": "proc-stages-08",
    "topic": "proc-stages",
    "type": "missing-word",
    "q": "Identify the missing words in the following sentence. In managing a stage boundary, the project manager reports the results of the current stage to the project board in the [?].",
    "options": [
     "highlight report",
     "checkpoint report",
     "end stage report",
     "exception report"
    ],
    "answer": 2,
    "hint": "It is produced at the end of a stage.",
    "why": [
     "Highlight reports are regular, time-driven reports during the stage.",
     "Checkpoint reports go from team managers to the project manager.",
     "Correct: the end stage report summarizes the stage and supports the board's decision on the next stage.",
     "Exception reports are produced when a tolerance breach is forecast."
    ],
    "explain": "Request for the next stage = end stage report + next stage plan (or exception plan) + updated PID, project plan and business case."
   },
   {
    "id": "proc-stages-09",
    "topic": "proc-stages",
    "type": "standard",
    "q": "Which is **NOT** an objective of the controlling a stage process?",
    "options": [
     "To keep the business case under review",
     "To keep risks and issues under control",
     "To ensure the agreed products for the stage meet the agreed quality expectations and are accepted",
     "To prepare the stage plan for the next stage"
    ],
    "answer": 3,
    "hint": "One option happens at the end of the stage, in another process.",
    "why": [
     "Keeping the business case under review is an objective of controlling a stage.",
     "Keeping risks and issues under control is an objective of controlling a stage.",
     "Ensuring the stage's products meet quality expectations is an objective of controlling a stage.",
     "Correct: preparing the next stage plan is an objective of managing a stage boundary."
    ],
    "explain": "Controlling a stage keeps the current stage on track. Planning the next stage happens in managing a stage boundary."
   }
  ]
 }
]);
