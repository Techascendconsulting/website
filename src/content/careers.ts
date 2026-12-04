export const departments = {
  analysis: 'Business Analysis and Consulting',
  delivery: 'Agile and Product Delivery',
  transformation: 'Business and Technology Transformation',
} as const;

type RoleProfile = {
  slug: string;
  title: string;
  department: keyof typeof departments;
  discipline: string;
  summary: string;
  overview: string;
  responsibilities: string[];
  essential: string[];
  desirable: string[];
  qualifications: string;
  competencies: string[];
  status: 'future' | 'open' | 'closed' | 'filled';
  published: boolean;
  location?: string;
  employmentType?: string;
  applicationUrl?: string;
};

const futureRole = { status: 'future', published: true } as const;

export const roles: RoleProfile[] = [
  {
    ...futureRole, slug: 'business-analyst', title: 'Business Analyst', department: 'analysis', discipline: 'Business analysis',
    summary: 'Investigate business problems and turn stakeholder needs into requirements that delivery teams can test.',
    overview: 'A Business Analyst helps a client work out what needs to change before committing to a solution. The role connects business users, operational owners and delivery teams, following decisions from discovery through design, testing and implementation.',
    responsibilities: [
      'Interview stakeholders and observe how work is done. Compare what people report with service data, records and sample cases.',
      'Map current processes, information flows and exceptions. Establish where delays, errors or repeated work originate.',
      'Elicit and prioritise business needs, rules and requirements. Translate them into scenarios and acceptance criteria the team can validate.',
      'Compare solution options against business outcomes, operational constraints and risks. Record decisions and trace them through design and testing.',
      'Support user acceptance testing and use feedback from operational teams to identify gaps before handover.',
    ],
    essential: ['Experience facilitating conversations with business and technical stakeholders and resolving conflicting requirements.', 'Evidence of producing process models, requirements and acceptance criteria that were used in delivery.', 'Ability to work independently with ambiguous information and explain how evidence led to a recommendation.'],
    desirable: ['Experience with an agile delivery team or with service redesign and digital change.', 'Confidence using operational data to validate a problem or compare options.'],
    qualifications: 'BCS Business Analysis Foundation, IIBA ECBA or equivalent practical experience may be relevant.',
    competencies: ['Stakeholder engagement', 'Problem investigation', 'Requirements traceability', 'Solution evaluation'],
  },
  {
    ...futureRole, slug: 'senior-business-analyst', title: 'Senior Business Analyst', department: 'analysis', discipline: 'Business analysis',
    summary: 'Lead analysis across complex workstreams, resolve scope disputes and set the standard for evidence and requirements.',
    overview: 'A Senior Business Analyst leads the analysis on client engagements that cross teams, systems or business functions. The role establishes the decision-making process, gives sponsors a clear view of trade-offs and coaches analysts on work that affects multiple delivery teams.',
    responsibilities: ['Define the analysis scope, work plan and dependencies alongside the engagement lead.', 'Facilitate decisions between senior stakeholders with competing priorities, and record the evidence and compromises behind the outcome.', 'Connect capabilities, processes, data and requirements across workstreams so gaps are identified before implementation.', 'Review the quality of analysis artefacts and mentor analysts on discovery, modelling and stakeholder work.', 'Work with test and transition leads to confirm business scenarios, coverage and acceptance ownership.'],
    essential: ['Experience leading analysis on complex organisational or technology change with competing priorities.', 'Ability to work with sponsors and operational teams and explain delivery implications in commercial terms.', 'Evidence of maintaining analysis quality and traceability across multiple teams or workstreams.'],
    desirable: ['Consultancy experience covering more than one client or operating context.', 'Experience supporting a major platform implementation, migration or operating-model change.'],
    qualifications: 'BCS International Diploma in Business Analysis, IIBA CBAP or equivalent experience may be relevant.',
    competencies: ['Analysis leadership', 'Facilitation and negotiation', 'Systems thinking', 'Coaching'],
  },
  {
    ...futureRole, slug: 'business-process-analyst', title: 'Business Process Analyst', department: 'analysis', discipline: 'Process improvement',
    summary: 'Find where work slows down, test changes with frontline teams and define measures for a pilot.',
    overview: 'A Business Process Analyst works with the people who receive, process and hand over work. The role identifies why demand queues, gets returned or leaves the normal route and builds an evidence base for redesign, automation or capacity decisions.',
    responsibilities: ['Walk through real cases with frontline teams and compare the documented process with what happens in practice.', 'Map queues, hand-offs, controls and exception paths using a level of detail operational teams can maintain.', 'Measure avoidable rework and distinguish active handling time from time spent waiting.', 'Co-design simplified intake, ownership and escalation rules with the people who will use them.', 'Define pilot measures and check for unintended effects on workload, control quality and customer experience.'],
    essential: ['Applying process mapping and root-cause analysis to real service or operational problems.', 'Working with operational data and explaining the limitations of a sample or baseline.', 'Facilitating collaborative redesign with frontline teams and control owners.'],
    desirable: ['Experience with process mining, quality improvement or automation discovery.', 'Experience designing and evaluating small operational pilots.'],
    qualifications: 'Lean Six Sigma, BPMN training or equivalent process-improvement experience may be relevant.',
    competencies: ['Process modelling', 'Root-cause analysis', 'Operational measurement', 'Workshop facilitation'],
  },
  {
    ...futureRole, slug: 'ai-business-analyst', title: 'AI Business Analyst', department: 'analysis', discipline: 'Intelligent automation',
    summary: 'Define where AI or automation is suitable and turn business risks into measurable pilot requirements.',
    overview: 'An AI Business Analyst brings a business analysis lens to AI-enabled change. The role focuses on workflow suitability, reliable evidence, human review and the practical conditions under which a client should proceed, simplify the process or use predictable rules.',
    responsibilities: ['Map a candidate workflow, its data sources and exception routes, and agree the manual baseline.', 'Compare process simplification, rules-based automation and AI-assisted options against volume, variation and business impact.', 'Define representative evaluation cases, quality thresholds and examples requiring human intervention.', 'Translate privacy, access, review and fallback needs into requirements that technical teams can test.', 'Help operational owners interpret pilot results, error patterns and cost per case before a wider rollout decision.'],
    essential: ['Experience eliciting business requirements and translating risks into measurable acceptance criteria.', 'Working understanding of data quality, AI limitations and the importance of human decision ownership.', 'Ability to collaborate with technical, risk and operational teams and communicate uncertainty clearly.'],
    desirable: ['Experience evaluating AI-assisted search, document workflows or automation pilots.', 'Familiarity with data governance or model evaluation in a client delivery setting.'],
    qualifications: 'Business analysis or responsible AI training may be relevant. Demonstrated workplace experience is equally valuable.',
    competencies: ['Workflow discovery', 'Evaluation design', 'Responsible AI judgement', 'Risk communication'],
  },
  {
    ...futureRole, slug: 'scrum-master', title: 'Scrum Master', department: 'delivery', discipline: 'Agile delivery',
    summary: 'Coach a cross-functional team to focus, remove recurring impediments and improve how it delivers.',
    overview: 'A Scrum Master supports a client team in delivering useful increments and learning through feedback. The role helps the team use Scrum effectively, builds a healthy working environment and makes blockers visible to the people able to resolve them.',
    responsibilities: ['Facilitate planning, reviews and retrospectives, helping participants agree useful decisions and follow-up actions.', 'Coach the team and Product Owner on clear goals, an understandable backlog and a workable definition of done.', 'Help resolve impediments, escalating cross-team or organisational blockers with evidence and ownership.', 'Use delivery and team feedback to identify improvement experiments, including excessive work in progress or hand-off delays.', 'Support collaboration with stakeholders and protect the team’s capacity to deliver on agreed commitments.'],
    essential: ['Experience supporting a cross-functional Scrum team and facilitating difficult conversations.', 'Working knowledge of Scrum, flow, incremental delivery and continuous improvement.', 'Ability to help teams and stakeholders resolve blockers without taking ownership of their work.'],
    desirable: ['Experience in mixed agile and governance environments.', 'Familiarity with Kanban practices and useful measures of flow.'],
    qualifications: 'Professional Scrum Master I, Certified ScrumMaster or equivalent practical experience may be relevant.',
    competencies: ['Team facilitation', 'Impediment removal', 'Coaching', 'Continuous improvement'],
  },
  {
    ...futureRole, slug: 'senior-scrum-master', title: 'Senior Scrum Master', department: 'delivery', discipline: 'Agile delivery',
    summary: 'Improve delivery across teams and resolve impediments that cannot be addressed inside one team.',
    overview: 'A Senior Scrum Master supports delivery across connected teams, where shared platforms, approvals or specialists can affect several outcomes at once. The role coaches teams and other Scrum Masters and helps leaders understand how organisational decisions affect the flow of work.',
    responsibilities: ['Facilitate cross-team planning and dependency discussions with Product Owners and delivery leads.', 'Diagnose recurring impediments using evidence about wait time, work in progress and hand-offs.', 'Coach teams to adapt working practices while preserving meaningful feedback and transparency.', 'Mentor Scrum Masters and facilitate retrospectives on systemic problems that span teams.', 'Support leadership in making decisions on constraints such as shared approvals and capacity without treating delivery metrics as performance targets.'],
    essential: ['Experience coaching multiple teams or a team within a complex delivery environment.', 'Evidence of resolving systemic impediments through influence and collaboration.', 'Skill in interpreting flow data and facilitating productive discussions with senior stakeholders.'],
    desirable: ['Experience growing a community of practice or mentoring agile practitioners.', 'Experience integrating iterative delivery with commercial, risk or governance obligations.'],
    qualifications: 'Professional Scrum Master II, Advanced Certified ScrumMaster or equivalent experience may be relevant.',
    competencies: ['Systems coaching', 'Cross-team facilitation', 'Flow analysis', 'Influencing leaders'],
  },
  {
    ...futureRole, slug: 'agile-transformation-lead', title: 'Agile Transformation Lead', department: 'delivery', discipline: 'Agile delivery',
    summary: 'Help leaders change the operating practices and constraints that affect agility across an organisation.',
    overview: 'An Agile Transformation Lead works with client leadership and delivery teams to improve how the organisation prioritises, funds and delivers change. The role connects transformation strategy with practical experiments in governance, team design and continuous improvement.',
    responsibilities: ['Assess how decisions, funding, dependencies and release practices affect end-to-end delivery.', 'Co-design a transformation strategy and roadmap shaped around business outcomes and organisational readiness.', 'Work with leaders to adapt accountabilities, governance and operating-model practices.', 'Support pilot teams, build coaching capability and create evidence-based feedback loops across functions.', 'Track adoption and operational outcomes, using the findings to adapt the transition plan.'],
    essential: ['Experience leading or shaping organisation-wide agile or operating-model change.', 'Ability to work with executive sponsors, team leaders and practitioners with different incentives.', 'Evidence of using delivery, adoption and qualitative data to assess change and guide decisions.'],
    desirable: ['Experience with portfolio governance or product operating models.', 'Familiarity with transformation in organisations with significant assurance or regulatory obligations.'],
    qualifications: 'Agile coaching, organisational change or delivery leadership qualifications may be relevant alongside demonstrable transformation experience.',
    competencies: ['Transformation strategy', 'Leadership engagement', 'Operating-model design', 'Organisational learning'],
  },
  {
    ...futureRole, slug: 'product-owner', title: 'Product Owner', department: 'delivery', discipline: 'Product management',
    summary: 'Translate customer problems into a prioritised backlog and use evidence to make product trade-offs.',
    overview: 'A Product Owner works with client stakeholders and a delivery team to decide what to build next and why. The role keeps the backlog connected to product goals, makes prioritisation transparent and helps the team test whether delivered work improves the intended outcome.',
    responsibilities: ['Clarify user problems and product goals with research, service data and stakeholder evidence.', 'Prioritise backlog items against customer impact, delivery cost, dependencies and risk.', 'Work with design, engineering and business analysis to define useful slices and meaningful acceptance criteria.', 'Review increments with users and stakeholders and adapt priorities when evidence changes.', 'Agree adoption and operational support measures with the teams responsible for running the service.'],
    essential: ['Experience managing a product backlog and explaining trade-offs to stakeholders.', 'Ability to translate business outcomes and customer needs into incremental delivery priorities.', 'Evidence of using feedback and data to revise a roadmap or release plan.'],
    desirable: ['Experience with discovery experiments, service design or product analytics.', 'Experience of product ownership on a client engagement or with multiple operational stakeholders.'],
    qualifications: 'Professional Scrum Product Owner, Certified Scrum Product Owner or equivalent product experience may be relevant.',
    competencies: ['Outcome-led prioritisation', 'Backlog management', 'Customer discovery', 'Commercial judgement'],
  },
  {
    ...futureRole, slug: 'delivery-manager', title: 'Delivery Manager', department: 'delivery', discipline: 'Delivery management',
    summary: 'Plan and coordinate multidisciplinary delivery around outcomes, dependencies and operational readiness.',
    overview: 'A Delivery Manager helps client teams deliver change reliably when scope, capacity and risk evolve. The role keeps delivery decisions visible, coordinates dependencies and gives sponsors a practical view of progress, trade-offs and readiness.',
    responsibilities: ['Agree milestones, delivery measures, decision owners and escalation routes with client and team leads.', 'Maintain a delivery plan that reflects dependencies, delivery capacity and uncertainty.', 'Surface risks early and help teams negotiate scope, timing or resourcing trade-offs.', 'Coordinate testing, release readiness and handover with platform, operational and user-facing teams.', 'Respond to changes in delivery evidence and use retrospectives to improve how the wider group works.'],
    essential: ['Experience coordinating a multidisciplinary team on business or technology delivery.', 'Ability to handle dependencies and report uncertain forecasts clearly to client stakeholders.', 'Evidence of managing risks and working with operational owners through release or handover.'],
    desirable: ['Experience managing supplier dependencies or multiple delivery workstreams.', 'Experience blending iterative delivery with formal governance and assurance.'],
    qualifications: 'APM, PRINCE2, agile delivery or equivalent experience may be relevant to different engagements.',
    competencies: ['Delivery planning', 'Risk and dependency management', 'Commercial communication', 'Release readiness'],
  },
  {
    ...futureRole, slug: 'business-transformation-consultant', title: 'Business Transformation Consultant', department: 'transformation', discipline: 'Transformation consulting',
    summary: 'Turn strategic priorities into changes to how teams, decisions and services operate.',
    overview: 'A Business Transformation Consultant helps client sponsors turn strategic intentions into workable changes across people, processes and operating models. The role creates a shared view of how the organisation works today, what needs to change and how to sustain the transition.',
    responsibilities: ['Assess operating constraints, decision rights and cross-team hand-offs with managers and frontline teams.', 'Compare operating-model options and explain the impact on ownership, service continuity and cost.', 'Define the target model and sequence the transition around dependencies, capacity and readiness.', 'Work with change and delivery leads to agree adoption support, controls and decision forums.', 'Agree benefits baselines with owners and track whether the business can sustain the new arrangements.'],
    essential: ['Experience shaping or delivering change affecting multiple business functions.', 'Ability to develop evidence-based operating-model recommendations and explain trade-offs to senior clients.', 'Experience defining practical transition plans and meaningful business measures.'],
    desirable: ['Experience on shared-services, service redesign or operating-model programmes.', 'Confidence assessing business cases, transition costs and benefits ownership.'],
    qualifications: 'Operating-model, change management or programme delivery qualifications may be relevant. Equivalent client experience is valued.',
    competencies: ['Operating-model design', 'Consulting judgement', 'Transition planning', 'Benefits measurement'],
  },
  {
    ...futureRole, slug: 'digital-transformation-consultant', title: 'Digital Transformation Consultant', department: 'transformation', discipline: 'Transformation consulting',
    summary: 'Connect service needs to decisions on digital platforms, integration, migration and adoption.',
    overview: 'A Digital Transformation Consultant helps clients make technology decisions around the services they need to improve. The role works across business and technical teams to clarify the operating need, compare options and plan change around data, people and service continuity.',
    responsibilities: ['Map how customers and staff use the service today, including assisted channels and exceptions.', 'Define requirements and evaluation criteria for technology options, platforms and suppliers.', 'Work with architects and data specialists to make integration, migration and ownership risks explicit.', 'Sequence implementation and transition activity around service continuity, accessibility and readiness.', 'Agree adoption, service performance and operational ownership measures with the client before rollout.'],
    essential: ['Experience supporting digital service change or a platform implementation.', 'Ability to translate technical dependencies into client decisions and operating implications.', 'Evidence of coordinating business requirements, transition readiness and stakeholder needs.'],
    desirable: ['Experience evaluating suppliers or applications and supporting data migration.', 'Familiarity with service standards, accessibility or digital governance in a client environment.'],
    qualifications: 'Relevant digital delivery, service design or enterprise architecture training may be useful, alongside equivalent delivery experience.',
    competencies: ['Options appraisal', 'Service design thinking', 'Technology translation', 'Change readiness'],
  },
  {
    ...futureRole, slug: 'change-management-consultant', title: 'Change Management Consultant', department: 'transformation', discipline: 'Change management',
    summary: 'Help people and operational teams prepare for change and measure whether they can sustain it.',
    overview: 'A Change Management Consultant defines what shifts for the people who use or run a service. The role works with sponsors, operational leaders and delivery teams to manage the impact of change and create feedback loops that show where adoption support is needed.',
    responsibilities: ['Assess change impacts by role and team, including changes to responsibilities, decisions and working routines.', 'Map stakeholders and advise sponsors on engagement, communications and manager support.', 'Develop practical learning and adoption plans alongside the delivery and operational readiness plans.', 'Define measures for adoption, readiness and user confidence, and use evidence to address barriers.', 'Agree handover and reinforcement activities with managers who will support the change after launch.'],
    essential: ['Experience planning people-centred change across more than one stakeholder group.', 'Ability to design impact assessments, stakeholder plans and meaningful adoption measures.', 'Confidence facilitating discussions about concerns and supporting operational leaders through change.'],
    desirable: ['Experience with technology adoption or multi-workstream transformation.', 'Experience supporting champions networks, train-the-trainer programmes or post-launch reinforcement.'],
    qualifications: 'APMG Change Management, Prosci or equivalent workplace change experience may be relevant.',
    competencies: ['Impact assessment', 'Sponsor and stakeholder engagement', 'Adoption measurement', 'Facilitation'],
  },
  {
    ...futureRole, slug: 'ai-and-automation-consultant', title: 'AI and Automation Consultant', department: 'transformation', discipline: 'Intelligent automation',
    summary: 'Shape and evaluate automation initiatives with clear business value, safeguards and operational ownership.',
    overview: 'An AI and Automation Consultant helps clients decide which opportunities to pursue, then shapes pilots the operation can evaluate and control. The role brings together business owners, engineering, data, governance and support teams from initial assessment to a decision about scaling.',
    responsibilities: ['Screen workflows against value, error impact, data readiness and the availability of simpler options.', 'Define pilot scope, commercial assumptions and quality, cost and intervention thresholds.', 'Work with technical teams on controls for access, monitoring, evaluation, escalation and fallback.', 'Assess pilot results against the baseline and explain where the evidence supports or limits adoption.', 'Develop rollout and ownership recommendations covering support, change management and ongoing assurance.'],
    essential: ['Experience assessing or delivering an automation, data or AI-enabled change initiative.', 'Understanding of evaluation, human oversight and operational risk in AI-assisted workflows.', 'Ability to communicate uncertainty, cost and delivery implications to business sponsors and technical teams.'],
    desirable: ['Experience with workflow platforms, AI-assisted document handling or enterprise integration.', 'Experience working with privacy, security and risk teams on pilot controls.'],
    qualifications: 'Training in responsible AI, process automation or technology consulting may be relevant alongside practical delivery experience.',
    competencies: ['Opportunity assessment', 'Pilot design', 'Responsible AI governance', 'Executive communication'],
  },
];

export const publishedRoles = roles.filter(({ published }) => published);
export const rolePath = (slug: string) => `/careers/${slug}`;

const recruitmentEnabled: boolean = false;

export function applicationLink(role: RoleProfile) {
  if (!recruitmentEnabled || role.status !== 'open' || !role.applicationUrl) return undefined;
  return role.applicationUrl;
}
