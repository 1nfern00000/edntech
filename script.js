document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const preloader = document.getElementById('preloader');
    const appContainer = document.getElementById('app-container');
    const langButtons = document.querySelectorAll('.lang-option');
    const tileGrid = document.querySelector('.tile-grid');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    const modalHomeBtn = document.querySelector('.modal-home-btn');
    const edneseInterface = document.getElementById('ednese-interface');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const dinoModal = document.getElementById('dino-modal');
    const crawlContainer = document.getElementById('star-wars-crawl');

    // --- Data ---
    const tileData = {
        'who-we-are': {
            en: 'Who We Are',
            af: 'Wie Ons Is'
        },
        'what-we-do': {
            en: 'What We Do',
            af: 'Wat Ons Doen'
        },
        'insurance': {
            en: 'Insurance Repairs & Reports',
            af: 'Versekering-Herstellings en Verslae'
        },
        'buy': {
            en: 'Buy Our Stuff',
            af: 'Koop Ons Produkte'
        },
        'sell': {
            en: 'Sell Your Stuff',
            af: 'Verkoop Jou Produkte'
        },
        'faq': {
            en: 'FAQ',
            af: 'Vrae en Antwoorde'
        },
        'contact': {
            en: 'Contact Us',
            af: 'Kontak Ons'
        }
    };

    const pageContent = {
        'who-we-are': {
            en: `<h2>Who We Are</h2>
                 <p>At EDN Tech, we’ve been living and breathing technology for over two decades — long enough to remember when “cloud” just meant rain, and a phone was something you couldn’t drop in the bath. With 20+ years in the technology space, we’ve seen it all, fixed most of it, and improved the rest. From the days of chunky desktops and dial‑up internet to today’s sleek smartphones, smartwatches, and AI‑powered everything, we’ve been right there — learning, adapting, and perfecting our craft.</p>
                 <p>We’re manufacturer‑approved repairers for all major mobile brands, which means your warranty is safe, your insurer trusts us, and your device gets the VIP treatment it deserves. Whether it’s hardware or software, phones or laptops, tablets or iPads, even wearables — if it’s got a chip, a screen, or a battery, we’ll sort it. And if we can’t, we’ll give you an honest answer and your best next step.</p>
                 <p>Our work is backed by a 3‑year workmanship guarantee, because we believe in doing it right the first time — and standing by it long after. And for pensioners, teachers, and charities, our labour is always free. It’s our way of giving back to the people who give so much. We’re not just here to fix tech — we’re here to make it work harder, last longer, and feel like new again. That’s who we are. That’s EDN Tech.</p>`,
            af: `<h2>Wie Ons Is</h2>
                 <p>By EDN Tech leef en asem ons tegnologie al meer as twee dekades — lank genoeg om te onthou toe “wolk” net reën beteken het, en ’n foon iets was wat jy nie in die bad kon laat val nie. Met meer as 20 jaar in die tegnologie‑wêreld het ons alles gesien, die meeste reggemaak, en die res verbeter. Van die dae van groot rekenaarkaste en inbel‑internet tot vandag se slanke slimfone, slimhorlosies en KI‑gedrewe toestelle — ons was daar, altyd besig om te leer, aan te pas en ons werk te vervolmaak.</p>
                 <p>Ons is vervaardiger‑goedgekeurde herstelwerkers vir alle groot selfoonhandelsmerke. Dit beteken jou waarborg bly geldig, jou versekeraar vertrou ons, en jou toestel kry die VIP‑behandeling wat dit verdien. Of dit hardeware of sagteware is, fone of skootrekenaars, tablette of iPads, selfs draagbare toestelle — as dit ’n skyfie, ’n skerm of ’n battery het, sorteer ons dit. En as ons dit nie kan nie, gee ons vir jou ’n eerlike antwoord en jou beste volgende stap.</p>
                 <p>Ons werk word gedek deur ’n 3‑jaar waarborg op vakmanskap, want ons glo daarin om dit reg te doen die eerste keer — en daarby te staan lank daarna. Vir pensioentrekkers, onderwysers en liefdadigheidsorganisasies is arbeid altyd gratis. Dis ons manier om terug te gee aan die mense wat soveel gee. Ons is nie net hier om tegnologie reg te maak nie — ons is hier om dit harder te laat werk, langer te laat hou, en weer soos nuut te laat voel. Dít is wie ons is. Dít is EDN Tech.</p>`
        },
        'what-we-do': {
            en: `<h2>What We Do</h2>
                <p>At EDN Tech, if it’s got a chip, a screen, or a battery — we’re your people. Phones, laptops, desktops, tablets, iPads, smartwatches… if it powers on (or should, but doesn’t), we’ll get it sorted. And if it can’t be saved, we’ll give you the straight truth and your best next step. We’re manufacturer‑approved repairers for all major mobile brands, so your warranty stays intact, your insurer stays happy, and your device gets the kind of care that meets — and often exceeds — factory standards. Here’s how we keep your tech (and your sanity) in top shape:</p>
                <ul>
                    <li><strong>Insurance Damage Reports & Repairs:</strong> Clear, professional, insurer‑friendly reports and repairs that make claims painless.</li>
                    <li><strong>All‑Brand Hardware Repairs:</strong> From shattered screens to fried motherboards, we’ve seen it all — and fixed most of it.</li>
                    <li><strong>Software Services & Setup:</strong> Windows, macOS, Linux, Android, iOS — installed, updated, optimised, and de‑bugged.</li>
                    <li><strong>Screen & Battery Replacements:</strong> Genuine parts, fast turnarounds, flawless finishes.</li>
                    <li><strong>Data Recovery & Migration:</strong> Rescue your files or move them safely to a new device — no tears, no drama.</li>
                    <li><strong>Smart Home Installations:</strong> Cameras, locks, lighting, automation — set up so it just works.</li>
                    <li><strong>Custom Builds & Upgrades:</strong> PCs, laptops, and tech tailored to your exact needs.</li>
                    <li><strong>Virus & Malware Removal:</strong> Clean, secure, and protected for the future.</li>
                </ul>
                <p>And because we believe in doing right by people: 3‑Year Workmanship Guarantee on all repairs. Free Labour for pensioners, teachers, and registered charities — always. In short: if it’s hardware or software, big or small, ancient or cutting‑edge, we’ll fix it, finesse it, or find you the best way forward.</p>`,
            af: `<h2>Wat Ons Doen</h2>
                <p>By EDN Tech, as dit ’n skyfie, ’n skerm of ’n battery het — is ons jou mense. Selfone, skootrekenaars, tafelrekenaars, tablette, iPads, slimhorlosies… as dit aanskakel (of moet, maar nie wil nie), sorteer ons dit. En as dit nie gered kan word nie, gee ons vir jou die reguit waarheid en jou beste volgende stap. Ons is vervaardiger‑goedgekeurde herstelwerkers vir alle groot selfoonhandelsmerke, so jou waarborg bly geldig, jou versekeraar bly tevrede, en jou toestel kry sorg wat fabriekstandaarde ontmoet — en dikwels oortref.</p>
                <ul>
                    <li><strong>Versekering‑skaderapporte en herstelwerk:</strong> Duidelike, professionele verslae en herstelwerk wat eise maklik maak.</li>
                    <li><strong>Alle‑handelsmerk hardeware‑herstelwerk:</strong> Van gebreekte skerms tot gebrande moederborde — ons het dit gesien en meestal reggemaak.</li>
                    <li><strong>Sagteware‑dienste en opstelling:</strong> Windows, macOS, Linux, Android, iOS — geïnstalleer, opgedateer, geoptimaliseer en foutvry gemaak.</li>
                    <li><strong>Skerm‑ en batteryvervangings:</strong> Egte onderdele, vinnige diens, foutlose afwerking.</li>
                    <li><strong>Dataherwinning en oordrag:</strong> Red jou lêers of skuif dit veilig na ’n nuwe toestel — sonder drama.</li>
                    <li><strong>Slimhuis‑installasies:</strong> Kamers, slotte, ligte, outomatisering — reg opgestel sodat dit net werk.</li>
                    <li><strong>Pasgemaakte bouwerk en opgraderings:</strong> Rekenaarstelsels wat presies by jou behoeftes pas.</li>
                    <li><strong>Virus‑ en malware‑verwydering:</strong> Skoon, veilig en beskerm vir die toekoms.</li>
                </ul>
                <p>En omdat ons glo in reg doen: 3‑jaar waarborg op vakmanskap vir alle herstelwerk. Gratis arbeid vir pensioentrekkers, onderwysers en geregistreerde liefdadigheidsorganisasies — altyd. Kortliks: as dit hardeware of sagteware is, groot of klein, oud of nuut — ons maak dit reg, verbeter dit, of wys jou die beste pad vorentoe.</p>`
        },
        'insurance': {
            en: `<h2>Insurance Repairs & Reports</h2>
                 <p>At EDN Tech, we specialise in insurance‑approved repairs for all major mobile, tablet, computer, and smart device brands. Whether it’s a cracked screen, liquid damage, a power failure, or a mystery fault, we’ll diagnose it, document it, and get it fixed — all in line with your insurer’s requirements. Our Insurance Damage Reports are:</p>
                 <ul>
                    <li><strong>Clear & Professional:</strong> Written in plain language your insurer understands.</li>
                    <li><strong>Fast:</strong> We know claims move quicker when the paperwork is right the first time.</li>
                    <li><strong>Comprehensive:</strong> Includes full diagnostics, repair recommendations, and costings.</li>
                 </ul>
                 <p>Once your claim is approved, we carry out the repair using genuine parts and manufacturer‑approved processes — so your warranty stays intact and your device comes back as good as new. Every repair is backed by our 3‑year workmanship guarantee, because we believe in doing it right the first time. And if you’re a pensioner, teacher, or charity organisation, your labour is on us — even for insurance jobs. From the first inspection to the final polish, we make the insurance repair process smooth, transparent, and stress‑free.</p>`,
            af: `<h2>Versekering‑Herstellings en Verslae</h2>
                 <p>By EDN Tech spesialiseer ons in versekering‑goedgekeurde herstelwerk vir alle groot selfoon-, tablet-, rekenaar- en slimtoestel‑handelsmerke. Of dit ’n gekraakte skerm, vloeistofskade, kragprobleem of onbekende fout is — ons diagnoseer dit, dokumenteer dit, en maak dit reg volgens jou versekeraar se vereistes. Ons versekering‑skaderapporte is:</p>
                 <ul>
                    <li><strong>Duidelik en professioneel:</strong> In eenvoudige taal wat jou versekeraar verstaan.</li>
                    <li><strong>Vinnig:</strong> Ons weet eise beweeg vinniger as die papierwerk reg is die eerste keer.</li>
                    <li><strong>Volledig:</strong> Sluit volle diagnose, herstelvoorstelle en kostes in.</li>
                 </ul>
                 <p>Sodra jou eis goedgekeur is, doen ons die herstel met egte onderdele en vervaardiger‑goedgekeurde prosesse — sodat jou waarborg bly geld en jou toestel terugkom soos nuut. Elke herstel het ons 3‑jaar waarborg op vakmanskap. En as jy ’n pensioentrekker, onderwyser of liefdadigheidsorganisasie is, is arbeid gratis — selfs vir versekering‑werk. Van eerste inspeksie tot laaste poets — ons maak die proses glad, deursigtig en sonder stres.</p>`
        },
        'buy': {
            en: `<h2>Buy Our Stuff</h2>
                 <p>Welcome to the EDN Tech Online Shop — where great tech gets a second life, brand‑new gadgets find their forever homes, and your old devices can turn into instant cash (or store credit for your next upgrade).</p>
                 <h3>Refurbished Devices</h3>
                 <p>Our refurbished phones, tablets, laptops, and smartwatches aren’t just “second‑hand” — they’re first‑class. Every device is:</p>
                 <ul>
                    <li>Fully tested and certified by our manufacturer‑approved repair team</li>
                    <li>Restored with genuine parts</li>
                    <li>Backed by our 3‑year workmanship guarantee</li>
                    <li>Ready to work, play, and impress from day one</li>
                 </ul>
                 <h3>New Smartwatches</h3>
                 <p>From fitness trackers to full‑blown wrist‑computers, we stock the latest smartwatches from top brands — all with our expert setup option so you can start using them straight out of the box.</p>
                 <h3>Custom Smartwatch Design</h3>
                 <p>Why settle for off‑the‑shelf when you can wear something that’s yours? We’ll help you design a smartwatch that matches your style, your needs, and your personality — from custom faces and straps to unique feature setups.</p>`,
            af: `<h2>Koop Ons Produkte</h2>
                 <p>Welkom by die EDN Tech Aanlynwinkel — waar goeie tegnologie ’n tweede kans kry, splinternuwe toestelle hul nuwe huise vind, en jou ou toestelle in kontant (of winkelkrediet vir jou volgende opgradering) verander.</p>
                 <h3>Herstel‑en‑hersien toestelle</h3>
                 <p>Ons herstelde selfone, tablette, skootrekenaars en slimhorlosies is nie net “tweedehands” nie — hulle is eersteklas. Elke toestel is:</p>
                 <ul>
                    <li>Ten volle getoets en gesertifiseer deur ons vervaardiger‑goedgekeurde span</li>
                    <li>Herstel met egte onderdele</li>
                    <li>Gedek deur ons 3‑jaar waarborg op vakmanskap</li>
                    <li>Gereed om van dag een af te werk, speel en beïndruk</li>
                 </ul>
                 <h3>Nuwe slimhorlosies</h3>
                 <p>Van fiksheidshorlosies tot volwaardige polsrekenaars — ons het die nuutste modelle van top­handelsmerke, met ’n opsie vir professionele opstelling sodat jy dit dadelik kan gebruik.</p>
                 <h3>Pasgemaakte slimhorlosies</h3>
                 <p>Hoekom tevrede wees met standaard as jy iets unieks kan dra? Ons help jou om ’n slimhorlosie te ontwerp wat by jou styl, behoeftes en persoonlikheid pas — van pasgemaakte wysers en bandjies tot unieke funksie‑opstellings.</p>`
        },
        'sell': {
            en: `<h2>Sell Your Stuff</h2>
                 <h3>We Buy Tech — Any Tech</h3>
                 <p>Got a drawer full of old devices? We’ll take them — broken, working, ancient, or brand‑new. Phones, laptops, tablets, smartwatches… you name it. We’ll assess it, make you a fair offer, and either refurbish it for resale or responsibly recycle it.</p>`,
            af: `<h2>Verkoop Jou Produkte</h2>
                 <h3>Ons koop tegnologie — enige tegnologie</h3>
                 <p>Het jy ’n laai vol ou toestelle? Ons neem dit — stukkend, werkend, oud of nuut. Selfone, skootrekenaars, tablette, slimhorlosies… noem dit. Ons sal dit waardeer, vir jou ’n billike aanbod maak, en dit óf herstel vir herverkoop óf verantwoordelik herwin.</p>`
        },
        'faq': {
            en: `<h2>FAQ</h2>
                <p><strong>Q: Do you really repair all brands and devices?</strong><br>A: Yes. We’re manufacturer‑approved repairers for all major mobile brands — Apple, Samsung, Huawei, Oppo, Xiaomi, and more. We also work on laptops, desktops, tablets, iPads, and even smartwatches. If it’s hardware or software, big or small, we’ll sort it — or at least give you the best next step.</p>
                <p><strong>Q: What’s an insurance damage report, and do I need one?</strong><br>A: If your device is damaged and you’re claiming through insurance, your insurer will usually require a professional damage report. We handle the full process — from inspection to insurer‑friendly documentation — so your claim moves quickly and smoothly.</p>
                <p><strong>Q: Are your repairs covered by a guarantee?</strong><br>A: Absolutely. Every repair comes with our 3‑year workmanship guarantee. If the same fault reappears due to our work, we’ll fix it free of charge.</p>
                <p><strong>Q: Do you use genuine parts?</strong><br>A: Yes — and we’re transparent about it. We use genuine manufacturer parts when required or preferred, but we also offer high‑quality OEM‑grade generic parts for those on a budget. These OEM‑quality parts meet the same performance standards, come with the exact same warranty, and help you avoid the inflated prices manufacturers often charge. We’ll always explain your options so you can choose what works best for you.</p>
                <p><strong>Q: How long will my repair take?</strong><br>A: It depends on the fault and parts availability, but many repairs — like screen or battery replacements — can be done the same day. And here’s the best part: if it’s a simple job (which it usually is for our experienced techs), we can come to you and do it right there at your home or office.</p>
                <p><strong>Q: Do you offer collection and delivery?</strong><br>A: Yes. We offer free collection and drop‑off in our service areas, so you don’t have to leave your home or office.</p>
                <p><strong>Q: What’s this about free labour?</strong><br>A: Pensioners, teachers, and registered charities get free labour on all repairs. You’ll only pay for parts if needed. It’s our way of giving back.</p>
                <p><strong>Q: Do you buy old or broken devices?</strong><br>A: We do. Bring us your old tech — working or not — and we’ll make you a fair offer. We refurbish, resell, or responsibly recycle it.</p>
                <p><strong>Q: Can you customise my device?</strong><br>A: Yes. From custom smartwatch designs to PC builds and software setups, we can tailor your tech to your exact needs and style.</p>`,
            af: `<h2>Vrae en Antwoorde</h2>
                <p><strong>V: Herstel julle regtig alle handelsmerke en toestelle?</strong><br>A: Ja. Ons is vervaardiger‑goedgekeurde herstelwerkers vir alle groot selfoonhandelsmerke — Apple, Samsung, Huawei, Oppo, Xiaomi en meer. Ons werk ook aan skootrekenaars, tafelrekenaars, tablette, iPads en selfs slimhorlosies. As dit hardeware of sagteware is, groot of klein, sorteer ons dit — of gee jou ten minste die beste volgende stap.</p>
                <p><strong>V: Wat is ’n versekering‑skaderapport, en het ek een nodig?</strong><br>A: As jou toestel beskadig is en jy eis deur versekering, sal jou versekeraar gewoonlik ’n professionele skaderapport benodig. Ons hanteer die hele proses — van inspeksie tot dokumentasie wat jou versekeraar aanvaar — sodat jou eis vinnig en glad verloop.</p>
                <p><strong>V: Word julle herstelwerk deur ’n waarborg gedek?</strong><br>A: Beslis. Elke herstel het ons 3‑jaar waarborg op vakmanskap. As dieselfde fout weer voorkom as gevolg van ons werk, herstel ons dit gratis.</p>
                <p><strong>V: Gebruik julle egte onderdele?</strong><br>A: Ja — en ons is oop daaroor. Ons gebruik oorspronklike vervaardiger‑onderdele wanneer dit vereis of verkies word, maar ons bied ook hoëgehalte OEM‑graad generiese onderdele vir kliënte met ’n kleiner begroting. Hierdie OEM‑onderdele voldoen aan dieselfde werkverrigtingstandaarde, het dieselfde waarborg, en help jou om die hoë pryse wat vervaardigers soms vra, te vermy. Ons verduidelik altyd jou opsies sodat jy kan kies wat vir jou die beste werk.</p>
                <p><strong>V: Hoe lank sal my herstel neem?</strong><br>A: Dit hang af van die probleem en onderdele‑beskikbaarheid, maar baie herstelwerk — soos skerm‑ of batteryvervangings — kan dieselfde dag klaar wees. En die beste deel: as dit ’n eenvoudige werk is (wat dit gewoonlik vir ons ervare tegnici is), kan ons na jou toe kom en dit sommer by jou huis of kantoor doen.</p>
                <p><strong>V: Bied julle afhaal en aflewering aan?</strong><br>A: Ja. Ons bied gratis afhaal en aflewering in ons diensgebiede aan, sodat jy nie jou huis of kantoor hoef te verlaat nie.</p>
                <p><strong>V: Wat is hierdie gratis arbeid waarvan julle praat?</strong><br>A: Pensioentrekkers, onderwysers en geregistreerde liefdadigheidsorganisasies kry gratis arbeid op alle herstelwerk. Jy betaal net vir onderdele indien nodig. Dis ons manier om terug te gee.</p>
                <p><strong>V: Koop julle ou of gebreekte toestelle?</strong><br>A: Ja. Bring vir ons jou ou tegnologie — werkend of nie — en ons maak vir jou ’n billike aanbod. Ons herstel dit vir herverkoop of herwin dit verantwoordelik.</p>
                <p><strong>V: Kan julle my toestel aanpas?</strong><br>A: Ja. Van pasgemaakte slimhorlosies tot rekenaarbou en sagteware‑opstelling — ons kan jou tegnologie presies aanpas by jou behoeftes en styl.</p>`
        },
        'contact': {
            en: `<h2>Contact Us</h2>
                 <p>Got a question, a broken device, or an insurance claim to kick‑start? We’re here — and we make it easy. Whether you want to book a repair, get a quote, arrange an insurance damage report, or just check if we can fix that thing you dropped in the pool, our team is ready to help.</p>
                 <p><strong>Phone:</strong> 083 422 9566<br>
                 <strong>Email:</strong> edn@tech-centre.com<br>
                 <strong>Office:</strong> N2 Industria, JB Warehouse, Unit 3, Mossel Bay</p>
                 <h3>We Can Come to You</h3>
                 <p>If it’s a simple job (and for our experienced techs, it usually is), we can repair your device right at your home or office. No packing, no travel, no downtime — just a quick fix where you are.</p>
                 <h3>Business Hours</h3>
                 <p><strong>Monday to Sunday:</strong> 10:00 AM – 8:00 PM<br>
                 After‑hours emergencies? We’ll gladly help. If it’s urgent, call us — we’ll do our best to get you sorted, day or night.</p>`,
            af: `<h2>Kontak Ons</h2>
                 <p>Het jy ’n vraag, ’n gebreekte toestel, of ’n versekeringseis wat jy wil begin? Ons is hier — en ons maak dit maklik. Of jy nou ’n herstel wil bespreek, ’n kwotasie wil kry, ’n versekering‑skaderapport wil reël, of net wil hoor of ons daardie ding wat jy in die swembad laat val het, kan regmaak — ons span is gereed om te help.</p>
                 <p><strong>Selfoon:</strong> 083 422 9566<br>
                 <strong>E‑pos:</strong> edn@tech-centre.com<br>
                 <strong>Kantoor:</strong> N2 Industria, JB Warehouse, Eenheid 3, Mosselbaai</p>
                 <h3>Ons kan na jou toe kom</h3>
                 <p>As dit ’n eenvoudige werk is (en vir ons ervare tegnici is dit gewoonlik so), kan ons jou toestel sommer by jou huis of kantoor herstel. Geen verpakking, geen ry, geen stilstand — net ’n vinnige regmaak waar jy is.</p>
                 <h3>Besigheidsure</h3>
                 <p><strong>Maandag tot Sondag:</strong> 10:00 – 20:00<br>
                 Noodgevalle na ure? Ons help graag. As dit dringend is, bel ons — ons sal ons bes doen om jou dag of nag reg te kry.</p>`
        }
    };
    
    let currentLang = 'en';

    // --- Functions ---

    // Preloader Animation
    function runPreloader() {
        if (sessionStorage.getItem('isReturningVisitor')) {
            preloader.style.display = 'none';
            appContainer.style.display = 'flex';
            return;
        }

        const output = document.querySelector('.preloader-output');
        const messages = [
            'C:\\> Initializing EDN Tech Core...',
            'C:\\> Loading quantum repair modules... [OK]',
            'C:\\> Calibrating cobalt protocols... [OK]',
            'C:\\> CTRL ALT ELITE',
            'C:\\> Welcome.'
        ];
        let msgIndex = 0, charIndex = 0;

        function type() {
            if (msgIndex >= messages.length) {
                setTimeout(() => {
                    preloader.style.transition = 'opacity 0.5s ease-out';
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        appContainer.style.display = 'flex';
                        sessionStorage.setItem('isReturningVisitor', 'true');
                    }, 500);
                }, 500);
                return;
            }
            if (charIndex < messages[msgIndex].length) {
                output.textContent += messages[msgIndex][charIndex++];
                setTimeout(type, 30);
            } else {
                output.textContent += '\n';
                charIndex = 0;
                msgIndex++;
                setTimeout(type, 300);
            }
        }
        type();
    }

    // Vanta.js Animated Background
    function initVanta() {
        VANTA.NET({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x0047AB, // Cobalt Blue
            backgroundColor: 0x101010,
            points: 12.00,
            maxDistance: 25.00,
            spacing: 18.00
        });
    }

    // Language Switching
    function switchLanguage(lang) {
        currentLang = lang;
        document.querySelectorAll('[data-lang-en]').forEach(el => {
            el.textContent = el.dataset[lang] || el.dataset['en'];
        });
        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        generateTiles(); // Regenerate tiles with new language
    }

    // Generate Tiles
    function generateTiles() {
        tileGrid.innerHTML = '';
        for (const key in tileData) {
            const tile = document.createElement('a');
            tile.className = 'tile';
            tile.dataset.key = key;
            const title = tileData[key][currentLang] || tileData[key]['en'];
            tile.innerHTML = `<h2>${title}</h2>`;
            tile.addEventListener('click', () => openModal(key));
            tileGrid.appendChild(tile);
        }
    }
    
    // Modal Logic
    function openModal(key) {
        const content = pageContent[key][currentLang] || pageContent[key]['en'];
        modalBody.innerHTML = content;
        
        const ctaButton = document.createElement('a');
        ctaButton.href = 'https://wa.me/27834229566';
        ctaButton.target = '_blank';
        ctaButton.className = 'cta-button';
        ctaButton.textContent = currentLang === 'af' ? 'Kontak Ons op WhatsApp' : 'Contact Us on WhatsApp';
        modalBody.appendChild(ctaButton);

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    // EDNese CLI Mode
    function activateEdnese() {
        document.body.classList.add('ednese-mode');
        terminalOutput.innerHTML = `EDN Tech CLI [Version 2.0.25]\n(c) EDN Tech Corporation. All rights reserved.\n\nType 'help' for a list of commands.\n\n`;
        terminalInput.focus();
    }

    function deactivateEdnese() {
        document.body.classList.remove('ednese-mode');
        switchLanguage('en'); // Default back to English
    }
    
    function handleCliCommand(command) {
        terminalOutput.innerHTML += `EDN_Tech:~$ ${command}\n`;
        const [cmd, arg] = command.split(' ');

        switch(cmd) {
            case 'help':
                terminalOutput.innerHTML += `Available Commands:\n  'dir'          - List directories.\n  'cd [dir]'     - View content of a directory.\n  'clear'        - Clear the terminal screen.\n  'exit'         - Exit EDNese mode.\n\nSecret Commands:\n  'the_roll'\n  'dino'\n  'galaxy'\n\n`;
                break;
            case 'dir':
                let dirList = 'Directories:\n';
                for (const key in tileData) {
                    dirList += `  ${key}\n`;
                }
                terminalOutput.innerHTML += `${dirList}\n`;
                break;
            case 'cd':
                if (arg && pageContent[arg]) {
                    const contentDiv = document.createElement('div');
                    contentDiv.innerHTML = pageContent[arg][currentLang];
                    terminalOutput.innerHTML += `<div class="cli-content">${contentDiv.innerText}\n\n</div>`;
                } else {
                    terminalOutput.innerHTML += `error: directory '${arg}' not found.\n\n`;
                }
                break;
            case 'clear':
                terminalOutput.innerHTML = '';
                break;
            case 'exit':
                deactivateEdnese();
                break;
            case 'the_roll':
                terminalOutput.innerHTML += `Executing protocol... Opening secure channel.\n\n`;
                window.open('https://youtu.be/dQw4w9WgXcQ?si=6_urYS1lJzElq_9S', '_blank');
                break;
            case 'dino':
                 terminalOutput.innerHTML += `WARNING: Chronal distortion detected. Launching simulation...\n\n`;
                 dinoModal.classList.add('active');
                break;
            case 'galaxy':
                terminalOutput.innerHTML += `A long time ago in a galaxy far, far away....\n\n`;
                crawlContainer.style.display = 'block';
                // Automatically hide after the animation finishes (60s)
                setTimeout(() => {
                    crawlContainer.style.display = 'none';
                }, 60000);
                break;
            default:
                terminalOutput.innerHTML += `command not found: ${command}. Type 'help'.\n\n`;
        }
        edneseInterface.scrollTop = edneseInterface.scrollHeight;
    }


    // --- Event Listeners ---
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.dataset.lang;
            if (lang === 'edn') {
                activateEdnese();
            } else {
                if (document.body.classList.contains('ednese-mode')) {
                    deactivateEdnese();
                }
                switchLanguage(lang);
            }
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalHomeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && terminalInput.value.trim() !== '') {
            handleCliCommand(terminalInput.value.trim().toLowerCase());
            terminalInput.value = '';
        }
    });
    
    dinoModal.querySelector('.modal-close-btn').addEventListener('click', () => dinoModal.classList.remove('active'));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('active')) closeModal();
            if (dinoModal.classList.contains('active')) dinoModal.classList.remove('active');
            if (crawlContainer.style.display === 'block') crawlContainer.style.display = 'none';
        }
    });


    // --- Initialization ---
    runPreloader();
    initVanta();
    switchLanguage('en'); // Set default language
});