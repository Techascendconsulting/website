export type ConsultingDetail = {
  headline: string;
  introduction: string;
  context: string;
  challenges: { title: string; impact: string; response: string }[];
  capabilities: string[];
  approach: { title: string; detail: string }[];
  deliverables: string[];
  outcomes: string[];
  examples: { industry: string; title: string; detail: string }[];
};

export const consultingDetails: Record<string, ConsultingDetail> = {
  'business-analysis': {
    headline: 'Turn competing needs into decisions a team can deliver.',
    introduction: 'Define the problem, agree what success looks like and give delivery teams clear, testable requirements.',
    context: 'A system replacement or service change often starts with a proposed solution. Finance may want better controls, operations may want fewer hand-offs, and customers may want a simpler journey. Business analysis makes those needs explicit before the team commits to scope or technology.',
    challenges: [
      { title: 'Stakeholders describe different problems', impact: 'Competing priorities delay decisions and can create a scope that no team fully owns.', response: 'Map the stakeholders, compare the evidence and facilitate decisions about outcomes and trade-offs.' },
      { title: 'Requirements describe features without the reason', impact: 'Teams can build to specification while leaving the original service problem untouched.', response: 'Trace requirements to user needs, business rules and measurable acceptance criteria.' },
      { title: 'Exceptions surface late', impact: 'Unmapped data, controls and edge cases create rework during testing or after release.', response: 'Work through current journeys, exception paths and operational constraints before implementation.' },
    ],
    capabilities: ['Stakeholder interviews and facilitated workshops', 'Current and future state analysis', 'Requirements, business rules and acceptance criteria', 'Options appraisal and traceability through testing'],
    approach: [
      { title: 'Establish the problem', detail: 'Review the evidence, agree the affected journeys and identify who can make decisions.' },
      { title: 'Compare options', detail: 'Test needs against scenarios and make trade-offs, assumptions and exclusions explicit.' },
      { title: 'Carry decisions into delivery', detail: 'Validate requirements and acceptance criteria with the people who will use, build and test the change.' },
    ],
    deliverables: ['Problem statement and stakeholder map', 'Prioritised requirements and decision log', 'Process views, scenarios and acceptance criteria'],
    outcomes: ['A scope that stakeholders can explain and agree', 'Earlier visibility of exceptions and dependencies', 'Clearer hand-offs into design, delivery and testing'],
    examples: [
      { industry: 'financial-services', title: 'Clarifying onboarding requirements', detail: 'Separate the identity and evidence checks that must be completed from fields collected for convenience. Test the proposed journey with incomplete applications and referrals to manual review.' },
      { industry: 'housing', title: 'Defining a repairs triage service', detail: 'Agree what makes a repair urgent, what information residents can provide and what happens when a contractor cannot complete the visit.' },
    ],
  },
  'business-transformation': {
    headline: 'Make the operating change work beyond launch.',
    introduction: 'Connect strategy to roles, decisions, processes and measures so people know what changes and how to run it.',
    context: 'A change programme can deliver new systems and still leave teams working around the old rules. Clarify who owns decisions, how work moves between teams and what the new operating model requires from managers and front-line staff.',
    challenges: [
      { title: 'Accountability is split across teams', impact: 'Escalations, duplicated checks and slow decisions add management and delivery cost.', response: 'Map decision rights and hand-offs, then agree ownership at the point where the work happens.' },
      { title: 'The target model assumes a clean cutover', impact: 'Unplanned parallel work absorbs capacity and creates an uneven customer experience.', response: 'Sequence the transition around dependencies, readiness and the work that must keep running.' },
      { title: 'Benefits lack an owner', impact: 'Teams can declare delivery complete while operational benefits remain unmeasured.', response: 'Agree a baseline, a benefits owner and a review cadence before launch.' },
    ],
    capabilities: ['Operating model and ownership design', 'Change impact and readiness assessment', 'Workstream coordination and governance', 'Adoption planning and benefits tracking'],
    approach: [
      { title: 'Diagnose the operating gap', detail: 'Describe what happens today and where the operating model prevents teams from meeting their objectives.' },
      { title: 'Design the transition', detail: 'Agree future responsibilities, sequencing, staffing implications and decision points.' },
      { title: 'Support adoption', detail: 'Plan readiness checks, escalation routes and post-launch reviews with operational owners.' },
    ],
    deliverables: ['Current and target operating model views', 'Change impact assessment and transition roadmap', 'Ownership, readiness and benefits measures'],
    outcomes: ['Clearer accountability across teams', 'A transition plan that accounts for business-as-usual work', 'Greater visibility of adoption and realised benefits'],
    examples: [
      { industry: 'housing', title: 'Bringing repairs services under one operating model', detail: 'Agree the hand-off between contact centre, contractor and resident liaison teams, then test ownership for jobs that run late or need repeat visits.' },
      { industry: 'public-services', title: 'Transitioning to a shared casework function', detail: 'Define what remains local, what is pooled, how work is allocated and where vulnerable or complex cases are escalated.' },
    ],
  },
  'business-process-improvement': {
    headline: 'Find where work slows down and remove the cause.',
    introduction: 'Investigate queues, manual hand-offs and repeat work before investing in automation or adding capacity.',
    context: 'A process may look efficient in a diagram while teams spend hours checking inboxes, rekeying information and chasing exceptions. Start with real work samples and demand patterns so improvements address what consumes time and causes delays.',
    challenges: [
      { title: 'Incomplete inputs circulate between teams', impact: 'Repeat requests extend processing time and make demand look larger than it is.', response: 'Examine returns and refusals, then define what is needed to accept work first time.' },
      { title: 'Work waits at approvals and hand-offs', impact: 'Long queues can hide available capacity and create avoidable staffing pressure.', response: 'Compare processing time with waiting time and challenge the checks that add little control value.' },
      { title: 'Standard work and exceptions share one route', impact: 'Simple requests wait behind complex cases and exception work becomes hard to see.', response: 'Design routes for routine and non-routine cases with clear triggers and routes back into the main flow.' },
    ],
    capabilities: ['Process walkthroughs and work sampling', 'Demand, queue and exception analysis', 'Future-state workflows and operating controls', 'Pilot design and measurement'],
    approach: [
      { title: 'Follow the work', detail: 'Review representative cases, interview the teams handling them and record delay and failure points.' },
      { title: 'Redesign with the people involved', detail: 'Test simplified intake, ownership and escalation rules against everyday and exceptional cases.' },
      { title: 'Measure the pilot', detail: 'Compare turnaround time, rework and quality with the baseline before scaling the change.' },
    ],
    deliverables: ['Current-state map and bottleneck evidence', 'Future-state workflow and control points', 'Prioritised changes and pilot measures'],
    outcomes: ['Less avoidable rekeying and repeat handling', 'Shorter queues and clearer work ownership', 'Better evidence for capacity and automation decisions'],
    examples: [
      { industry: 'retail-logistics', title: 'Reducing repeat handling in returns', detail: 'Trace common return reasons to the evidence needed for approval. Separate routine returns from cases requiring stock, supplier or fraud checks.' },
      { industry: 'housing', title: 'Reducing repeat repair visits', detail: 'Compare intake details with contractor reports to identify what causes failed visits, then test changes to booking questions and appointment confirmation.' },
    ],
  },
  'digital-transformation': {
    headline: 'Make technology decisions around the service they must improve.',
    introduction: 'Define the operating need, assess systems and integration options, and plan implementation around data, people and service continuity.',
    context: 'A new platform cannot resolve unclear ownership or poor data quality by itself. Digital transformation should connect customer and operational needs to decisions about tooling, interfaces, records, migration and how teams will work after the change.',
    challenges: [
      { title: 'Systems do not share complete or reliable data', impact: 'Manual reconciliation and duplicate records make reporting slower and less trustworthy.', response: 'Map data ownership and interfaces, then define validation rules and the treatment of exceptions.' },
      { title: 'Technology is selected before the service is understood', impact: 'Poor fit can drive expensive customisation, change requests and workarounds.', response: 'Translate service needs into evaluation criteria and test options against representative user journeys.' },
      { title: 'Cutover plans focus on technical completion', impact: 'Unready teams, missing data or unclear fallback processes can disrupt operations.', response: 'Agree migration checks, readiness criteria, escalation and fallback alongside technical delivery.' },
    ],
    capabilities: ['Digital discovery and technology option appraisal', 'System requirements and vendor evaluation criteria', 'Integration and migration requirements', 'Business readiness, testing and cutover planning'],
    approach: [
      { title: 'Trace needs to systems and data', detail: 'Map the journeys, records and dependencies that affect current performance.' },
      { title: 'Evaluate options and transition costs', detail: 'Compare fit, integration effort, migration, operational risk and continuing support needs.' },
      { title: 'Plan and validate implementation', detail: 'Agree testing, adoption and cutover criteria with your technical and operational teams.' },
    ],
    deliverables: ['Options assessment and decision criteria', 'Integration and migration requirements', 'Readiness, testing and cutover plans'],
    outcomes: ['Better evidence for technology investment decisions', 'Fewer manual exchanges between systems', 'Clearer ownership of data and transition risks'],
    examples: [
      { industry: 'retail-logistics', title: 'Connecting stock and order information', detail: 'Compare which system owns stock, order and fulfilment records. Define interface behaviour for delayed updates, partial shipments and rejected orders.' },
      { industry: 'public-services', title: 'Moving casework off a shared mailbox', detail: 'Define case ownership, retention and access requirements before selecting a tool. Plan how in-flight cases will be migrated and checked.' },
    ],
  },
  'ai-and-intelligent-automation': {
    headline: 'Reduce manual effort without losing control of decisions.',
    introduction: 'Find where workflow automation or AI can help, assess the costs and risks, and test a bounded use case before expanding.',
    context: 'Repetitive checking, fragmented information and slow routing can consume capacity even when teams already have good systems. Some work is better handled by predictable rules and integration. AI may be useful where information is unstructured or variable, provided outputs can be checked and people can intervene.',
    challenges: [
      { title: 'Staff rekey or review the same information repeatedly', impact: 'Routine handling increases processing cost and reduces the time available for exceptions and customer service.', response: 'Measure volumes and variation, then assess rules-based capture, validation and routing before adding a language model.' },
      { title: 'Information needed for decisions is fragmented', impact: 'Staff spend time locating records and may make inconsistent decisions using different versions of the same information.', response: 'Assess data quality, access and ownership. Consider assisted search or summarisation where staff can verify the source.' },
      { title: 'Pilots lack operational safeguards', impact: 'Unclear accountability, unreliable outputs or unchecked vendor costs can make a promising demonstration unsuitable for real work.', response: 'Define review thresholds, escalation, access controls, monitoring and rollback before introducing a pilot into an operational workflow.' },
    ],
    capabilities: ['Workflow and automation opportunity assessment', 'AI suitability, data readiness and evaluation criteria', 'Human review, exception and escalation design', 'Pilot requirements, adoption and operational controls'],
    approach: [
      { title: 'Size the opportunity', detail: 'Establish a baseline for volume, handling time, error and cost. Compare process simplification, rules-based automation and AI-assisted options.' },
      { title: 'Design a bounded pilot', detail: 'Select a representative workflow, set quality and intervention thresholds and agree where people retain decision authority.' },
      { title: 'Evaluate before expanding', detail: 'Compare quality, cost per case, exceptions and workload with the baseline. Agree controls and ownership for any wider rollout.' },
    ],
    deliverables: ['Prioritised opportunities and suitability assessment', 'Pilot scope, test cases and evaluation measures', 'Human review, monitoring and fallback requirements'],
    outcomes: ['Less manual handling where automation is suitable', 'More consistent access to information for staff', 'Clear decision ownership and a basis for evaluating return on investment'],
    examples: [
      { industry: 'financial-services', title: 'Assisted review of incoming evidence', detail: 'Classify documents and flag missing material for staff to verify. Keep the eligibility or risk decision with the authorised reviewer.' },
      { industry: 'retail-logistics', title: 'Routing delivery exceptions', detail: 'Use rules to route familiar exceptions and consider AI-assisted summarisation for unstructured messages. Compare time saved against review effort and error rates.' },
    ],
  },
  'product-and-delivery-consulting': {
    headline: 'Keep product priorities tied to what customers and teams need.',
    introduction: 'Turn discovery into a prioritised delivery plan, clarify trade-offs and keep readiness visible as decisions change.',
    context: 'A roadmap can become an inventory of requests from different teams. A useful product and delivery approach ties each decision to a user or business problem and protects the capacity needed for testing, adoption and handover.',
    challenges: [
      { title: 'Roadmap items lack a clear rationale', impact: 'Teams can spend delivery capacity on low-value features while customer problems remain.', response: 'Frame initiatives by the problem and intended outcome, then test priority against evidence and delivery effort.' },
      { title: 'Dependencies surface after commitments are made', impact: 'Replanning and blocked work disrupt forecasts and leave stakeholders with conflicting expectations.', response: 'Make dependencies, assumptions and decisions visible alongside the delivery plan.' },
      { title: 'Release dates become the only measure', impact: 'Support and operations teams can inherit work they are unprepared to run, even when the milestone was met.', response: 'Build operational readiness, acceptance and post-release measures into the delivery cadence.' },
    ],
    capabilities: ['Product discovery and outcome definition', 'Roadmap and backlog prioritisation', 'Delivery planning, dependencies and governance', 'Release readiness and operational handover'],
    approach: [
      { title: 'Frame the decision', detail: 'Clarify whose problem is being solved, what success means and which assumptions need testing.' },
      { title: 'Plan around capacity and dependencies', detail: 'Prioritise the work, agree ownership and set a decision cadence that reflects the delivery risk.' },
      { title: 'Check value and readiness', detail: 'Review evidence as work progresses and agree who owns adoption, service support and follow-up measures.' },
    ],
    deliverables: ['Outcome-led roadmap and prioritised backlog', 'Delivery plan, dependencies and decision log', 'Release readiness and handover checklist'],
    outcomes: ['Clearer trade-offs when priorities compete', 'Earlier visibility of blockers and delivery risk', 'Better alignment between release, adoption and business outcomes'],
    examples: [
      { industry: 'public-services', title: 'Prioritising a resident self-service release', detail: 'Choose initial transactions by demand, accessibility and operational readiness. Keep assisted routes visible and agree how channel changes will be measured.' },
      { industry: 'retail-logistics', title: 'Sequencing fulfilment improvements', detail: 'Separate customer promise changes from the stock and carrier dependencies needed to fulfil them. Plan releases against operational capacity and peak demand.' },
    ],
  },
};
