type TalkAbstract = {
	summary: string;
	sourceLabel: string;
	sourceUrl: string;
};

// Key abstracts by the published talk slug, independently of the synced event data.
export const talkAbstracts = new Map<string, TalkAbstract>([
	[
		'securing-front-end-attack-surfaces',
		{
			summary:
				'Liran Tal and Eric Graham explain why cross-site scripting still matters in modern front-end frameworks and how dependencies add risk to JavaScript applications. They discuss tools and workflows that help front-end developers account for security from the packages they install to the code they serve at the edge.',
			sourceLabel: 'SnykCon session description',
			sourceUrl: 'https://snykcon2020.sched.com/event/eypI/securing-front-end-attack-surfaces',
		},
	],
	[
		'friend-or-foe-typescript-security-fallacies',
		{
			summary:
				'Through hands-on examples from a TypeScript web app, Liran Tal shows where compile-time type checks end and runtime security checks begin. The session uses HTTP parameter pollution and prototype pollution to explain what developers still need to check when they use a schema validation library such as Zod.',
			sourceLabel: 'Voxxed Days session description',
			sourceUrl: 'https://romania.voxxeddays.com/friend-or-foe-typescript-security-fallacies/',
		},
	],
	[
		'the-secret-life-of-developer-advocates',
		{
			summary:
				'Liran Tal reflects on his first year as a developer advocate at a company that builds open-source security tools. He shares what the day-to-day work involved, which challenges he faced, and what stood out, giving developers considering the role a sense of what to expect early in a DevRel career.',
			sourceLabel: 'Dublin DevRel Meetup session description',
			sourceUrl: 'https://www.devrelmeetup.com/devrel-meetup/meetup-with-david-neal-liran-tal',
		},
	],
]);
