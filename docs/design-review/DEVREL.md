# Developer Relations landing page

## Purpose

`/devrel` is Liran Tal’s first-person philosophy of Developer Relations and a portfolio of how he practices it. Practitioners should find ideas they can argue with or apply. Product and engineering leaders should see how DevRel contributes to decisions and adoption. Community members should recognize the work of sustaining an ecosystem. The CV remains the place for hiring details.

## Page structure

| Section | Component | Content |
| --- | --- | --- |
| What is DevRel? | Split hero and relationship map | Define the discipline in terms of developers, product teams, and open-source ecosystems. Use linked map nodes as a second way into the page. |
| What I believe | Manifesto with an editorial rail | Take positions on trust, product advocacy, stewardship, and accountability. Give each position a practical consequence. |
| How I practice DevRel | Native accordion | Show how community advocacy, Forward Research, and Growth Engineering work at Snyk. Each panel pairs what the team does with how Liran evaluates it and links to an example. |
| Selected work | Featured case and paired case studies | Lead with Snyk Advisor and a diagram of what its package assessment covered. Follow with The Big Fix and VulnBench. Credit the team and link to public evidence. |
| Beyond the company | Community contribution records | Give the Node.js Foundation working group and OWASP room for specific contributions and source links. |
| DevRel in the age of AI | Outlook panel and reading links | Cover agent-facing developer experience, runnable materials, reproducible evidence, and the continuing value of human judgment and community relationships. |

Use the existing Forma Refined shell, Inter, and shared paper, ink, surface, muted, and rule tokens. Desktop pairs a left-aligned headline with a framed relationship diagram, and uses asymmetric splits for the manifesto and featured work. Mobile follows source order in a single column. Practical artifacts and explicit outcomes supply the visual detail. Navigation belongs in the shared menu, with contextual entry points from the homepage and CV.

The route is static. The accordion uses native disclosure with a shared name for mutually exclusive panels. The layout works with scripts disabled, supports keyboard use and both site themes, and uses the existing social-card pipeline. The PR preview should load directly at `/devrel`.

## Follow-up — DevRel Radar

Publish a separate `/devrel/radar` route when the first set of entries is ready. Link to its latest edition from the outlook panel. Take inspiration from the [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar) as a way to communicate an editorial stance over time.

- Group entries by **Developer experience**, **Advocacy and education**, **Community and ecosystem**, and **Research and measurement**.
- Use four stances: **Use** for practices with evidence worth applying, **Try** for scoped experiments, **Watch** for emerging signals, and **Reconsider** for work whose costs or assumptions deserve another look.
- Store each edition in version-controlled content. Give each entry a stable slug, category, stance, publication and review dates, evidence links, rationale, and a practical next step. Reuse slugs across editions so a change in stance can show its history and reasoning.
- Make the radar graphic and a filterable list use the same entries. The list provides a keyboard-friendly, linkable reading experience and access to every entry on small screens. Use the same filters for both views and communicate stance with text as well as position.
- Publish an edition when there is enough evidence to explain its changes. Begin with a hand-curated edition and archive older editions at stable URLs.
