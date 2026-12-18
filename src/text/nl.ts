import type { Text } from './en';

const s = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Register: "je". Santa is "de Kerstman", never Sinterklaas, who is somebody else. The nice list is "de lieve lijst". */
export const nl: Text = {
  // ---- used on several screens
  santa: 'De Kerstman',
  santaClaus: 'De Kerstman',
  northPole: 'Noordpool',
  merryChristmas: 'Vrolijk kerstfeest',
  friend: 'kanjer', // replaces {name}, so {name} only ever stands where somebody is addressed
  back: 'Terug',
  close: 'Sluiten',
  ad: 'Reclame',
  tryAgain: 'Probeer het nog eens.',
  duration: (d, h, m) => (d ? `${s(d, 'dag', 'dagen')} ${h} u` : h ? `${h} u ${m} min` : `${m} min`),

  // ---- the language screen and the first three screens
  language: { title: 'Kies je taal', note: 'Je kunt dit later veranderen bij Instellingen', go: 'Verder' },
  welcome: {
    skip: 'Overslaan', next: 'Volgende', start: 'Naar het postkantoor',
    step: (n, of) => `${n} van ${of}`,
    pages: [
      { title: 'Een telefoontje van de Kerstman', text: 'Hij noemt je kind bij naam en praat over wat jij kiest. Bellen of videobellen, nu of later. Alles wat hij zegt is van tevoren geschreven' },
      { title: 'Jouw foto op een kerstkaart', text: 'Zet een gezicht in een lijst, doe er stickers en een berichtje bij, en verstuur of bewaar de kaart' },
      { title: 'Volg de slee op kerstavond', text: '53 stops op de kaart. Tot die tijd zijn er brieven, een quiz en verhaaltjes voor het slapengaan' },
    ],
  },

  // ---- the five tabs
  tabs: { home: 'Post', make: 'Maken', santa: 'Kerstman', play: 'Spelen', saved: 'Bewaard' },

  home: {
    settings: 'Instellingen',
    december: 'december',
    days: (n) => (n === 1 ? 'dag' : 'dagen'),
    until: 'tot Kerstmis',
    and: (h, m) => `en ${h} u ${m} min`,
    countdown: (d, h) => `Nog ${s(d, 'dag', 'dagen')} en ${h} uur tot Kerstmis`,
    card: 'Maak een fotokaart',
    cardNote: 'Zet een gezicht in een lijst en doe er stickers en een berichtje bij',
    write: 'Brief aan de Kerstman',
    dear: 'Verlanglijstje', // handwritten on a narrow sheet. "Lieve Kerstman," would be cut off
    call: 'Laat de Kerstman bellen',
    sleigh: 'Volg de slee',
    atHome: 'De slee staat thuis',
    onTheWay: (stop) => `Volgende stop: ${stop}`, // also "Noordpool", so no "naar"
    takeOff: (time) => `Vertrek over ${time}`,
    landing: (time) => `Landing over ${time}`,
    wish: 'Wens van de dag',
    onCard: 'Zet op een kaart',
    share: 'Deel deze wens',
  },

  make: {
    title: 'Maken',
    kinds: {
      frame: { label: 'Lijsten', note: 'Je foto komt in de lijst' },
      face: { label: 'Gezichten', note: 'Zet je gezicht op een peperkoekmannetje, een sneeuwpop of een rendier' },
      border: { label: 'Randen', note: 'Versiering langs de rand van een hele foto' },
      card: { label: 'Kaarten', note: 'Schrijf een berichtje, een foto hoeft niet' },
      letter: { label: 'Brieven', note: 'Papier voor een brief aan de Kerstman, of voor zijn antwoord' },
    },
    design: (kind, n) => `${kind}, ontwerp ${n}`,
  },

  play: {
    title: 'Spelen',
    quiz: 'Kerstquiz', quizNote: 'Acht vragen, elke keer weer andere',
    ttt: 'Boter, kaas en eieren', tttNote: 'Speel tegen de Kerstman. Op moeilijk verliest hij nooit',
    stories: 'Bedtijdverhaaltjes', storiesNote: 'Vier korte. De Kerstman kan ze voorlezen',
    wishes: 'Wensen', wishesNote: 'Om te versturen of op een kaart te zetten',
    wallpapers: 'Achtergronden', wallpapersNote: 'Vierentwintig om uit te kiezen',
  },

  santaTab: {
    hasPhone: 'De Kerstman heeft een telefoon', hasPhoneNote: 'Hij noemt je kind bij naam en praat over wat jij kiest',
    willRing: 'De Kerstman gaat bellen', willRingNote: (time) => `Om ${time}. Laat de app open, dan belt hij precies op tijd.`,
    cancel: 'Gesprek afzeggen', voice: 'Bellen', video: 'Videobellen',
    chat: 'Chat met de Kerstman', chatNote: 'Vraag naar de rendieren, de elfen of de schoorsteen',
    sleigh: 'Volg de slee', sleighNote: 'Drieënvijftig stops op kerstavond',
    list: 'De lieve lijst', listNote: 'Vink aan wat je vandaag hebt gedaan en zoek jezelf op',
  },

  saved: {
    title: 'Bewaard', empty: 'Hier is nog niets', emptyNote: 'Kaarten, foto’s en brieven die je bewaart, wachten hier op je',
    item: (n, of, date) => `${n} van ${of}, bewaard op ${date}`,
  },

  // ---- planning a call
  call: {
    title: 'De Kerstman belt',
    who: 'Voor wie is het telefoontje?', name: 'Naam van je kind', firstName: 'Voornaam', whoNote: 'De Kerstman zegt de naam hardop. De naam blijft op dit apparaat',
    about: 'Waar moet hij over praten?',
    how: 'Bellen of videobellen?', voice: 'Bellen', video: 'Videobellen', videoNote: 'De Kerstman is een tekenfilmfiguur en je kind ziet zichzelf in de hoek. Er wordt niets opgenomen',
    when: 'Wanneer?', now: 'Nu', in30s: 'Over 30 seconden', in5m: 'Over 5 minuten', in30m: 'Over een half uur', in2h: 'Over 2 uur',
    laterNote: 'Precies op tijd zolang de app open is. Is de app dicht, dan krijg je een melding, en die kan een paar minuten later komen',
    noVoice: 'Dit apparaat heeft geen stem voor deze taal, dus de woorden van de Kerstman verschijnen als tekst',
    ring: 'Laat nu bellen', plan: 'Plan het gesprek',
    keepOpen: 'Laat de app open', keepOpenNote: 'Meldingen staan uit, dus de Kerstman kan alleen bellen als de app op het scherm staat.',
    channel: 'De Kerstman belt',
    calling: 'De Kerstman belt', tap: 'Tik om op te nemen',
  },
  // ---- the call itself
  phone: {
    from: 'Oproep van', videoFrom: 'Video-oproep van', // santaClaus stands on the next line
    decline: 'Weigeren', answer: 'Opnemen', hangUp: 'Ophangen', ended: 'Gesprek afgelopen', bye: 'Vrolijk kerstfeest!',
    yourTurn: 'Jij bent aan de beurt. Tik als je hebt geantwoord',
  },
  /** Read aloud by a computer voice. A question mark makes the app wait for an answer. */
  topics: {
    hello: { label: 'Gewoon even hallo zeggen', lines: [
      'Ho ho ho! Hallo {name}, je spreekt met de Kerstman. Ik bel vanaf de Noordpool.',
      'Er ligt hier een heleboel sneeuw. De rendieren hebben ijspegels aan hun neus. Hoe gaat het vandaag met jou?',
      'Fijn dat je het vertelt. Zeg eens, waar heb jij met Kerst het meeste zin in?',
      'O, daar zou ik ook zin in hebben. Ik heb het meteen in mijn grote boek geschreven.',
      'Nu moet ik weer naar de werkplaats. Wees lief voor elkaar. Vrolijk kerstfeest, {name}!',
    ] },
    kind: { label: 'Wat ben je lief geweest', lines: [
      'Ho ho ho! Ben jij dat, {name}? Je spreekt met de Kerstman. Ik heb mijn leesbril op.',
      'Vanochtend viel er een brief op mijn bureau. Daarin staat dat je de laatste tijd heel lief bent geweest. Wat heb je gedaan?',
      'Kijk eens aan. Over zulke dingen lees ik nou het allerliefst.',
      'Weet je, er is maar één ding waar de slee harder van gaat, en dat is lief zijn voor een ander. De rendieren voelen dat.',
      'Dank je wel, {name}. Ga zo door, en een heel vrolijk kerstfeest!',
    ] },
    tidy: { label: 'Ruim je kamer eens op', lines: [
      'Ho ho ho! Hallo {name}, je spreekt met de Kerstman. Ik heb een klein probleem en ik heb jouw hulp nodig.',
      'Als ik ’s nachts kom, is het donker, en ik heb heel grote laarzen. Ligt er bij jou speelgoed op de vloer?',
      'Hmm. Vorig jaar ging ik op een blokje staan. Ik riep zo hard au dat Rudolf ervan omviel.',
      'Wil je voor het slapengaan opruimen, zodat ik veilig kan lopen?',
      'Dank je wel, {name}. Mijn voeten bedanken je ook. Vrolijk kerstfeest!',
    ] },
    bedtime: { label: 'Bedtijd', lines: [
      'Hallo {name}, je spreekt met de Kerstman. Ik fluister, want de elfen slapen al.',
      'Het is al laat. Heb je je tanden gepoetst?',
      'Goed zo. Kruip nu lekker in je bed, en trek de deken op tot aan je kin.',
      'Ik kan pas landen met de slee als iedereen in huis diep slaapt.',
      'Welterusten, {name}. Droom maar fijn. Vrolijk kerstfeest.',
    ] },
    brave: { label: 'Jij kunt dapper zijn', lines: [
      'Ho ho ho! Hallo {name}, je spreekt met de Kerstman. Ik hoorde dat je binnenkort iets spannends gaat doen.',
      'Zal ik je een geheim vertellen? Ik ben elk jaar op kerstavond zelf ook een beetje zenuwachtig.',
      'Weet je wat ik dan doe? Ik adem één keer langzaam in, en één keer langzaam uit. Doe maar mee.',
      'Zo. Dapper zijn betekent alleen maar dat je het doet terwijl het in je buik nog kriebelt.',
      'Jij kunt het, {name}. Iedereen op de Noordpool duimt voor je!',
    ] },
  },

  chat: {
    hello: 'Ho ho ho, {name}! Ik heb een kop thee en vijf minuten de tijd. Wat wil je weten?',
    writing: 'De Kerstman schrijft', write: 'Schrijf hem iets', question: 'Jouw vraag', send: 'Versturen',
    fallback: 'Mijn bril is beslagen, dus dat kon ik niet goed lezen. Vraag maar eens iets over de rendieren, de elfen of de schoorsteen.',
    /** See the note in en.ts. Left out on purpose: "elf " (a number), "alleen" on its own (only), "weer" (again), "sla " (salad). */
    answers: [
      { words: ['verdriet', 'droevig', 'sip ', 'bang ', 'bange', 'angst', 'schrik', 'geschrokken', 'eenzaam', 'ben alleen', 'me alleen', 'altijd alleen', 'helemaal alleen', 'heel alleen', 'zo alleen', 'alleen thuis', 'alleen gelaten', 'pijn', 'doet zeer', 'deed zeer', 'buikpijn', 'hoofdpijn', 'huil', 'gehuild', 'mis ', 'gemist', 'heimwee', 'slaat', 'slaan ', 'sloeg', 'geslagen', 'schopt', 'geschopt', 'duwt', 'geduwd', 'pest ', 'pesten', 'pestte', 'gepest', 'uitgelachen', 'lachen me uit', 'uitgescholden', 'schelden', 'schreeuw', 'ongelukkig', 'gemeen tegen', 'doen gemeen', 'doet gemeen', 'niemand vindt me', 'niemand vindt mij', 'niemand wil', 'geen vrienden', 'geen vriendjes', 'geen vriendinnen', 'doodgegaan', 'dood ', 'overleden', 'gestorven', 'ruzie', 'voel me niet goed', 'voel me rot', 'voel me slecht', 'gaat niet goed', 'gaat slecht', 'zorgen ', 'heel eng', 'zo eng', 'eng vind', 'het eng', 'griezel', 'oorlog', 'help me', 'help mij'], reply: 'Wat naar dat je je zo voelt, {name}. Vertel het vandaag nog aan een volwassene die je vertrouwt. Die wil het graag weten, en kan je een echte dikke knuffel geven.' },
      { words: ['ben je echt', 'ben jij echt', 'bent u echt', 'je bent echt', 'jij bent echt', 'kerstman echt', 'de echte', 'besta', 'geloof in', 'geloof niet', 'geloven', 'nep ', 'verkleed'], reply: 'Je praat nu met mij, {name}, en lief zijn voor een ander is altijd echt. Dat vind ik het allerbelangrijkste.' },
      { words: ['rudolf', 'rudolph', 'rode neus'], reply: 'Rudolf vliegt voorop, zoals altijd. Zijn neus schijnt het felst in de mist, of als iemand wortels voor hem klaarlegt.' },
      { ask: 'Wat eten de rendieren?', words: ['rendier', 'dasher', 'dancer', 'prancer', 'vixen', 'comet', 'cupid', 'donner', 'blitzen'], reply: 'Mos, hooi en heel veel wortels. Rudolf pikt de knapperigste eruit en laat de rest voor Vixen liggen.' },
      { ask: 'Hoe pas jij door de schoorsteen?', words: ['schoorsteen', 'open haard', 'haard', 'naar binnen', 'kom je binnen', 'kom jij binnen', 'kom je in', 'sleutel'], reply: 'Ik adem in, denk aan iets heel duns en wiebel een beetje. Is er geen schoorsteen, dan heb ik een toversleutel. Die past op één deur, één keer per jaar.' },
      { ask: 'Sta ik op de lieve lijst?', words: ['lieve lijst', 'lijst ', 'stout', 'ondeugend', 'braaf', 'brave ', 'ben ik lief', 'was ik lief', 'ik ben lief', 'ik was lief', 'lief geweest'], reply: 'De lijst blijft open tot kerstavond, {name}. Iets liefs doen telt altijd mee, ook vandaag nog. Kijk zelf maar op de lieve lijst.' },
      { ask: 'Wat doen de elfen het hele jaar?', words: ['elfen', 'elfje', 'kerstelf', 'kabouter', 'werkplaats', 'helper', 'hulpje'], reply: 'Van januari tot en met november bouwen ze. In december pakken ze in. Op 26 december slapen ze elf uur lang, en dan mag niemand neuriën.' },
      { ask: 'Welke koekjes vind je het lekkerst?', words: ['koek', 'speculaas', 'pepernoot', 'pepernoten', 'kruidnoot', 'kruidnoten', 'melk ', 'eet je', 'eet jij', 'eten ', 'lust je', 'lust jij', 'honger', 'snoep', 'chocola', 'lekkerst', 'lekkere', 'vind je lekker', 'vind jij lekker', 'drink', 'taart'], reply: 'Elk koekje dat jij hebt gebakken. Vraag je het voor iemand anders, dan speculaas. En een wortel voor het team, graag.' },
      { ask: 'Hoe oud ben je?', words: ['hoe oud', 'jaar oud', 'leeftijd', 'verjaardag', 'jarig', 'geboren'], reply: 'Na een paar honderd ben ik gestopt met tellen. De Kerstvrouw bakt één taart en zet er zoveel kaarsjes op als er passen.' },
      { ask: 'Wie is de Kerstvrouw?', words: ['kerstvrouw', 'vrouw ', 'mevrouw', 'mrs ', 'getrouwd'], reply: 'Zij plant de route, kijkt naar het weer en repareert de slee. Ik houd vooral de teugels vast en zeg ho ho ho.' },
      { words: ['cadeau', 'kado', 'cado', 'speelgoed', 'wens', 'verlanglijst', 'breng', 'krijg', 'wil een', 'wil graag', 'wil heel graag', 'wil hebben', 'zou graag', 'lego', 'pop '], reply: 'Schrijf het in een brief, dan raakt het niet kwijt onder mijn bureau. Papier vind je bij Maken. Eén grote wens en één wens voor iemand anders, dat werkt heel goed.' },
      { words: ['wanneer', 'kom je', 'kom jij', 'komt u', 'middernacht', 'kerstavond', 'hoe laat', 'hoelang', 'hoe lang nog', 'hoeveel dagen', 'hoeveel nachtjes', 'nachtjes'], reply: 'Na middernacht, als iedereen slaapt. Op kerstavond kun je de slee volgen op de kaart.' },
      { ask: 'Hoe is het op de Noordpool?', words: ['noordpool', 'waar woon', 'koud ', 'het weer ', 'weer is het', 'sneeuw'], reply: 'Wit, stil, en het ruikt er naar kaneel. In december komt de zon helemaal niet op, dus hangen we overal lantaarns op.' },
      { words: ['dank', 'bedankt', 'merci'], reply: 'Graag gedaan, {name}. Een bedankje komt altijd aan op de Noordpool.' },
      { words: ['hou van je', 'hou van jou', 'houd van je', 'houd van jou', 'hou zo van', 'hou heel veel van', 'vind je lief', 'vind jou lief', 'je bent lief', 'jij bent lief'], reply: 'Daar krijg ik het helemaal warm van, tot diep in mijn baard. Dank je wel, {name}.' },
      { words: ['doei', 'doeg', 'daag', 'dag dag', 'tot ziens', 'bye ', 'welterusten', 'slaap lekker', 'goedenacht', 'tot morgen', 'tot straks', 'tot gauw', 'tot snel'], reply: 'Dag, {name}. Kleed je lekker warm aan, en wees lief voor elkaar.' },
      { words: ['hallo', 'hoi ', 'hoihoi', 'hai ', 'hey ', 'hi ', 'hé ', 'hee ', 'dag ', 'goedemorgen', 'goeiemorgen', 'goedemiddag', 'goedenavond', 'goedeavond', 'yo ', 'hoe gaat het', 'hoe is het met'], reply: 'Ho ho ho! Hallo, {name}. Kom lekker bij het vuur zitten. Wat wil je weten?' },
    ],
  },

  niceList: {
    title: 'De lieve lijst', who: 'Welke naam zoeken we op?', name: 'Jouw naam', firstName: 'Voornaam',
    what: 'Wat heb je vandaag gedaan?', look: 'Zoek me op',
    nice: 'Op de lieve lijst', nearly: 'Bijna op de lieve lijst',
    result: (n) => `${s(n, 'goede daad', 'goede daden')} vandaag. De Kerstman heeft je naam onderstreept.`,
    oneMore: 'Nog één goede daad en je staat erop.',
    deeds: [
      'Ik heb iets gedeeld dat ik liever zelf hield',
      'Ik heb geholpen zonder dat iemand het vroeg',
      'Ik heb sorry gezegd en ik meende het',
      'Ik was lief voor iemand die niet mee mocht doen',
      'Ik heb vandaag dank je wel gezegd',
      'Ik heb mijn tanden gepoetst',
    ],
    ideas: [
      'Maak een tekening voor iemand.',
      'Vraag thuis of je ergens mee kunt helpen.',
      'Laat vandaag iemand anders voorgaan.',
      'Geef iemand een compliment, en meen het ook.',
    ],
  },

  // ---- the sleigh on the map
  tracker: {
    title: 'Volg de slee', practice: 'Oefenvlucht',
    mapHome: 'Wereldkaart. De Kerstman is op de Noordpool', mapTo: (stop) => `Wereldkaart. De Kerstman vliegt naar ${stop}`, home: 'huis', // "naar huis"
    atPole: 'De Kerstman is op de Noordpool', next: (stop) => `Volgende stop: ${stop}`, heading: 'Op weg naar huis',
    left: (stop) => `Net vertrokken uit ${stop}`, tookOff: 'Net opgestegen',
    visited: 'Al bezocht', of: (n, all) => `${n} van ${all}`,
    near: (stop) => `Bij jou (${stop})`,
    prev: 'Vorige stop', pause: 'Pauze', play: 'Afspelen', forward: 'Volgende stop', now: 'Terug naar nu', watch: 'Bekijk een oefenvlucht',
  },
  stops: [
    'Kiritimati', 'Auckland', 'Suva', 'Sydney', 'Melbourne', 'Brisbane', 'Tokio', 'Seoul', 'Manilla', 'Perth', 'Singapore',
    'Jakarta', 'Bangkok', 'Dhaka', 'Calcutta', 'Delhi', 'Lahore', 'Karachi', 'Dubai', 'Riyad', 'Nairobi', 'Istanbul',
    'Rovaniemi', 'Athene', 'Caïro', 'Kaapstad', 'Lagos', 'Rome', 'Berlijn', 'Parijs', 'Madrid', 'Londen', 'Dublin',
    'Reykjavik', 'Accra', 'Praia', 'Nuuk', 'Rio de Janeiro', 'Buenos Aires', 'Caracas', 'Halifax', 'New York', 'Toronto',
    'Miami', 'Lima', 'Guatemala-Stad', 'Mexico-Stad', 'Chicago', 'Denver', 'Vancouver', 'Los Angeles', 'Anchorage', 'Honolulu',
  ],

  ttt: {
    easy: 'Makkelijk', medium: 'Gemiddeld', hard: 'Moeilijk', you: 'Jij',
    again: 'Nog een keer', restart: 'Opnieuw',
    won: 'Je hebt de Kerstman verslagen', lost: 'Deze is voor de Kerstman', draw: 'Deze keer wint niemand', yourTurn: 'Jouw beurt', thinking: 'De Kerstman denkt na',
    square: (row, col) => (row === 1 && col === 1 ? 'precies in het midden' : `${['boven', 'midden', 'onder'][row]} ${['links', 'midden', 'rechts'][col]}`),
    empty: 'leeg',
  },

  quiz: {
    question: (n, of) => `Vraag ${n} van ${of}`, next: 'Volgende vraag', score: 'Bekijk je score', again: 'Nog een keer',
    result: (n, of) => `${n} van de ${of}`,
    all: 'Allemaal goed. De Kerstman wil jou wel in zijn team', most: 'De elfen zijn onder de indruk', few: 'Nu weet je acht nieuwe dingen over Kerst',
    right: 'Dat klopt', answer: (a) => `Het antwoord: ${a}`,
    isRight: (a) => `${a}, goed antwoord`, isWrong: (a) => `${a}, deze niet`,
    list: [
      { q: 'Welk rendier heeft een rode neus?', a: ['Rudolf', 'Comet', 'Blitzen'], why: 'In 1939 stond hij voor het eerst in een kinderboek, van Robert L. May.' },
      { q: 'Hoeveel rendieren trekken de slee, als je Rudolf meetelt?', a: ['Negen', 'Zeven', 'Twaalf'], why: 'Acht uit het oude gedicht, plus Rudolf.' },
      { q: 'Welk land geeft Londen de kerstboom op Trafalgar Square?', a: ['Noorwegen', 'Canada', 'Duitsland'], why: 'Oslo stuurt er sinds 1947 elk jaar een.' },
      { q: 'Hoeveel punten heeft een sneeuwvlok meestal?', a: ['Zes', 'Vijf', 'Acht'], why: 'Water bevriest tot een kristal met zes kanten.' },
      { q: 'In Engeland trekken ze met Kerst knalbonbons open. Wat zit erin?', a: ['Een papieren kroon en een mop', 'Een kaars', 'Een wortel'], why: 'Een snoepmaker uit Londen bedacht ze tussen 1840 en 1850.' },
      { q: 'Wat zit er in de perenboom in het Engelse liedje ‘The Twelve Days of Christmas’?', a: ['Een patrijs', 'Een tortelduif', 'Een zwaan'], why: 'De patrijs komt al op de eerste dag.' },
      { q: 'Wie steelt Kerstmis in het boek van Dr. Seuss?', a: ['De Grinch', 'Scrooge', 'Jack Frost'], why: 'Aan het eind geeft hij alles terug.' },
      { q: 'Waar eten veel mensen gefrituurde kip met Kerst?', a: ['In Japan', 'In Noorwegen', 'In Peru'], why: 'Het is daar al sinds de jaren zeventig een geliefd kerstmaal.' },
      { q: 'Wat heeft Frosty de sneeuwpop in het liedje als neus?', a: ['Een knoop', 'Een wortel', 'Een kers'], why: 'In het liedje heeft hij een pijp van een maiskolf en een knoop als neus.' },
      { q: 'Welk seizoen is het met Kerst in Australië?', a: ['Zomer', 'Winter', 'Lente'], why: 'Onder de evenaar zijn de seizoenen precies andersom.' },
      { q: 'Onder welke plant geven mensen elkaar een kus?', a: ['Maretak', 'Hulst', 'Klimop'], why: 'De maretak, ook wel mistletoe, groeit hoog in de takken van andere bomen.' },
      { q: 'Welke kerstplant komt uit Mexico?', a: ['De kerstster', 'De tulp', 'De roos'], why: 'En de rode delen zijn geen bloemen, maar bladeren.' },
      { q: 'Welke kleur hebben de ogen van een rendier in de winter?', a: ['Blauw', 'Goud', 'Groen'], why: 'Ze veranderen van goud in blauw, om beter te zien in het donker.' },
      { q: 'Welke stad in Finland noemt zich het officiële thuis van de Kerstman?', a: ['Rovaniemi', 'Helsinki', 'Turku'], why: 'De stad ligt bijna precies op de poolcirkel.' },
      { q: 'Wat zetten kinderen in Nederland klaar voor Sinterklaas?', a: ['Een schoen', 'Een hoed', 'Een lepel'], why: 'Vaak met een wortel erin voor zijn paard.' },
      { q: 'Hoe heet 26 december in Groot-Brittannië?', a: ['Boxing Day', 'Bonfire Day', 'Pancake Day'], why: 'De naam komt waarschijnlijk van de dozen, in het Engels ‘boxes’, die arbeiders vroeger kregen.' },
      { q: 'In welk ballet danst de Suikerfee?', a: ['De Notenkraker', 'Het Zwanenmeer', 'Assepoester'], why: 'Het ballet van Tsjaikovski ging in 1892 in première.' },
      { q: 'Wat valt er bij een rendier elk jaar af en groeit daarna weer aan?', a: ['Het gewei', 'De staart', 'De hoeven'], why: 'Vrouwtjes houden hun gewei meestal de hele winter.' },
      { q: 'Welk liedje begint in het Engels met ‘Dashing through the snow’?', a: ['Jingle Bells', 'Stille nacht', 'Deck the Halls'], why: 'Het verscheen in 1857 als ‘One Horse Open Sleigh’.' },
      { q: 'Wie is de baas van Bob Cratchit in ‘A Christmas Carol’?', a: ['Ebenezer Scrooge', 'Jacob Marley', 'Tiny Tim'], why: 'Na een nacht met de geesten wordt hij een veel betere baas.' },
    ],
  },

  stories: {
    read: 'Laat de Kerstman lezen', stop: 'Stop met lezen',
    list: [
      { title: 'De kleinste lantaarn', note: 'Een storm en één piepklein geel stipje', text: [
        'Aan de rand van de Noordpool, voorbij de werkplaats en voorbij de rendierstal, stond een paal met een lantaarn eraan. Het was de kleinste lantaarn van het dorp.',
        'Alle andere lantaarns hadden belangrijk werk. Eén gaf licht aan de slee. Eén gaf licht aan de keuken. Eén gaf licht aan de lange tafel waar de elfen cadeautjes inpakten. De kleinste lantaarn gaf alleen maar licht aan de sneeuw.',
        'Op kerstavond kwam er een storm van de bergen. De wind blies zo hard dat de grote lantaarns één voor één uitgingen. De lantaarn van de slee. De lantaarn van de keuken. De lantaarn van de lange tafel. Poef, poef, poef.',
        'Hoog in de lucht keek de Kerstman naar beneden, en hij zag alleen maar wit. Geen dorp. Geen stal. Geen weg naar huis.',
        'Toen snoof Rudolf. Heel diep beneden, achter de paal, waar de wind net niet bij kon, was één piepklein geel stipje.',
        '‘Daar,’ zei de Kerstman. ‘Daar is thuis.’',
        'Heel zachtjes landden ze, vlak naast de paal. De Kerstman deed zijn handschoen uit en warmde het kleine glaasje met zijn hand.',
        'En sindsdien loopt er elk jaar, voordat de slee vertrekt, iemand langs de stal naar buiten om de kleinste lantaarn als eerste aan te steken.',
      ] },
      { title: 'Eén rode want', note: 'Tot dinsdag had Nadia er twee', text: [
        'Tot dinsdag had Nadia twee rode wanten. Op woensdag had ze er nog maar één.',
        'Ze keek onder het bankje bij de bushalte. Ze keek in de capuchon van haar jas. Ze keek zelfs in de koelkast, want je weet maar nooit.',
        'Op donderdag sneeuwde het. Dus deed ze die ene want aan en hield ze haar andere hand in haar zak.',
        'Die middag zag ze een jongen bij de bushalte. Hij had helemaal geen wanten, en hij blies op zijn vingers.',
        'Nadia dacht er een hele minuut over na. Toen gaf ze hem de rode want. ‘Om de beurt,’ zei ze. ‘Eerst je linkerhand, dan je rechterhand. Het werkt echt.’',
        'Op vrijdag lag er een pakje op de stoep. Er stond geen naam op, er zat alleen een postzegel op met een piepkleine slee.',
        'Er zaten drie rode wanten in, en een briefje in heel krullerig handschrift. Er stond: ‘Eén voor de want die je kwijt bent. Eén voor de want die je weggaf. En één extra, want ik weet hoe dat gaat.’',
      ] },
      { title: 'De elf die niet kon inpakken', note: 'Bobbelige hoeken en een goed idee', text: [
        'Pim was een zorgvuldige elf, een vrolijke elf, en de slechtste inpakker van de hele werkplaats.',
        'Zijn hoeken waren bobbelig. Zijn strikken gingen los. Hij pakte een keer een theepot in, en die zag er nog steeds precies uit als een theepot, alleen een beetje boos.',
        '‘Geeft niks,’ zeiden de andere elfen vriendelijk, en ze lieten Pim de snippers opvegen.',
        'Pim veegde rode snippers op, en gouden snippers, en snippers met kleine boompjes erop. Hij vond het zonde om ze weg te gooien. Dus plakte hij er elke avond een paar aan elkaar.',
        'Op de laatste avond voor Kerstmis was het papier op. Er lag nog één cadeau op de lange tafel, en dat was het allergrootste.',
        'Iedereen keek naar de lege rol. Pim liep stilletjes naar zijn kast en kwam terug met een vel zo breed als een zeil, gemaakt van duizend piepkleine stukjes.',
        'Er waren zes elfen nodig om het te vouwen. De hoeken waren bobbelig. De strik ging twee keer los. Het was het mooiste cadeau dat iemand ooit had gezien.',
        'Nu is er een tweede baan in de werkplaats. Die heet Pim, en het is de beste van allemaal.',
      ] },
      { title: 'De brief zonder adres', note: 'Hoe vindt de post de weg?', text: [
        'Het postkantoor op de Noordpool gaat om zes uur open. Om één minuut over zes viel er een brief door de gleuf, en op de voorkant stond helemaal niets.',
        'Geen naam. Geen straat. Alleen een vlekje dat misschien jam was.',
        'De postmeester, een heel oude papegaaiduiker, draaide hem drie keer om. ‘Een brief aan niemand kunnen we niet bezorgen,’ zei ze, en ze maakte hem open.',
        'Er stond: ‘Hallo, wie je ook bent. Met mij gaat het goed. Ik wilde alleen even weten of er iemand is.’',
        'De papegaaiduiker ging zitten. Toen pakte ze haar mooiste pen en schreef: ‘Hallo jij. Ja, er is iemand.’',
        'Ze wist niet waar ze haar antwoord naartoe moest sturen. Dus schreef ze het honderd keer over en stopte er één in elke postzak, overal naartoe.',
        'En daarom zit er onder aan een kerstkaart, onder alle namen, als je goed kijkt, soms een klein vlekje dat op jam lijkt.',
      ] },
    ],
  },

  wishes: {
    copy: 'Kopiëren', copied: 'Gekopieerd', share: 'Delen',
    groups: [
      { label: 'Familie', lines: [
        'Thuis is waar we samen de koekjes laten aanbranden.',
        'Zelfde tafel, zelfde grappen, leukste dag van het jaar.',
        'Ik wilde maar één ding: iedereen in dezelfde kamer.',
        'Een dag vol lawaai, warmte en restjes gewenst.',
        'Van onze rommel naar die van jullie: vrolijk kerstfeest.',
        'Dank je wel voor elk jaar dat je betoverde.',
      ] },
      { label: 'Vrienden', lines: [
        'Jij bent het leukste van elk jaar.',
        'Dat je lampjes dit jaar in één keer uit de knoop gaan.',
        'Ik wens je dutjes, hapjes en nergens een wekker.',
        'Weer een jaar met jou. Een beter cadeau bestaat niet.',
        'Vrolijk kerstfeest van je favoriete lastpak.',
        'Bewaar een stoel voor me, en het laatste stuk kerststol.',
      ] },
      { label: 'Ver weg', lines: [
        'De weg is lang, maar de knuffel is al onderweg.',
        'Boven jouw huis staan dezelfde sterren. Zwaai even.',
        'Jouw kerstsok hangt hier gewoon.',
        'Volgend jaar weer samen op de bank.',
        'We missen je vandaag, en we bewaren een bord voor je.',
      ] },
      { label: 'Nieuwjaar', lines: [
        'Op kleine fijne dagen, en dan een heleboel.',
        'Nieuwe kalender, dezelfde lieve mensen.',
        'Dat het nieuwe jaar maar zacht voor je mag zijn.',
        'Uitslapen, goed nieuws, warme voeten. Gelukkig nieuwjaar.',
      ] },
    ],
  },

  wallpapers: {
    one: (n) => `Achtergrond ${n}`, preview: 'Voorbeeld', working: 'Even geduld', set: 'Achtergrond instellen',
    failed: 'Dat lukte niet',
  },

  // ---- making a card
  editor: {
    failed: 'Dit ontwerp ging niet open.', goBack: 'Terug', opening: 'Het ontwerp gaat open',
    start: 'Liefs van ons allemaal',
    leave: 'Stoppen zonder te bewaren?', leaveNote: 'Je wijzigingen gaan verloren.', keepEditing: 'Verder maken', leaveYes: 'Stoppen',
    cameraOff: 'De camera staat uit', cameraOffNote: 'Geef deze app toegang tot de camera in de instellingen van je apparaat, of kies een foto.',
    badPhoto: 'Die foto ging niet open', badPhotoNote: 'Probeer eens een andere.',
    needPhoto: 'Voeg eerst een foto toe', needPhotoNote: 'Dit ontwerp heeft er een plek voor.', notNow: 'Niet nu', choose: 'Kies een foto',
    notSaved: 'De kaart is niet bewaard', notSavedNote: 'Misschien is je apparaat vol. Er is niets van de kaart verloren gegaan, dus je kunt het nog eens proberen.',
    save: 'Bewaren', saving: 'Wordt bewaard',
    letter: 'Brief', photoCard: 'Fotokaart', card: 'Kaart',
    tools: { photo: 'Foto', letter: 'Brief', message: 'Bericht', filter: 'Filter', stickers: 'Stickers', text: 'Tekst', design: 'Ontwerp' },
    canvas: 'Jouw kaart', canvasSelected: 'Jouw kaart. Er is een versiering gekozen',
    move: { left: 'Naar links', right: 'Naar rechts', up: 'Omhoog', down: 'Omlaag' },
    edit: 'Tekst wijzigen', smaller: 'Kleiner', larger: 'Groter', turnLeft: 'Linksom draaien', turnRight: 'Rechtsom draaien', mirror: 'Spiegelen',
    front: 'Naar voren halen', remove: 'Verwijderen', done: 'Hiermee klaar', otherPhoto: 'Kies een andere foto', takePhoto: 'Maak een foto',
    packs: { decor: 'Versiering', words: 'Woorden', dress: 'Verkleden', fun: 'Grappig' },
    sticker: (pack, n) => `${pack}, sticker ${n}`,
    design: (n) => `Ontwerp ${n}`,
    filters: { none: 'Origineel', fire: 'Haardvuur', frost: 'Vorst', rosy: 'Rozig', album: 'Album', cocoa: 'Cacao', coal: 'Houtskool', bright: 'Helder' },
  },
  // ---- writing on a card
  sheet: {
    letter: 'Jouw brief', message: 'Jouw bericht', text: 'Tekst',
    close: 'Sluiten zonder te wijzigen', done: 'Klaar', write: 'Schrijf hier', lettering: 'Letters', ink: 'Inkt', from: 'Begin met',
    toSanta: 'Brief aan de Kerstman', fromSanta: 'Antwoord van de Kerstman',
    inks: { navy: 'Donkerblauw', white: 'Wit', red: 'Rood', green: 'Groen', gold: 'Goud', blue: 'Blauw', brown: 'Bruin' },
  },
  letters: {
    toSanta: 'Lieve Kerstman,\n\nIk heet {name} en ik woon in {town}.\n\nDit jaar was ik \n\nVoor Kerst wil ik heel graag \n\nEn voor iemand anders wens ik \n\nDoe de rendieren de groeten van mij.\n\nLiefs, {name}',
    fromSanta: 'Lieve {name},\n\nJe brief kwam vanochtend aan op de Noordpool, een beetje bevroren aan de hoekjes. Ik heb hem twee keer gelezen.\n\nDe elfen hebben het druk, de rendieren oefenen hun landing, en {town} heeft een rode speld op mijn kaart.\n\nZorg goed voor elkaar, en laat het lampje bij de voordeur aan.\n\nLiefs,\nDe Kerstman',
  },

  // ---- a saved card
  view: {
    deleted: 'Deze is weggegooid.', ready: 'Klaar voor de post', picture: 'Je bewaarde plaatje',
    delete: 'Weggooien', deleteAsk: 'Echt weggooien?', deleteNote: 'Hij verdwijnt uit deze app. Kopieën in je galerij blijven.', keep: 'Houden',
    noAccess: 'Geen toegang tot je foto’s', noAccessNote: 'Geef deze app toegang in de instellingen van je apparaat.',
    send: 'Versturen', gallery: 'Zet in galerij', inGallery: 'In je galerij', wallpaper: 'Achtergrond',
  },

  settings: {
    title: 'Instellingen', language: 'Taal',
    name: 'Naam van je kind', firstName: 'Voornaam', town: 'Woonplaats', townHint: 'Dorp of stad', note: 'Voor telefoontjes, chat en brieven. Dit blijft altijd op dit apparaat',
    voice: 'De stem van de Kerstman', voiceNote: 'De Kerstman praat met de voorleesstem van je apparaat, dus hij klinkt overal een beetje anders. Hoor je niets, zet dan het mediavolume harder.',
    hear: 'Luister', sample: 'Ho ho ho! Hallo {name}, je spreekt met de Kerstman.',
    parents: 'Voor ouders',
    parentsNote: 'Alles wat de Kerstman zegt, aan de telefoon en in de chat, is van tevoren geschreven. Er zit niemand aan de andere kant, en niets wat je kind typt, zegt of fotografeert wordt ergens naartoe gestuurd. Plaatjes verlaten het apparaat alleen als jij ze deelt.',
    adsNote: 'De app toont een paar advertenties van Google. Die zijn zo ingesteld dat ze geschikt zijn voor kinderen, en ze worden niet gekozen op basis van de interesses van je kind. Om een advertentie te sturen, krijgt Google gegevens over het apparaat, zoals het internetadres. Een advertentie op het hele scherm onderbreekt nooit een gesprek.',
    thanks: 'Met dank aan', thanksNote: 'Tabler Icons, MIT-licentie. Kaartvormen van Natural Earth, publiek domein. Letters van Google Fonts, SIL Open Font License.',
    version: (v) => `Versie ${v}`,
  },
};
