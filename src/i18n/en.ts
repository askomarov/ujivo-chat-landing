import type { Dictionary } from './types';

export const en: Dictionary = {
	meta: {
		title: 'Ujivo Chat — Website messages straight into Telegram',
		description:
			'A visitor writes on your site — you reply from Telegram. No dashboard glued to your phone. Free for now.',
	},

	nav: {
		how: 'How it works',
		features: 'Features',
		forWhom: 'Who it’s for',
		faq: 'FAQ',
	},

	actions: {
		login: 'Log in',
		try: 'Try it free',
	},

	a11y: {
		menu: 'Menu',
		theme: 'Dark theme',
		sound: 'Sound effects',
		language: 'Language',
		send: 'Send',
		skipToContent: 'Skip to content',
		mainNav: 'Main navigation',
		footerNav: 'Footer navigation',
	},

	hero: {
		badge: 'Website chat → Telegram',
		titleLine: 'Website messages —',
		titleAccent: 'straight into Telegram',
		subtitle:
			'A visitor writes on your site — you reply from the group you already use. No need to open a dashboard just to keep the lead.',
		ctaPrimary: 'Try it free',
		ctaSecondary: 'How it works',
	},

	mockup: {
		browserUrl: 'yoursite.com',
		operatorName: 'Support',
		visitorMessage: 'Hi! Is this item still in stock?',
		operatorMessage: 'Hi! Yes, it’s in stock. Want to place an order?',
		inputPlaceholder: 'Type a message…',
		arrowLabel: ['message', 'sent to TG'],
		groupName: 'Ujivo Chat · Threads',
		groupSubtitle: 'topics · 12 chats',
		topics: [
			{
				name: 'John — yoursite.com',
				time: '14:32',
				message: 'Hi! Is this item still in stock?',
				unread: 2,
			},
			{ name: 'Mary — yoursite.com', time: '14:18', message: 'Thanks! Placing the order ✅' },
			{ name: 'Alex — yoursite.com', time: '13:45', message: 'Can I get a custom order?' },
		],
	},

	pain: {
		eyebrow: 'Sound familiar?',
		title: 'The dashboard slows you down',
		items: [
			{
				problem: 'You can’t live in a dashboard all day',
				solution: 'Reply from Telegram on your phone — like any other chat',
			},
			{
				problem: 'Every conversation dumped into one feed',
				solution: 'Each visitor gets their own topic. Threads stay clean',
			},
			{
				problem: 'The widget looks off-brand',
				solution: 'Set the colours in the dashboard and see the result at once',
			},
		],
	},

	how: {
		eyebrow: 'How it works',
		title: 'Three steps to launch',
		items: [
			{
				title: 'Sign up and paste the code',
				text: 'Enter your site’s domain, copy the code from the dashboard and paste it before the closing `</body>`.',
			},
			{
				title: 'Connect a Telegram group',
				text: 'Turn on topics in the group, add the bot as an admin who can manage topics, and send the command from the dashboard to the group.',
			},
			{
				title: 'Reply from your phone',
				text: 'Type in Telegram — the visitor sees it in the widget instantly.',
			},
		],
	},

	spotlight: {
		eyebrow: 'Core feature',
		title: 'Telegram is your operator desk',
		subtitle:
			'No separate chat app. Conversations land where you’re already reachable.',
		items: [
			{
				strong: 'Group notifications.',
				rest: 'A new message from the site — an instant ping in Telegram.',
			},
			{
				strong: 'A topic per conversation.',
				rest: 'Each visitor gets their own topic. Nothing gets mixed up.',
			},
			{
				strong: 'Reply in a topic = reply on the site.',
				rest: 'Type in the topic — the text shows up in the visitor’s widget.',
			},
			{
				strong: 'Dashboard link from Telegram.',
				rest: 'The button under a message opens that conversation in the dashboard.',
			},
		],
		cta: 'Try it free',
		phoneTitle: 'Ujivo · Threads',
		phoneBadge: 'Open in dashboard',
		phoneTopics: [
			{
				name: 'John — yoursite.com',
				time: 'now',
				message: 'Hi! Is this item still in stock?',
				unread: 2,
			},
			{ name: 'Mary — yoursite.com', time: '14:18', message: 'Thanks! Placing the order ✅' },
			{ name: 'Alex — yoursite.com', time: '13:45', message: 'Can I get a custom order?' },
			{ name: 'Olivia — yoursite.com', time: '12:10', message: 'When does the next batch arrive?' },
		],
	},

	features: {
		eyebrow: 'Features',
		title: 'What Ujivo Chat does',
		items: [
			{
				title: 'Widget for any site',
				text: 'A light script — no heavy framework, doesn’t slow the page. On phones the chat opens full screen.',
			},
			{
				title: 'Instant replies',
				text: 'Messages arrive at once, with no page reload. The chat button counts unread ones.',
			},
			{
				title: 'Web dashboard',
				text: 'Replies, history, unread counters — when you’re at a computer. See who is on the site now and which page they’re on.',
			},
			{
				title: 'Visitor contact',
				text: 'A form on the first message — fill or skip. The contact is pinned to the conversation card, and the Telegram topic is renamed after the visitor.',
			},
			{
				title: 'Colours that match',
				text: 'Pick your brand colour, or set the panel, bubbles and buttons one by one.',
			},
			{
				title: 'Operator name and avatar',
				text: 'The widget header shows who’s replying. Visitors see a real person.',
			},
			{
				title: 'Automatic greeting',
				text: 'Turn it on, and the chat opens by itself for new visitors with your first message.',
			},
			{
				title: 'One site per account',
				text: 'The chat works on the domain you enter and its subdomains. Your code won’t run on someone else’s site.',
			},
		],
	},

	whom: {
		eyebrow: 'Who it’s for',
		title: 'If you run the business from your phone',
		items: [
			{
				title: 'Online store',
				text: 'Someone asks “is it in stock?” — you answer in Telegram and close the sale.',
			},
			{
				title: 'Service with enquiries',
				text: 'A client writes in the landing widget — the request hits your group instantly.',
			},
			{
				title: 'Course / webinar',
				text: 'A hot question from the page — a fast reply while they’re still there.',
			},
			{
				title: 'Solo, no team',
				text: 'One person, one Telegram — no extra apps or tabs.',
			},
		],
	},

	honest: {
		title: 'Honestly, what’s missing so far',
		text: 'Right now: widget + Telegram + dashboard, one site per account. The dashboard and the widget’s labels are in English only, and the Telegram bot labels messages in Russian. You can’t send photos or files, only text. No AI agent, no WhatsApp or Max, no end-to-end encryption, pricing isn’t ready. It’s an early version — but it’s live and it works.',
	},

	faq: {
		eyebrow: 'FAQ',
		title: 'Frequent questions',
		items: [
			{
				question: 'Do I have to sit in the dashboard?',
				answer:
					'No. You can reply from Telegram — the dashboard isn’t required. You can also reply from the dashboard; settings and history live there too.',
			},
			{
				question: 'Is it hard to install?',
				answer:
					'No. Copy the code from the dashboard and paste it before `</body>`. The dashboard has step-by-step instructions for WordPress, Shopify, Tilda, Wix, Google Tag Manager and Next.js. If someone else looks after your site, there’s a ready message to send them. Tilda needs a paid plan for custom code, and Wix needs a connected domain.',
			},
			{
				question: 'Is it a bot? Who replies?',
				answer:
					'A real person replies. The bot only relays messages between the site and Telegram — it doesn’t write for you.',
			},
			{
				question: 'Can two people or a team reply?',
				answer:
					'Yes, through Telegram. Anyone in the group can reply, so add only people you trust. The visitor sees one name and avatar, the ones you set in the dashboard. For now there’s one dashboard login per account.',
			},
			{
				question: 'How many sites can I use?',
				answer:
					'One site per account for now. Subdomains such as `shop.example.com` work with no extra setup. If your site moves, you can change the domain in the dashboard.',
			},
			{
				question: 'What about visitor data?',
				answer:
					'On the first message, visitors see a contact form (name, email, phone) — fill it in or skip, with a button in the widget to send it later. We also store the browser type and language, the time of the visit and the page they’re on. The contact is saved to the visitor card, not the chat history, and arrives in Telegram as a separate message. Inactive conversations are deleted automatically after 90 days.',
			},
			{
				question: 'Can I delete my account?',
				answer:
					'Yes, in the dashboard, at any time. Your site, conversations and visitor contacts are permanently deleted with it. Messages already sent to your Telegram group stay there, and you delete those yourself.',
			},
			{
				question: 'Are chats encrypted? What if there’s a breach?',
				answer:
					'Everything travels over HTTPS only. In the dashboard, only the site owner sees the history; a visitor sees only their own conversation. There’s no Signal-style end-to-end encryption — on purpose: otherwise you couldn’t reply from Telegram and the dashboard. Jivo, Crisp and Intercom work the same way. To keep less data around, old conversations are deleted after 90 days; the copy in your Telegram group stays under your control.',
			},
		],
	},

	cta: {
		titleLine: 'Don’t lose leads',
		titleAccent: 'while opening a dashboard',
		subtitle: 'Paste the widget. Connect Telegram. Reply from your phone.',
		button: 'Create an account',
		note: 'Sign up with your email or Telegram. Free for now, no card needed.',
	},

	footer: {
		tagline: 'Website messages — straight into Telegram.',
		brand: 'Ujivo Chat',
	},

	notFound: {
		title: 'Page not found',
		text: 'Looks like this page doesn’t exist. Head back home.',
		back: 'Back home',
	},
};
