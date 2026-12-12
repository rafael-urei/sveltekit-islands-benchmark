// Content for the /big page: the kind of long marketing page real products ship.
// Everything here is static text. It only costs JavaScript if the framework hydrates it.

export const logos = [
	'Northwind',
	'Lumen Labs',
	'Harbor & Co',
	'Fieldnote',
	'Quarry',
	'Saltmarsh',
	'Bright Ferry',
	'Oakline'
];

export const stats = [
	{ value: '12k', label: 'people on the waiting list' },
	{ value: '0.2s', label: 'median search time' },
	{ value: '99.9%', label: 'sync uptime in beta' },
	{ value: '4.8', label: 'average beta rating' }
];

export const testimonials = [
	{ name: 'Marina Costa', role: 'Product designer', quote: 'I stopped losing ideas in random apps. Everything lands in Tidepool and I can actually find it later.' },
	{ name: 'Daniel Okafor', role: 'Backend engineer', quote: 'Search that understands "that thing about retries from last month" is worth the price alone.' },
	{ name: 'Priya Raman', role: 'PhD student', quote: 'My reading notes finally live in one place. I write, I search, I cite. That is the whole workflow.' },
	{ name: 'Lucas Ferreira', role: 'Founder', quote: 'Meeting notes, investor follow-ups, half-baked ideas. Tidepool holds all of it without me organising anything.' },
	{ name: 'Hannah Becker', role: 'Teacher', quote: 'I plan lessons on the train with no signal. It just syncs when I get to school.' },
	{ name: 'Tomás Alvarez', role: 'Journalist', quote: 'I type quotes as people speak. Weeks later I search one word and the whole interview comes back.' },
	{ name: 'Aiko Tanaka', role: 'UX researcher', quote: 'Interview snippets used to be scattered across docs. Now I search across every study at once.' },
	{ name: 'Samuel Nwosu', role: 'Engineering manager', quote: 'One-on-one notes, decisions, follow-ups. I open it before every meeting.' },
	{ name: 'Clara Jensen', role: 'Writer', quote: 'The app gets out of the way. It feels like a blank page that remembers everything.' },
	{ name: 'Rafael Moreno', role: 'Freelance developer', quote: 'Client requirements, snippets, invoices to send. Search beats any folder structure I tried.' },
	{ name: 'Fatima Zahra', role: 'Pharmacist', quote: 'Quick notes between patients, private and offline. Exactly what I needed.' },
	{ name: 'Oliver Grant', role: 'Data analyst', quote: 'I keep SQL snippets and the reasoning behind them. Finding both together is a superpower.' },
	{ name: 'Beatriz Lima', role: 'Marketing lead', quote: 'Campaign ideas come at odd hours. Tidepool is open before I forget them.' },
	{ name: 'Noah Schmidt', role: 'Student', quote: 'Lecture notes, searchable in plain words, the night before the exam. Enough said.' },
	{ name: 'Yara Haddad', role: 'Architect', quote: 'Site visit notes with no reception, synced by the time I am back at the office.' },
	{ name: 'Ethan Brooks', role: 'Podcast host', quote: 'Every episode starts as a pile of notes. Now the pile is searchable.' },
	{ name: 'Sofia Rossi', role: 'Translator', quote: 'Glossaries per client, found instantly. It saves me an hour a week, easily.' },
	{ name: 'Kwame Mensah', role: 'Nonprofit director', quote: 'Board notes, donor conversations, grant ideas. One place, no setup.' },
	{ name: 'Elena Petrova', role: 'Scientist', quote: 'Lab observations by date, searchable by what happened. Simple and reliable.' },
	{ name: 'Gabriel Santos', role: 'Product manager', quote: 'I paste in feedback all day. Searching it later is where Tidepool shines.' }
];

