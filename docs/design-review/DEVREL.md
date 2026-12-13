# Developer Relations landing page

## Purpose

`/devrel` is Liran Tal’s first-person philosophy of Developer Relations and a portfolio of how he practices it. Practitioners should find ideas they can argue with or apply. Product and engineering leaders should see how DevRel contributes to decisions and adoption. Community members should recognize the work of sustaining an ecosystem. The CV remains the place for hiring details.

## Page structure

| Section | Component | Content |
| --- | --- | --- |
| What is DevRel? | Split hero and relationship map | Define the discipline in terms of developers, product teams, and open-source ecosystems. Use linked map nodes as a second way into the page. The ecosystem node leads to the stewardship principle. |
| What I believe | Manifesto with an editorial rail | Take positions on trust, practical demos, small tools, how ecosystem signals shape product bets, stewardship, and accountability. The Haifa talk gives a firsthand example of changing course. |
| How I practice DevRel | Native accordion and launch workflow | Show how community advocacy, Forward Research, and Growth Engineering work at Snyk. The launch workflow adapts “the gift” from Liran’s X playbook and pairs discovery, first use, and repeat use with their respective signals. |
| Selected work | Featured case and paired case studies | Lead with Snyk Advisor and a diagram of what its package assessment covered. Pair it with Vuln Cost as a second path from a DevRel tool to a product capability. Pair The Big Fix with AI Security Engineers. Give VulnBench room to compare the two studies and disclose Snyk’s role, then connect VulnBump as a co-authored case. |
| DevRel in the age of AI | Outlook and agent quickstart workflow | Keep the agent quickstart and add a second workflow about building VulnBench 2.0, from documenting the process to publishing evidence others can check. |

Use the existing Forma Refined shell, Inter, and shared paper, ink, surface, muted, and rule tokens. Desktop pairs a left-aligned headline with a framed relationship diagram, and uses asymmetric splits for the manifesto and featured work. Mobile follows source order in a single column. Practical artifacts and explicit outcomes supply the visual detail. Navigation belongs in the shared menu, with contextual entry points from the homepage and CV.

The route is static. The accordion uses native disclosure with a shared name for mutually exclusive panels. The layout works with scripts disabled, supports keyboard use and both site themes, and uses the existing social-card pipeline. The PR preview should load directly at `/devrel`.

## Editorial sources

- [DevRel in 2026](https://lirantal.com/blog/devrel-2026-thematic-shifts-product-centric-advocacy-coding-agents) grounds product-centric advocacy, the Haifa talk, ecosystem-led product discovery, short experiments, and the shift away from generic search-driven content.
- [DevRel engagement and GTM on X](https://lirantal.com/blog/devrel-engagement-gtm-tactics-on-x-twitter) gives the launch workflow its demo and actionable gift. Discovery and referrals are signals at different stages. Repeat use comes from Liran’s measurement approach in the CV.
- [Five Pillars of Augmented Agentic Software Development](https://lirantal.com/blog/five-pillars-augmented-agentic-software-development) grounds instructions, specs, and tool access. [Traits of AI-native Products](https://lirantal.com/blog/ai-first-devtool-companies-and-devrel) grounds concise logs and structured errors. The latter title is the article served by the shared slug.
- [Agentic Marketing](https://lirantal.com/blog/agentic-marketing-future-ai-driven-marketing-strategies) informs possible Radar experiments on ecosystem listening and onboarding.

The public-post brief supplied leads. The Haifa account and editorial strategy draw on the 2026 essay. Vuln Cost draws on the [CV](https://lirantal.com/cv#questions) and the [archived project](https://github.com/snyk/vulncost).

The work-agent handoff supplied public sources for the following additions:

- [VulnBench JS 1.0](https://arxiv.org/abs/2606.15762) and [VulnBench 2.0](https://arxiv.org/abs/2610.38617) ground the comparison of repeatability, benchmark design, and complementary results. The counts are findings within the study, with a disclosed vendor role.
- [Snyk’s account of the Cursor build](https://snyk.io/blog/180-run-security-benchmark-cursor/) grounds the workflow, human approvals, team credit, and the run count.
- [VulnBump](https://arxiv.org/abs/2610.17374) supplies the task counts and pass criteria. [AI Security Engineers](https://aiseceng.io) supplies the chapter and country counts and the course completion credential.

### VulnBench visuals

The JS 1.0 chart shows the distribution of 161 unique unmatched reports by recurrence across five runs. The 2.0 Sankey partitions the 108 reference vulnerabilities into findings shared by the two evaluated configurations, findings unique to either, and misses. The ribbon sizes encode the published counts. The totals and labeled group counts remain readable in text, and native radio controls highlight each flow without JavaScript. [JS 1.0 preprint](https://arxiv.org/abs/2606.15762) · [2.0 preprint](https://arxiv.org/abs/2610.38617)

## Follow-up — DevRel Radar

Publish a separate `/devrel/radar` route when the first set of entries is ready. Link to its latest edition from the outlook panel. Take inspiration from the [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar) as a way to communicate an editorial stance over time.

- Group entries by **Developer experience**, **Advocacy and education**, **Community and ecosystem**, and **Research and measurement**.
- Use four stances: **Use** for practices with evidence worth applying, **Try** for scoped experiments, **Watch** for emerging signals, and **Reconsider** for work whose costs or assumptions deserve another look.
- Store each edition in version-controlled content. Give each entry a stable slug, category, stance, publication and review dates, evidence links, rationale, and a practical next step. Reuse slugs across editions so a change in stance can show its history and reasoning.
- Make the radar graphic and a filterable list use the same entries. The list provides a keyboard-friendly, linkable reading experience and access to every entry on small screens. Use the same filters for both views and communicate stance with text as well as position.
- Publish an edition when there is enough evidence to explain its changes. Begin with a hand-curated edition and archive older editions at stable URLs.

Candidate entries for a first edition:

- **AI-assisted ecosystem listening.** Look for recurring problems in public developer conversations, verify them with practitioners, and record whether the findings changed a product decision.
- **Onboarding based on developer milestones.** Try context-specific help after a meaningful milestone. Assess whether developers complete the next useful task and come back.
- **Agent skills as a DevRel deliverable.** Test whether developers find, use, and return to a skill for a specific workflow. Revisit the stance when there is evidence of repeat use or community contributions.
- **Public benchmarks as a DevRel deliverable.** Track whether outside practitioners can reproduce the results, build on the work, or change their practices because of it.
- **Harness settings in agent evaluations.** Watch whether published benchmarks report what the review tool can inspect and what its policy allows it to flag. Revisit as studies reproduce these effects across tools and models. [VulnBench 2.0](https://arxiv.org/abs/2610.38617)
- **Documented workflows for agent-assisted research.** Watch for a second public project that reuses the same skills and reports review effort or defects. [VulnBench 2.0 build](https://snyk.io/blog/180-run-security-benchmark-cursor/)
