import type { Dictionary } from './types';

export const sr: Dictionary = {
	meta: {
		title: 'Ujivo Chat — Poruke sa sajta odmah u Telegram',
		description:
			'Posetilac piše na sajtu — ti odgovaraš iz Telegrama. Bez posebnog panela u džepu. Trenutno besplatno.',
	},

	nav: {
		how: 'Kako radi',
		features: 'Mogućnosti',
		forWhom: 'Za koga',
		faq: 'FAQ',
	},

	actions: {
		login: 'Prijava',
		try: 'Isprobaj besplatno',
	},

	a11y: {
		menu: 'Meni',
		theme: 'Tamna tema',
		sound: 'Zvučni efekti',
		language: 'Jezik',
		send: 'Pošalji',
		skipToContent: 'Preskoči na sadržaj',
		mainNav: 'Glavna navigacija',
		footerNav: 'Navigacija u podnožju',
	},

	hero: {
		badge: 'Chat za sajt → Telegram',
		titleLine: 'Poruke sa sajta —',
		titleAccent: 'odmah u Telegram',
		subtitle:
			'Posetilac piše na sajtu — ti odgovaraš iz grupe koju već koristiš. Ne moraš da otvaraš panel da ne izgubiš lead.',
		ctaPrimary: 'Isprobaj besplatno',
		ctaSecondary: 'Kako radi',
	},

	mockup: {
		browserUrl: 'yoursite.rs',
		operatorName: 'Podrška',
		visitorMessage: 'Zdravo! Da li je ovaj artikal još na stanju?',
		operatorMessage: 'Zdravo! Da, ima. Da poručimo?',
		inputPlaceholder: 'Unesite poruku…',
		arrowLabel: ['poruka', 'otišla u TG'],
		groupName: 'Ujivo Chat · Dijalozi',
		groupSubtitle: 'teme · 12 dijaloga',
		topics: [
			{
				name: 'Ivan — yoursite.rs',
				time: '14:32',
				message: 'Zdravo! Da li je ovaj artikal još na stanju?',
				unread: 2,
			},
			{ name: 'Marija — yoursite.rs', time: '14:18', message: 'Hvala! Poručujem ✅' },
			{ name: 'Aleksa — yoursite.rs', time: '13:45', message: 'Može li individualna porudžbina?' },
		],
	},

	pain: {
		eyebrow: 'Zvuči poznato?',
		title: 'Panel usporava odgovore',
		items: [
			{
				problem: 'Ne sediš ceo dan u kabinetu',
				solution: 'Odgovaraš iz Telegrama sa telefona — kao u običnom četu',
			},
			{
				problem: 'Svi dijalozi u jednoj traci',
				solution: 'Svaki posetilac — posebna tema. Prepiske se ne mešaju',
			},
			{
				problem: 'Vidžet izgleda strano na sajtu',
				solution: 'Boje podešavaš u kabinetu i odmah vidiš rezultat',
			},
		],
	},

	how: {
		eyebrow: 'Kako radi',
		title: 'Tri koraka do pokretanja',
		items: [
			{
				title: 'Registruj se i ubaci kod',
				text: 'Upiši domen sajta, kopiraj kod iz kabineta i nalepi ga pre zatvarajućeg `</body>`.',
			},
			{
				title: 'Poveži Telegram grupu',
				text: 'Uključi teme u grupi, dodaj bota kao admina sa pravom da upravlja temama i pošalji u grupu komandu iz kabineta.',
			},
			{
				title: 'Odgovaraj sa telefona',
				text: 'Pišeš u Telegramu — posetilac odmah vidi odgovor u vidžetu.',
			},
		],
	},

	spotlight: {
		eyebrow: 'Glavna funkcija',
		title: 'Telegram je tvoj radni sto',
		subtitle:
			'Posebna aplikacija za chat nije potrebna. Dijalozi stižu tamo gde si već dostupan.',
		items: [
			{
				strong: 'Obaveštenje u grupu.',
				rest: 'Nova poruka sa sajta — odmah push u Telegram.',
			},
			{
				strong: 'Tema za svaki dijalog.',
				rest: 'Svaki posetilac — svoja tema. Prepiske se ne mešaju.',
			},
			{
				strong: 'Odgovor u temi = odgovor na sajtu.',
				rest: 'Pišeš u temu — tekst se pojavi u vidžetu kod posetioca.',
			},
			{
				strong: 'Link u kabinet iz Telegrama.',
				rest: 'Dugme ispod poruke otvara taj dijalog u kabinetu.',
			},
		],
		cta: 'Isprobaj besplatno',
		phoneTitle: 'Ujivo · Dijalozi',
		phoneBadge: 'Otvori u admin panelu',
		phoneTopics: [
			{
				name: 'Ivan — yoursite.rs',
				time: 'sada',
				message: 'Zdravo! Da li je ovaj artikal još na stanju?',
				unread: 2,
			},
			{ name: 'Marija — yoursite.rs', time: '14:18', message: 'Hvala! Poručujem ✅' },
			{ name: 'Aleksa — yoursite.rs', time: '13:45', message: 'Može li individualna porudžbina?' },
			{ name: 'Olga — yoursite.rs', time: '12:10', message: 'Kad stiže nova pošiljka?' },
		],
	},

	features: {
		eyebrow: 'Mogućnosti',
		title: 'Šta Ujivo Chat ume',
		items: [
			{
				title: 'Vidžet za bilo koji sajt',
				text: 'Lagani skript: ne vuče framework i ne usporava stranicu. Na telefonu se chat otvara preko celog ekrana.',
			},
			{
				title: 'Trenutni odgovori',
				text: 'Poruke stižu odmah, bez osvežavanja stranice. Na dugmetu chata je broj nepročitanih.',
			},
			{
				title: 'Web kabinet',
				text: 'Odgovori, istorija, nepročitano — kad ti više odgovara računar. Vidiš ko je sada na sajtu i na kojoj stranici.',
			},
			{
				title: 'Kontakt posetioca',
				text: 'Forma pri prvoj poruci — popuni ili preskoči. Kontakt se vezuje za karticu dijaloga, a tema u Telegramu dobija ime posetioca.',
			},
			{
				title: 'Boje pod sajt',
				text: 'Izaberi boju brenda ili posebno podesi panel, balončiće i dugmad.',
			},
			{
				title: 'Ime i avatar operatera',
				text: 'U zaglavlju vidžeta — ko odgovara. Posetilac vidi živog čoveka.',
			},
			{
				title: 'Automatski pozdrav',
				text: 'Uključi ga i novom posetiocu će se chat sam otvoriti, sa tvojom prvom porukom.',
			},
			{
				title: 'Jedan sajt po nalogu',
				text: 'Chat radi na domenu koji upišeš i na njegovim poddomenima. Na tuđem sajtu tvoj kod neće raditi.',
			},
		],
	},

	whom: {
		eyebrow: 'Za koga',
		title: 'Ako vodiš biznis sa telefona',
		items: [
			{
				title: 'Online prodavnica',
				text: 'Pitaju „ima li na stanju?” — odgovaraš iz Telegrama i zatvaraš porudžbinu.',
			},
			{
				title: 'Usluga sa upitima',
				text: 'Klijent piše u vidžet na landing stranici — zahtev odmah u tvojoj grupi.',
			},
			{
				title: 'Kurs / vebinar',
				text: 'Vruće pitanje sa landinga — brz odgovor dok je osoba još na stranici.',
			},
			{
				title: 'Solo bez tima',
				text: 'Jedna osoba, jedan Telegram — bez suvišnih aplikacija i tabova.',
			},
		],
	},

	honest: {
		title: 'Iskreno o tome čega još nema',
		text: 'Sada: vidžet + Telegram + kabinet, jedan sajt po nalogu. Kabinet i natpisi u vidžetu su za sada samo na engleskom, a Telegram bot označava poruke na ruskom. Ne mogu da se šalju slike i fajlovi, samo tekst. Nema AI agenta, nema WhatsApp i Max, nema end-to-end šifrovanja, tarife još nisu spremne. Ovo je rana verzija — ali živi i radi.',
	},

	faq: {
		eyebrow: 'FAQ',
		title: 'Česta pitanja',
		items: [
			{
				question: 'Moram li da sedim u admin panelu?',
				answer:
					'Ne. Možeš da odgovaraš iz Telegrama — kabinet nije obavezan. Iz kabineta takođe pišeš posetiocima; tu su i podešavanja i istorija.',
			},
			{
				question: 'Teško je instalirati?',
				answer:
					'Ne. Kopiraj kod iz kabineta i nalepi ga pre `</body>`. U kabinetu postoje uputstva korak po korak za WordPress, Shopify, Tilda, Wix, Google Tag Manager i Next.js. Ako sajt održava neko drugi, tu je i gotova poruka za njega. Na Tildi je za sopstveni kod potreban plaćeni paket, a na Wixu povezan domen.',
			},
			{
				question: 'Da li je to bot? Ko odgovara?',
				answer:
					'Odgovara živ čovek. Bot samo prenosi poruke između sajta i Telegrama — ne piše umesto tebe.',
			},
			{
				question: 'Možemo li da odgovaramo udvoje ili kao tim?',
				answer:
					'Da, preko Telegrama. Odgovoriti može svako ko je u grupi, zato dodaj samo svoje ljude. Posetilac vidi jedno ime i avatar, koje zadaš u kabinetu. Za sada postoji jedna prijava u kabinet po nalogu.',
			},
			{
				question: 'Koliko sajtova mogu?',
				answer:
					'Za sada jedan sajt po nalogu. Poddomeni kao što je `shop.example.com` rade bez dodatnih podešavanja. Ako se sajt preseli, domen možeš da promeniš u kabinetu.',
			},
			{
				question: 'Šta je sa podacima posetilaca?',
				answer:
					'Pri prvoj poruci posetilac vidi formu (ime, email, telefon) — može da popuni ili preskoči, a kasnije u vidžetu postoji dugme. Čuvamo i jezik i tip pregledača, vreme posete i otvorenu stranicu. Kontakt se čuva u kartici posetioca, ne u istoriji prepiske, i stiže u Telegram kao posebna poruka. Neaktivni dijalozi se automatski brišu posle 90 dana.',
			},
			{
				question: 'Mogu li da obrišem nalog?',
				answer:
					'Da, u kabinetu, u bilo kom trenutku. Sa nalogom se trajno brišu sajt, dijalozi i kontakti posetilaca. Poruke koje su već stigle u tvoju Telegram grupu ostaju tamo i brišeš ih ti.',
			},
			{
				question: 'Da li je prepiska šifrovana? Šta ako dođe do upada?',
				answer:
					'Sve ide isključivo preko HTTPS-a. Istoriju u kabinetu vidi samo vlasnik sajta, a posetilac samo svoj dijalog. End-to-end šifrovanja kao u Signalu nema — namerno: inače ne bi mogao da odgovaraš iz Telegrama i kabineta. Isto rade Jivo, Crisp i Intercom. Da bi se čuvalo manje podataka, stari dijalozi se brišu posle 90 dana; kopija u tvojoj Telegram grupi ostaje pod tvojom kontrolom.',
			},
		],
	},

	cta: {
		titleLine: 'Ne gubi leadove',
		titleAccent: 'dok otvaraš admin panel',
		subtitle: 'Ubaci vidžet. Poveži Telegram. Odgovaraj sa telefona.',
		button: 'Napravi nalog',
		note: 'Registracija putem emaila ili Telegrama. Trenutno besplatno, bez kartice.',
	},

	footer: {
		tagline: 'Poruke sa sajta — odmah u Telegram.',
		brand: 'Ujivo Chat',
	},

	notFound: {
		title: 'Stranica nije pronađena',
		text: 'Izgleda da ova stranica ne postoji. Vrati se na početnu.',
		back: 'Na početnu',
	},
};