export const comparison: { feature: string; tidepool: boolean; docs: boolean; folders: boolean }[] = [
	{ feature: 'Saves as you type', tidepool: true, docs: true, folders: false },
	{ feature: 'Search in plain words', tidepool: true, docs: false, folders: false },
	{ feature: 'No folders or tags needed', tidepool: true, docs: false, folders: false },
	{ feature: 'Works fully offline', tidepool: true, docs: false, folders: true },
	{ feature: 'Syncs across devices', tidepool: true, docs: true, folders: false },
	{ feature: 'Export to plain Markdown', tidepool: true, docs: false, folders: true },
	{ feature: 'Opens in under a second', tidepool: true, docs: false, folders: true },
	{ feature: 'End-to-end encrypted sync', tidepool: true, docs: false, folders: false }
];

export const posts = [
	{ title: 'Why we dropped folders', date: 'Nov 28, 2026', tag: 'Product', excerpt: 'Folders force you to decide where a thought belongs before you have finished thinking it. Here is what we built instead.' },
	{ title: 'Search that remembers like you do', date: 'Nov 14, 2026', tag: 'Engineering', excerpt: 'People rarely remember the exact words they wrote. They remember the gist. Our search is built around that.' },
	{ title: 'Offline first, sync second', date: 'Oct 30, 2026', tag: 'Engineering', excerpt: 'Your notes live on your device. Sync is a convenience layer, not a requirement. This shaped every decision we made.' },
	{ title: 'What 500 beta testers taught us', date: 'Oct 12, 2026', tag: 'Research', excerpt: 'We read every piece of feedback. The top request surprised us: fewer features, not more.' },
	{ title: 'Designing for the half-formed thought', date: 'Sep 25, 2026', tag: 'Design', excerpt: 'Most note apps are built for finished documents. Ours is built for the messy first draft of an idea.' },
	{ title: 'Exporting is a feature, not a threat', date: 'Sep 9, 2026', tag: 'Product', excerpt: 'If you can not leave, you are not a customer, you are a hostage. Every note exports to plain Markdown.' }
];

export const changelog = [
	{ version: '0.9', date: 'Dec 2026', items: ['Search results now show matching sentences', 'Faster startup on older phones', 'Fixed sync conflicts on rapid edits'] },
	{ version: '0.8', date: 'Nov 2026', items: ['Markdown export for all notes', 'Keyboard shortcuts on desktop', 'Dark mode follows the system setting'] },
	{ version: '0.7', date: 'Oct 2026', items: ['End-to-end encrypted sync', 'Pinned notes', 'Improved search for typos'] },
	{ version: '0.6', date: 'Sep 2026', items: ['Offline mode on all platforms', 'Note history for 30 days', 'Smaller install size'] },
	{ version: '0.5', date: 'Aug 2026', items: ['First public beta', 'Plain-word search', 'Sync between two devices'] }
];

export const faqs = [
	{ q: 'When does the beta open?', a: 'We are inviting people in small groups. Join the list and you will get one email when your spot is ready.' },
	{ q: 'Where are my notes stored?', a: 'On your device first. If you turn on sync, an encrypted copy is kept so your other devices stay up to date.' },
	{ q: 'Can I export my notes?', a: 'Yes. Export everything as plain Markdown files at any time, on any plan.' },
	{ q: 'Does search work offline?', a: 'Yes. The search index lives on your device, so it works with no connection at all.' },
	{ q: 'Which platforms are supported?', a: 'macOS, Windows, iOS and Android during the beta. Linux and a web version are planned.' },
	{ q: 'Can I import from other apps?', a: 'You can import Markdown and plain text files today. Importers for popular apps are on the roadmap.' },
	{ q: 'Is there a team plan?', a: 'Not yet. Tidepool is built for personal notes first. Shared spaces may come later.' },
	{ q: 'What happens if I cancel Pro?', a: 'You keep every note. You go back to the Free plan limits and can still export everything.' },
	{ q: 'Do you read my notes?', a: 'No. Synced notes are encrypted on your device before they leave it. We cannot read them.' },
	{ q: 'How do I give feedback?', a: 'Every beta build has a feedback button. We read all of it, and we reply to most of it.' }
];
