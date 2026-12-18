import type { Text } from './en';

const s = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Register: "du". The helpers are "Wichtel" ("elf" is also the number), the nice list is the "Artig-Liste". */
export const de: Text = {
  // ---- used on several screens
  santa: 'Weihnachtsmann',
  santaClaus: 'Weihnachts\u00ADmann', // stands alone in big letters. The soft hyphen only shows if the line has to break
  northPole: 'Nordpol',
  merryChristmas: 'Frohe Weihnachten',
  friend: 'liebes Kind', // replaces {name}, so {name} only ever stands where somebody is addressed
  back: 'Zurück',
  close: 'Schließen',
  ad: 'Anzeige',
  tryAgain: 'Bitte versuch es noch einmal.',
  duration: (d, h, m) => (d ? `${s(d, 'Tag', 'Tage')} ${h} Std` : h ? `${h} Std ${m} Min` : `${m} Min`),

  // ---- the language screen and the first three screens
  language: { title: 'Wähle deine Sprache', note: 'Du kannst sie später in den Einstellungen ändern', go: 'Weiter' },
  welcome: {
    skip: 'Überspringen', next: 'Weiter', start: 'Zum Postamt',
    step: (n, of) => `${n} von ${of}`,
    pages: [
      { title: 'Der Weihnachtsmann ruft an', text: 'Er nennt dein Kind beim Namen und spricht über das, was du aussuchst. Am Telefon oder per Video, jetzt oder später. Alles, was er sagt, wurde vorher geschrieben' },
      { title: 'Dein Foto auf der Weihnachtskarte', text: 'Gesicht in den Rahmen, Sticker und ein paar Worte dazu, dann verschicken oder behalten' },
      { title: 'Folge dem Schlitten an Heiligabend', text: '53 Stationen auf der Karte. Bis dahin gibt es Briefe, ein Quiz und Gutenachtgeschichten' },
    ],
  },

  // ---- the five tabs. "Weihnachtsmann" is too long for one
  tabs: { home: 'Postamt', make: 'Basteln', santa: 'Nordpol', play: 'Spielen', saved: 'Album' },

  home: {
    settings: 'Einstellungen',
    december: 'Dezember',
    days: (n) => (n === 1 ? 'Tag' : 'Tage'),
    until: 'bis Weihnachten',
    and: (h, m) => `und ${h} Std ${m} Min`,
    countdown: (d, h) => `Noch ${s(d, 'Tag', 'Tage')} und ${s(h, 'Stunde', 'Stunden')} bis Weihnachten`,
    card: 'Fotokarte basteln',
    cardNote: 'Gesicht in den Rahmen, dazu Sticker und ein paar Worte',
    write: 'Post an den Nordpol',
    dear: 'Wunschzettel', // handwritten on a narrow sheet. "Lieber Weihnachtsmann," would be cut off
    call: 'Anruf vom Nordpol',
    sleigh: 'Folge dem Schlitten',
    atHome: 'Der Schlitten ist zu Hause',
    onTheWay: (stop) => `Nächster Halt: ${stop}`, // also "Nordpol", so no "nach"
    takeOff: (time) => `Noch ${time} bis zum Abflug`,
    landing: (time) => `Noch ${time} bis zur Landung`,
    wish: 'Gruß des Tages',
    onCard: 'Auf eine Karte',
    share: 'Diesen Gruß teilen',
  },

  make: {
    title: 'Basteln',
    kinds: {
      frame: { label: 'Rahmen', note: 'Dein Foto kommt in den Rahmen' },
      face: { label: 'Gesichter', note: 'Dein Gesicht auf einem Lebkuchenmann, einem Schneemann oder einem Rentier' },
      border: { label: 'Zierränder', note: 'Verzierungen rund um ein ganzes Foto' },
      card: { label: 'Karten', note: 'Schreib ein paar Worte, ganz ohne Foto' },
      letter: { label: 'Briefe', note: 'Papier für Post an den Weihnachtsmann oder für seine Antwort' },
    },
    design: (kind, n) => `${kind}, Motiv ${n}`,
  },

  play: {
    title: 'Spielen',
    quiz: 'Weihnachtsquiz', quizNote: 'Acht Fragen, jedes Mal andere',
    ttt: 'Tic-Tac-Toe', tttNote: 'Gegen den Weihnachtsmann. Auf Schwer verliert er nie',
    stories: 'Gutenachtgeschichten', storiesNote: 'Vier kurze. Der Weihnachtsmann kann sie vorlesen',
    wishes: 'Grüße', wishesNote: 'Zum Verschicken oder für eine Karte',
    wallpapers: 'Hintergründe', wallpapersNote: 'Vierundzwanzig zur Auswahl',
  },

  santaTab: {
    hasPhone: 'Der Nordpol hat Telefon', hasPhoneNote: 'Der Weihnachtsmann nennt dein Kind beim Namen und spricht über das, was du aussuchst',
    willRing: 'Bald klingelt das Telefon', willRingNote: (time) => `Um ${time} Uhr. Lass die App offen, dann ist der Weihnachtsmann auf die Minute pünktlich.`,
    cancel: 'Anruf absagen', voice: 'Sprachanruf', video: 'Videoanruf',
    chat: 'Frag den Weihnachtsmann', chatNote: 'Nach den Rentieren, den Wichteln oder dem Schornstein',
    sleigh: 'Folge dem Schlitten', sleighNote: 'Dreiundfünfzig Stationen an Heiligabend',
    list: 'Die Artig-Liste', listNote: 'Hak ab, was du heute getan hast, und such deinen Namen',
  },

  saved: {
    title: 'Album', empty: 'Noch nichts hier', emptyNote: 'Karten, Fotos und Briefe, die du speicherst, warten hier auf dich',
    item: (n, of, date) => `${n} von ${of}, gespeichert am ${date}`,
  },

  // ---- planning a call
  call: {
    title: 'Anruf vom Nordpol',
    who: 'Wen ruft der Weihnachtsmann an?', name: 'Name des Kindes', firstName: 'Vorname', whoNote: 'Er spricht den Namen laut aus. Der Name bleibt auf diesem Gerät',
    about: 'Worüber soll er sprechen?',
    how: 'Telefon oder Video?', voice: 'Telefon', video: 'Video', videoNote: 'Der Weihnachtsmann ist gezeichnet, und dein Kind sieht sich selbst in der Ecke. Nichts wird aufgenommen',
    when: 'Wann?', now: 'Jetzt', in30s: 'In 30 Sekunden', in5m: 'In 5 Minuten', in30m: 'In einer halben Stunde', in2h: 'In 2 Stunden',
    laterNote: 'Genau pünktlich, solange die App offen ist. Ist sie geschlossen, bekommst du eine Benachrichtigung, und die kann ein paar Minuten später kommen',
    noVoice: 'Dieses Gerät hat keine Stimme für diese Sprache, deshalb erscheinen die Worte des Weihnachtsmanns als Text',
    ring: 'Jetzt klingeln', plan: 'Anruf planen',
    keepOpen: 'Lass die App offen', keepOpenNote: 'Benachrichtigungen sind ausgeschaltet. Der Weihnachtsmann kann nur klingeln, solange die App auf dem Bildschirm ist.',
    channel: 'Anrufe vom Nordpol',
    calling: 'Der Weihnachtsmann ruft an', tap: 'Zum Annehmen tippen',
  },
  // ---- the call itself
  phone: {
    from: 'Anruf vom', videoFrom: 'Videoanruf vom', // santaClaus stands on the next line
    decline: 'Ablehnen', answer: 'Annehmen', hangUp: 'Auflegen', ended: 'Anruf beendet', bye: 'Frohe Weihnachten!',
    yourTurn: 'Du bist dran. Tippe, wenn du geantwortet hast',
  },
  /** Read aloud by a computer voice. A question mark makes the app wait for an answer. */
  topics: {
    hello: { label: 'Einfach nur Hallo sagen', lines: [
      'Ho ho ho! Hallo {name}, hier ist der Weihnachtsmann. Ich rufe vom Nordpol an.',
      'Hier liegt ganz viel Schnee. Die Rentiere haben Eiszapfen an der Nase. Wie geht es dir heute?',
      'Schön, dass du mir das erzählst. Sag mal, worauf freust du dich an Weihnachten am meisten?',
      'Oh, darauf würde ich mich auch freuen. Das habe ich gleich in mein großes Buch geschrieben.',
      'Jetzt muss ich zurück in die Werkstatt. Seid lieb zueinander. Frohe Weihnachten, {name}!',
    ] },
    kind: { label: 'Ein Lob fürs Liebsein', lines: [
      'Ho ho ho! Bist du das, {name}? Hier ist der Weihnachtsmann, mit der Lesebrille auf der Nase.',
      'Heute Morgen ist ein Brief auf meinem Schreibtisch gelandet. Darin steht, dass du in letzter Zeit sehr lieb warst. Was hast du denn gemacht?',
      'Na so was. Genau solche Sachen lese ich am allerliebsten.',
      'Weißt du, nur eins macht den Schlitten schneller, und das ist Freundlichkeit. Die Rentiere spüren das.',
      'Danke, {name}. Mach weiter so, und hab ein wunderschönes Weihnachtsfest!',
    ] },
    tidy: { label: 'Bitte räum dein Zimmer auf', lines: [
      'Ho ho ho! Hallo {name}, hier ist der Weihnachtsmann. Ich habe ein kleines Problem und brauche deine Hilfe.',
      'Wenn ich nachts komme, ist es dunkel, und ich habe sehr große Stiefel. Liegt bei dir Spielzeug auf dem Boden?',
      'Hmm. Letztes Jahr bin ich auf einen Baustein getreten. Ich habe so laut Aua gerufen, dass Rudolph umgefallen ist.',
      'Kannst du vor dem Schlafengehen aufräumen, damit ich gut durchkomme?',
      'Danke, {name}. Meine Füße sagen auch Danke. Frohe Weihnachten!',
    ] },
    bedtime: { label: 'Zeit fürs Bett', lines: [
      'Hallo {name}, hier ist der Weihnachtsmann. Ich flüstere, weil die Wichtel schon schlafen.',
      'Es ist schon spät. Hast du dir die Zähne geputzt?',
      'Gut. Dann kuschel dich jetzt ganz gemütlich ein, und zieh die Decke hoch bis ans Kinn.',
      'Mit dem Schlitten kann ich erst landen, wenn alle im Haus tief und fest schlafen.',
      'Gute Nacht, {name}. Träum was Schönes. Frohe Weihnachten.',
    ] },
    brave: { label: 'Nur Mut', lines: [
      'Ho ho ho! Hallo {name}, hier ist der Weihnachtsmann. Ich habe gehört, dass du bald etwas Großes vorhast.',
      'Soll ich dir ein Geheimnis verraten? Ich bin jedes Jahr an Heiligabend ein bisschen aufgeregt.',
      'Weißt du, was ich dann mache? Ich atme einmal langsam ein und einmal langsam aus. Mach mal mit.',
      'Siehst du. Mutig sein heißt nur, dass man es macht, obwohl es im Bauch noch kribbelt.',
      'Du schaffst das, {name}. Alle hier am Nordpol drücken dir die Daumen!',
    ] },
  },

  chat: {
    hello: 'Ho ho ho, {name}! Ich habe einen heißen Tee und fünf Minuten Zeit. Was möchtest du wissen?',
    writing: 'Der Weihnachtsmann schreibt', write: 'Schreib ihm etwas', question: 'Deine Frage', send: 'Senden',
    fallback: 'Meine Brille ist beschlagen, das konnte ich nicht richtig lesen. Frag mich doch nach den Rentieren, den Wichteln oder dem Schornstein.',
    /** See the note in en.ts. Left out on purpose: "elf " (a number), "krieg " (war), "schlag" (Schlagzeug), "donner" without a space (Donnerstag). */
    answers: [
      { words: ['traurig', 'angst', 'ängst', 'aengst', 'fürcht', 'fuercht', 'furcht', 'grusel', 'unheimlich', 'erschrocken', 'erschreckt', 'einsam', 'allein', 'alein', 'weh ', 'wehgetan', 'wehtut', 'wehtun', 'weh getan', 'bauchweh', 'kopfweh', 'heimweh', 'schmerz', 'bauchschmerz', 'kopfschmerz', 'verletzt', 'gehauen', 'haut ', 'hauen ', 'geschlagen', 'schlagen ', 'schlägt', 'schlaegt', 'geschubst', 'schubst', 'getreten', 'tritt mich', 'weine', 'weint', 'weinen', 'wein gerade', 'geweint', 'heule', 'heult', 'geheult', 'vermiss', 'fehlt mir', 'fehlen mir', 'mir fehlt', 'mir fehlen', 'unglücklich', 'ungluecklich', 'gemein zu', 'böse zu mir', 'boese zu mir', 'gemobbt', 'mobb', 'geärgert', 'geaergert', 'ärgert mich', 'ärgern mich', 'ausgelacht', 'lachen mich aus', 'angeschrien', 'schreit', 'schreien', 'niemand mag', 'keiner mag', 'mag mich nicht', 'mag mich keiner', 'mag mich niemand', 'keine freunde', 'gestorben', 'tot ', 'streiten', 'streit ', 'sorgen ', 'geht es mir schlecht', 'geht mir schlecht', 'geht s mir schlecht', 'mir geht es nicht gut', 'mir geht s nicht gut', 'mir gehts nicht gut', 'hilf mir', 'brauche hilfe', 'ist krieg', 'im krieg', 'der krieg', 'vor krieg'], reply: 'Das tut mir leid, {name}. Bitte sprich heute noch mit Erwachsenen, denen du vertraust. Sie möchten das wissen, und sie können dich ganz fest in den Arm nehmen.' },
      { words: ['bist du echt', 'du echt ', 'bist echt', 'echte weihnachtsmann', 'der echte', 'in echt', 'weihnachtsmann echt', 'bist du wirklich', 'dich wirklich', 'gibt es dich', 'gibt s dich', 'gibts dich', 'dich gibt', 'dich gar nicht', 'weihnachtsmann gibt', 'gibt es den weihnachtsmann', 'gibts den weihnachtsmann', 'existier', 'glaube an', 'glaub an', 'glaube nicht an', 'glaub nicht an', 'an dich glaub', 'glaubt nicht', 'verkleidet', 'ausgedacht'], reply: 'Du redest gerade mit mir, {name}, und wenn jemand lieb ist, dann ist das jedes Mal echt. Das ist mir das Allerwichtigste.' },
      { words: ['rudolph', 'rudolf', 'rudi ', 'rote nase', 'roten nase', 'roter nase'], reply: 'Rudolph fliegt ganz vorn, wie immer. Seine Nase leuchtet am hellsten bei Nebel, oder wenn ihm jemand Karotten hinlegt.' },
      { ask: 'Was fressen die Rentiere?', words: ['rentier', 'renntier', 'dasher', 'dancer', 'prancer', 'vixen', 'comet', 'cupid', 'donner ', 'blitzen'], reply: 'Moos, Heu und jede Menge Karotten. Rudolph sucht sich die knackigsten heraus und lässt Vixen den Rest.' },
      { ask: 'Wie passt du durch den Schornstein?', words: ['schornstein', 'schonstein', 'kamin', 'kommst du rein', 'kommst du hinein', 'kommst du ins haus', 'kommst du in unser', 'passt du', 'schlüssel', 'schluessel'], reply: 'Ich atme tief ein, denke an etwas Dünnes und wackle ein bisschen. Und ohne Schornstein? Dann nehme ich meinen Zauberschlüssel. Der öffnet eine Tür, einmal im Jahr.' },
      { ask: 'Stehe ich auf der Artig-Liste?', words: ['artig', 'unartig', 'liste ', 'brav', 'war ich lieb', 'bin ich lieb', 'ich war lieb', 'lieb genug', 'war ich gut', 'war ich böse', 'war böse', 'frech', 'ungezogen'], reply: 'Die Liste bleibt bis Heiligabend offen, {name}. Eine gute Tat heute zählt immer. Schau ruhig selbst in der Artig-Liste nach.' },
      { ask: 'Was machen die Wichtel das ganze Jahr?', words: ['wichtel', 'elfe', 'weihnachtself', 'weihnachtswichtel', 'zwerg', 'werkstatt', 'helfer'], reply: 'Von Januar bis November bauen sie. Im Dezember packen sie ein. Und am 26. Dezember schlafen sie elf Stunden, da darf niemand auch nur summen.' },
      { ask: 'Welche Plätzchen magst du am liebsten?', words: ['plätzchen', 'plaetzchen', 'platzchen', 'keks', 'cookie', 'lebkuchen', 'stollen', 'kuchen', 'milch', 'schokolade', 'süßigkeit', 'essen ', 'isst ', 'iss ', 'trinkst', 'lieblingsessen', 'hunger', 'hungrig'], reply: 'Alle, die du gebacken hast. Falls du für jemand anderen fragst: Lebkuchen. Und bitte eine Karotte fürs Team.' },
      { ask: 'Wie alt bist du?', words: ['wie alt', 'jahre alt', 'alter ', 'geburtstag', 'geboren'], reply: 'Nach ein paar Hundert habe ich aufgehört zu zählen. Die Weihnachtsfrau backt einen Kuchen und steckt so viele Kerzen drauf, wie eben draufpassen.' },
      { ask: 'Wer ist die Weihnachtsfrau?', words: ['weihnachtsfrau', 'frau ', 'mrs ', 'ehefrau', 'verheiratet'], reply: 'Sie plant die Route, schaut nach dem Wetter und repariert den Schlitten. Ich halte meistens nur die Zügel und sage Ho ho ho.' },
      { words: ['geschenk', 'schenk', 'wunsch', 'wünsch', 'wuensch', 'spielzeug', 'spielsachen', 'bringst du', 'bring mir', 'bekomme', 'krieg ich', 'kriege ich', 'ich krieg ', 'ich will ', 'möchte', 'moechte', 'hätte gern', 'haette gern', 'lego', 'puppe'], reply: 'Schreib das in einen Brief, dann geht es unter meinem Schreibtisch nicht verloren. Papier findest du unter Basteln. Ein großer Wunsch und ein Wunsch für jemand anderen, das klappt sehr gut.' },
      { words: ['wann ', 'kommst du', 'mitternacht', 'heiligabend', 'heilig abend', 'heiliger abend', 'heiligen abend', 'wie lange noch', 'wie viele tage', 'wie viel uhr', 'unterwegs'], reply: 'Nach Mitternacht, wenn alle schlafen. An Heiligabend kannst du dem Schlitten auf der Karte folgen.' },
      { ask: 'Wie ist es am Nordpol?', words: ['nordpol', 'wohnst', 'wo lebst', 'kalt ', 'kälte', 'wetter', 'schnee ', 'schneit', 'schneien'], reply: 'Weiß und still, und es duftet nach Zimt. Im Dezember geht die Sonne gar nicht auf, deshalb hängen wir überall Laternen auf.' },
      { words: ['danke', 'dank ', 'dankeschön'], reply: 'Gern geschehen, {name}. Ein Danke schafft es immer bis zum Nordpol.' },
      { words: ['hab dich lieb', 'habe dich lieb', 'hab dich so lieb', 'hab dich ganz', 'liebe dich', 'lieb dich', 'mag dich', 'hdl '], reply: 'Da wird mir ganz warm unter dem Bart. Danke, {name}.' },
      { words: ['tschüss', 'tschüß', 'tschüs', 'tschuess', 'tschau', 'ciao', 'bye ', 'auf wiedersehen', 'gute nacht', 'bis bald', 'bis dann', 'bis morgen', 'machs gut', 'mach s gut'], reply: 'Mach’s gut, {name}. Zieh dich warm an, und seid lieb zueinander.' },
      { words: ['hallo', 'halo ', 'hi ', 'hey ', 'hei ', 'guten morgen', 'guten tag', 'guten abend', 'moin', 'servus', 'grüß', 'grüezi', 'na ', 'wie geht'], reply: 'Ho ho ho! Hallo, {name}. Setz dich zu mir ans Feuer. Was möchtest du wissen?' },
    ],
  },

  niceList: {
    title: 'Die Artig-Liste', who: 'Welchen Namen sollen wir suchen?', name: 'Dein Name', firstName: 'Vorname',
    what: 'Was hast du heute getan?', look: 'Nachschauen',
    nice: 'Auf der Artig-Liste', nearly: 'Fast auf der Artig-Liste',
    result: (n) => `${s(n, 'gute Tat', 'gute Taten')} heute. Der Weihnachtsmann hat deinen Namen unterstrichen.`,
    oneMore: 'Noch eine gute Tat, dann klappt es.',
    deeds: [
      'Ich habe etwas geteilt, das ich gern behalten hätte',
      'Ich habe geholfen, ohne dass mich jemand darum gebeten hat',
      'Ich habe mich entschuldigt und es ernst gemeint',
      'Ich war nett zu einem Kind, das nicht mitspielen durfte',
      'Ich habe heute Danke gesagt',
      'Ich habe mir die Zähne geputzt',
    ],
    ideas: [
      'Mal jemandem ein Bild.',
      'Frag zu Hause, ob du bei etwas helfen kannst.',
      'Lass heute mal andere vor.',
      'Sag einem lieben Menschen, warum du ihn magst.',
    ],
  },

  // ---- the sleigh on the map
  tracker: {
    title: 'Folge dem Schlitten', practice: 'Übungsflug',
    mapHome: 'Weltkarte. Der Weihnachtsmann ist am Nordpol', mapTo: (stop) => `Weltkarte. Der Weihnachtsmann fliegt nach ${stop}`, home: 'Hause', // "nach Hause"
    atPole: 'Der Weihnachtsmann ist am Nordpol', next: (stop) => `Nächster Halt: ${stop}`, heading: 'Auf dem Heimweg',
    left: (stop) => `Eben noch in ${stop}`, tookOff: 'Gerade losgeflogen',
    visited: 'Schon besucht', of: (n, all) => `${n} von ${all}`,
    near: (stop) => `Bei dir (${stop})`,
    prev: 'Voriger Halt', pause: 'Pause', play: 'Abspielen', forward: 'Nächster Halt', now: 'Jetzt live', watch: 'Übungsflug ansehen',
  },
  stops: [
    'Kiritimati', 'Auckland', 'Suva', 'Sydney', 'Melbourne', 'Brisbane', 'Tokio', 'Seoul', 'Manila', 'Perth', 'Singapur',
    'Jakarta', 'Bangkok', 'Dhaka', 'Kalkutta', 'Delhi', 'Lahore', 'Karatschi', 'Dubai', 'Riad', 'Nairobi', 'Istanbul',
    'Rovaniemi', 'Athen', 'Kairo', 'Kapstadt', 'Lagos', 'Rom', 'Berlin', 'Paris', 'Madrid', 'London', 'Dublin',
    'Reykjavik', 'Accra', 'Praia', 'Nuuk', 'Rio de Janeiro', 'Buenos Aires', 'Caracas', 'Halifax', 'New York', 'Toronto',
    'Miami', 'Lima', 'Guatemala-Stadt', 'Mexiko-Stadt', 'Chicago', 'Denver', 'Vancouver', 'Los Angeles', 'Anchorage', 'Honolulu',
  ],

  ttt: {
    easy: 'Leicht', medium: 'Mittel', hard: 'Schwer', you: 'Du',
    again: 'Noch mal spielen', restart: 'Neu anfangen',
    won: 'Du hast den Weihnachtsmann besiegt', lost: 'Diesmal gewinnt der Weihnachtsmann', draw: 'Diesmal gewinnt niemand', yourTurn: 'Du bist dran', thinking: 'Der Weihnachtsmann überlegt',
    square: (row, col) => (row === 1 && col === 1 ? 'genau in der Mitte' : `${['oben', 'Mitte', 'unten'][row]} ${['links', 'Mitte', 'rechts'][col]}`),
    empty: 'leer',
  },

  quiz: {
    question: (n, of) => `Frage ${n} von ${of}`, next: 'Nächste Frage', score: 'Ergebnis ansehen', again: 'Noch mal spielen',
    result: (n, of) => `${n} von ${of}`,
    all: 'Alles richtig. Der Weihnachtsmann hätte dich gern im Team', most: 'Die Wichtel sind beeindruckt', few: 'Jetzt weißt du acht neue Dinge über Weihnachten',
    right: 'Das stimmt', answer: (a) => `Die Antwort: ${a}`,
    isRight: (a) => `${a}, richtige Antwort`, isWrong: (a) => `${a}, leider nicht`,
    list: [
      { q: 'Welches Rentier hat eine rote Nase?', a: ['Rudolph', 'Comet', 'Blitzen'], why: 'Zum ersten Mal tauchte er 1939 in einem Kinderbuch von Robert L. May auf.' },
      { q: 'Wie viele Rentiere ziehen den Schlitten, wenn man Rudolph mitzählt?', a: ['Neun', 'Sieben', 'Zwölf'], why: 'Acht aus dem alten Gedicht, und dazu Rudolph.' },
      { q: 'Welches Land schenkt London den Baum auf dem Trafalgar Square?', a: ['Norwegen', 'Kanada', 'Deutschland'], why: 'Seit 1947 schickt Oslo jedes Jahr einen.' },
      { q: 'Wie viele Zacken hat eine Schneeflocke meistens?', a: ['Sechs', 'Fünf', 'Acht'], why: 'Wasser gefriert zu sechseckigen Kristallen.' },
      { q: 'In England zieht man an Weihnachten Knallbonbons auseinander. Was steckt drin?', a: ['Eine Papierkrone und ein Witz', 'Eine Kerze', 'Eine Karotte'], why: 'Ein Londoner Zuckerbäcker hat sie in den 1840er-Jahren erfunden.' },
      { q: 'Was sitzt im englischen Lied „The Twelve Days of Christmas“ im Birnbaum?', a: ['Ein Rebhuhn', 'Eine Turteltaube', 'Ein Schwan'], why: 'Das Rebhuhn kommt gleich am ersten Tag.' },
      { q: 'Wer stiehlt im Buch von Dr. Seuss das Weihnachtsfest?', a: ['Der Grinch', 'Scrooge', 'Jack Frost'], why: 'Am Ende gibt er alles wieder zurück.' },
      { q: 'Wo essen viele Leute an Weihnachten frittiertes Hähnchen?', a: ['In Japan', 'In Norwegen', 'In Peru'], why: 'Dort ist das seit den 1970er-Jahren ein beliebtes Weihnachtsessen.' },
      { q: 'Was hat Frosty der Schneemann im Lied als Nase?', a: ['Einen Knopf', 'Eine Karotte', 'Eine Kirsche'], why: 'Im Lied hat er eine Maiskolbenpfeife und eine Knopfnase.' },
      { q: 'Welche Jahreszeit ist an Weihnachten in Australien?', a: ['Sommer', 'Winter', 'Frühling'], why: 'Südlich des Äquators sind die Jahreszeiten andersherum.' },
      { q: 'Unter welcher Pflanze küsst man sich?', a: ['Mistel', 'Stechpalme', 'Efeu'], why: 'Misteln wachsen hoch oben in den Ästen anderer Bäume.' },
      { q: 'Welche Weihnachtspflanze kommt aus Mexiko?', a: ['Der Weihnachtsstern', 'Die Tulpe', 'Die Rose'], why: 'Und was daran rot ist, sind keine Blüten, sondern Blätter.' },
      { q: 'Welche Farbe haben die Augen von Rentieren im Winter?', a: ['Blau', 'Gold', 'Grün'], why: 'Sie wechseln von Gold zu Blau, damit die Tiere im Dunkeln besser sehen.' },
      { q: 'Welche Stadt in Finnland nennt sich die offizielle Heimat des Weihnachtsmanns?', a: ['Rovaniemi', 'Helsinki', 'Turku'], why: 'Sie liegt fast genau am Polarkreis.' },
      { q: 'Was stellen Kinder in den Niederlanden für Sinterklaas hin?', a: ['Einen Schuh', 'Einen Hut', 'Einen Löffel'], why: 'Oft mit einer Karotte für sein Pferd darin.' },
      { q: 'Wie heißt der 26. Dezember in Großbritannien?', a: ['Boxing Day', 'Bonfire Day', 'Pancake Day'], why: 'Der Name kommt wahrscheinlich von den Schachteln, auf Englisch „boxes“, die man früher den Arbeitern schenkte.' },
      { q: 'In welchem Ballett tanzt die Zuckerfee?', a: ['Der Nussknacker', 'Schwanensee', 'Cinderella'], why: 'Tschaikowskys Ballett wurde 1892 zum ersten Mal aufgeführt.' },
      { q: 'Was verlieren Rentiere jedes Jahr und bekommen es wieder neu?', a: ['Ihr Geweih', 'Ihren Schwanz', 'Ihre Hufe'], why: 'Die Weibchen behalten ihres meist den ganzen Winter.' },
      { q: 'Welches Lied beginnt auf Englisch mit „Dashing through the snow“?', a: ['Jingle Bells', 'Stille Nacht', 'Deck the Halls'], why: 'Es erschien 1857 unter dem Titel „One Horse Open Sleigh“.' },
      { q: 'Für wen arbeitet Bob Cratchit in „Eine Weihnachtsgeschichte“?', a: ['Ebenezer Scrooge', 'Jacob Marley', 'Tiny Tim'], why: 'Nach einer Nacht mit den Geistern wird Scrooge ein viel besserer Chef.' },
    ],
  },

  stories: {
    read: 'Lass dir vorlesen', stop: 'Vorlesen beenden',
    list: [
      { title: 'Die kleinste Laterne', note: 'Ein Sturm und ein winziger gelber Punkt', text: [
        'Ganz am Rand vom Nordpol, hinter der Werkstatt und hinter dem Rentierstall, stand ein Pfosten mit einer Laterne. Es war die kleinste Laterne im ganzen Dorf.',
        'Alle anderen Laternen hatten wichtige Aufgaben. Eine leuchtete für den Schlitten. Eine leuchtete in der Küche. Eine leuchtete über dem langen Tisch, an dem die Wichtel Geschenke einpackten. Die kleinste Laterne leuchtete nur in den Schnee.',
        'An Heiligabend kam ein Sturm von den Bergen herunter. Der Wind blies so stark, dass die großen Laternen ausgingen, eine nach der anderen. Die Schlittenlaterne. Die Küchenlaterne. Die Laterne über dem langen Tisch. Husch, husch, husch.',
        'Hoch oben schaute der Weihnachtsmann hinunter und sah nur Weiß. Kein Dorf. Kein Stall. Kein Weg nach Hause.',
        'Da schnaubte Rudolph. Tief unten, hinter dem Pfosten, wo der Wind nicht ganz hinkam, war ein winziger gelber Punkt.',
        '„Da“, sagte der Weihnachtsmann. „Da sind wir zu Hause.“',
        'Ganz sanft landeten sie, direkt neben dem Pfosten. Der Weihnachtsmann zog seinen Handschuh aus und wärmte das kleine Glas mit der Hand.',
        'Und seitdem geht jedes Jahr, bevor der Schlitten losfliegt, jemand am Stall vorbei nach draußen und zündet als Erstes die kleinste Laterne an.',
      ] },
      { title: 'Ein roter Fäustling', note: 'Bis Dienstag hatte Nadia zwei', text: [
        'Bis Dienstag hatte Nadia zwei rote Fäustlinge. Am Mittwoch hatte sie noch einen.',
        'Sie schaute unter die Bank an der Bushaltestelle. Sie schaute in die Kapuze ihrer Jacke. Sie schaute sogar in den Kühlschrank, denn man weiß ja nie.',
        'Am Donnerstag schneite es. Also zog sie den einen Fäustling an und steckte die andere Hand in die Jackentasche.',
        'Am Nachmittag sah sie an der Bushaltestelle einen Jungen. Er hatte gar keine Handschuhe und pustete sich auf die Finger.',
        'Nadia dachte eine ganze Minute lang nach. Dann gab sie ihm den roten Fäustling. „Immer abwechseln“, sagte sie. „Erst die linke Hand, dann die rechte. Das klappt.“',
        'Am Freitag lag ein Päckchen vor ihrer Tür. Kein Name darauf, nur eine Briefmarke mit einem winzigen Schlitten.',
        'Darin waren drei rote Fäustlinge und ein Zettel in sehr schnörkeliger Schrift. Darauf stand: „Einer für den, den du verloren hast. Einer für den, den du verschenkt hast. Und einer als Reserve, denn ich weiß ja, wie das ist.“',
      ] },
      { title: 'Der Wichtel, der nicht einpacken konnte', note: 'Knubbelige Ecken und eine gute Idee', text: [
        'Pim war ein sorgfältiger Wichtel, ein fröhlicher Wichtel und der schlechteste Einpacker in der ganzen Werkstatt.',
        'Seine Ecken waren knubbelig. Seine Schleifen gingen auf. Einmal packte er eine Teekanne ein, und sie sah immer noch genau wie eine Teekanne aus, nur beleidigt.',
        '„Macht doch nichts“, sagten die anderen Wichtel freundlich, und Pim durfte die Papierschnipsel zusammenfegen.',
        'Pim fegte rote Schnipsel und goldene Schnipsel und Schnipsel mit kleinen Tannenbäumen darauf. Zum Wegwerfen waren sie viel zu schade. Also klebte er jeden Abend ein paar zusammen.',
        'In der letzten Nacht vor Weihnachten war das Papier alle. Auf dem langen Tisch lag noch ein Geschenk, und es war das allergrößte.',
        'Alle starrten auf die leere Rolle. Pim ging leise zu seinem Schrank und kam mit einem Bogen zurück, so breit wie ein Segel und aus tausend winzigen Stückchen gemacht.',
        'Sechs Wichtel mussten beim Falten helfen. Die Ecken waren knubbelig. Die Schleife ging zweimal auf. Es war das schönste Geschenk, das sie je gesehen hatten.',
        'Seitdem gibt es in der Werkstatt einen zweiten Beruf. Er heißt Pim, und er ist der beste von allen.',
      ] },
      { title: 'Der Brief ohne Adresse', note: 'Wie findet die Post den Weg?', text: [
        'Das Postamt am Nordpol öffnet um sechs. Um eine Minute nach sechs fiel ein Brief durch den Schlitz, und vorne drauf stand überhaupt nichts.',
        'Kein Name. Keine Straße. Nur ein Fleck, der vielleicht Marmelade war.',
        'Die Postmeisterin, ein sehr alter Papageientaucher, drehte ihn dreimal um. „Ein Brief an niemanden? Den können wir nicht zustellen“, sagte sie und machte ihn auf.',
        'Darin stand: „Hallo, wer auch immer du bist. Mir geht es gut. Ich wollte nur mal wissen, ob da jemand ist.“',
        'Die Postmeisterin setzte sich hin. Dann holte sie ihren besten Stift heraus und schrieb: „Hallo du. Ja, hier ist jemand.“',
        'Sie wusste nicht, wohin sie die Antwort schicken sollte. Also schrieb sie sie hundertmal ab und steckte eine in jeden Postsack, in alle Himmelsrichtungen.',
        'Und darum ist auf mancher Weihnachtskarte, wenn du genau hinschaust, ganz unten unter all den Namen ein kleiner Fleck, der aussieht wie Marmelade.',
      ] },
    ],
  },

  wishes: {
    copy: 'Kopieren', copied: 'Kopiert', share: 'Teilen',
    groups: [
      { label: 'Familie', lines: [
        'Zu Hause ist, wo wir zusammen die Plätzchen verbrennen.',
        'Gleicher Tisch, gleiche Witze, schönster Tag im Jahr.',
        'Ich wollte nur eins: alle in einem Zimmer.',
        'Habt es laut und warm, mit Resten bis Silvester.',
        'Aus unserem Chaos in euer Chaos: Frohe Weihnachten.',
        'Danke für jedes Weihnachten, das du verzaubert hast.',
      ] },
      { label: 'Freunde', lines: [
        'Du bist das Schöne an jedem Jahr.',
        'Möge deine Lichterkette sich ganz von allein entwirren.',
        'Ich wünsche dir Nickerchen, Naschzeug und keinen Wecker.',
        'Noch ein Jahr mit dir. Ein besseres Geschenk gibt es nicht.',
        'Frohe Weihnachten von deinem liebsten Quälgeist.',
        'Halt mir einen Platz frei und das letzte Plätzchen.',
      ] },
      { label: 'Weit weg', lines: [
        'Der Weg ist weit, aber die Umarmung ist schon unterwegs.',
        'Heute stehen dieselben Sterne über deinem Haus. Wink mal.',
        'Dein Strumpf hängt hier wie immer.',
        'Nächstes Jahr wieder auf demselben Sofa.',
        'Du fehlst uns heute. Einen Teller heben wir dir auf.',
      ] },
      { label: 'Neujahr', lines: [
        'Auf die kleinen guten Tage, und auf ganz viele davon.',
        'Neuer Kalender, dieselben lieben Menschen.',
        'Möge das neue Jahr sanft zu dir sein.',
        'Ausschlafen, gute Nachrichten, warme Füße. Frohes Neues.',
      ] },
    ],
  },

  wallpapers: {
    one: (n) => `Hintergrund ${n}`, preview: 'Vorschau', working: 'Einen Moment', set: 'Hintergrund festlegen',
    failed: 'Das hat nicht geklappt',
  },

  // ---- making a card
  editor: {
    failed: 'Dieses Motiv ließ sich nicht öffnen.', goBack: 'Zurück', opening: 'Das Motiv wird geöffnet',
    start: 'Alles Liebe von uns allen',
    leave: 'Ohne Speichern verlassen?', leaveNote: 'Deine Änderungen gehen verloren.', keepEditing: 'Weiterbasteln', leaveYes: 'Verlassen',
    cameraOff: 'Die Kamera ist ausgeschaltet', cameraOffNote: 'Erlaube dieser App die Kamera in den Einstellungen deines Geräts, oder such dir ein Foto aus.',
    badPhoto: 'Das Foto ließ sich nicht öffnen', badPhotoNote: 'Bitte versuch es mit einem anderen.',
    needPhoto: 'Erst fehlt noch ein Foto', needPhotoNote: 'Dieses Motiv hat einen Platz dafür.', notNow: 'Jetzt nicht', choose: 'Foto aussuchen',
    notSaved: 'Die Karte wurde nicht gespeichert', notSavedNote: 'Vielleicht ist auf deinem Gerät kein Platz mehr. Auf der Karte ist nichts verloren gegangen, du kannst es also noch einmal versuchen.',
    save: 'Speichern', saving: 'Speichert',
    letter: 'Brief', photoCard: 'Fotokarte', card: 'Karte',
    tools: { photo: 'Foto', letter: 'Brief', message: 'Nachricht', filter: 'Filter', stickers: 'Sticker', text: 'Text', design: 'Motiv' },
    canvas: 'Deine Karte', canvasSelected: 'Deine Karte. Eine Verzierung ist ausgewählt',
    move: { left: 'Nach links', right: 'Nach rechts', up: 'Nach oben', down: 'Nach unten' },
    edit: 'Text ändern', smaller: 'Kleiner', larger: 'Größer', turnLeft: 'Nach links drehen', turnRight: 'Nach rechts drehen', mirror: 'Spiegeln',
    front: 'Nach vorn holen', remove: 'Entfernen', done: 'Damit fertig', otherPhoto: 'Anderes Foto aussuchen', takePhoto: 'Foto aufnehmen',
    packs: { decor: 'Deko', words: 'Wörter', dress: 'Verkleiden', fun: 'Lustiges' },
    sticker: (pack, n) => `${pack}, Sticker ${n}`,
    design: (n) => `Motiv ${n}`,
    filters: { none: 'Original', fire: 'Kaminfeuer', frost: 'Frost', rosy: 'Rosig', album: 'Album', cocoa: 'Kakao', coal: 'Kohle', bright: 'Leuchtend' },
  },
  // ---- writing on a card
  sheet: {
    letter: 'Dein Brief', message: 'Deine Nachricht', text: 'Text',
    close: 'Ohne Änderungen schließen', done: 'Fertig', write: 'Hier schreiben', lettering: 'Schrift', ink: 'Tinte', from: 'Anfangen mit',
    toSanta: 'An den Weihnachtsmann', fromSanta: 'Antwort vom Weihnachtsmann',
    inks: { navy: 'Dunkelblau', white: 'Weiß', red: 'Rot', green: 'Grün', gold: 'Gold', blue: 'Blau', brown: 'Braun' },
  },
  /** "Hallo" and not "Liebe" or "Lieber", which would have to know whether it is a girl or a boy. */
  letters: {
    toSanta: 'Lieber Weihnachtsmann,\n\nich heiße {name} und wohne in {town}.\n\nDieses Jahr war ich \n\nZu Weihnachten wünsche ich mir \n\nUnd für jemand anderen wünsche ich mir \n\nGrüß bitte die Rentiere von mir.\n\nAlles Liebe, {name}',
    fromSanta: 'Hallo {name},\n\ndein Brief ist heute Morgen am Nordpol angekommen, mit ein bisschen Frost an den Ecken. Ich habe ihn zweimal gelesen.\n\nDie Wichtel haben alle Hände voll zu tun, die Rentiere üben das Landen, und auf meiner Karte steckt in {town} eine rote Nadel.\n\nPasst gut aufeinander auf, und lasst das Licht an der Haustür an.\n\nAlles Liebe\nDein Weihnachtsmann',
  },

  // ---- a saved card
  view: {
    deleted: 'Das hier wurde gelöscht.', ready: 'Fertig für die Post', picture: 'Dein gespeichertes Bild',
    delete: 'Löschen', deleteAsk: 'Wirklich löschen?', deleteNote: 'Es verschwindet aus dieser App. Kopien in deiner Galerie bleiben.', keep: 'Behalten',
    noAccess: 'Kein Zugriff auf deine Fotos', noAccessNote: 'Erlaube ihn für diese App in den Einstellungen deines Geräts.',
    send: 'Verschicken', gallery: 'In die Galerie', inGallery: 'In deiner Galerie', wallpaper: 'Hintergrund',
  },

  settings: {
    title: 'Einstellungen', language: 'Sprache',
    name: 'Name des Kindes', firstName: 'Vorname', town: 'Wohnort', townHint: 'Ort oder Stadt', note: 'Für Anrufe, Chat und Briefe. Das bleibt immer auf diesem Gerät',
    voice: 'Stimme', voiceNote: 'Der Weihnachtsmann spricht mit der Vorlesestimme deines Geräts, deshalb klingt er überall ein bisschen anders. Wenn du nichts hörst, dreh die Medienlautstärke auf.',
    hear: 'Anhören', sample: 'Ho ho ho! Hallo {name}, hier ist der Weihnachtsmann.',
    parents: 'Für Eltern',
    parentsNote: 'Alles, was der Weihnachtsmann am Telefon und im Chat sagt, wurde vorher geschrieben. Am anderen Ende sitzt niemand, und nichts, was dein Kind tippt, sagt oder fotografiert, wird irgendwohin gesendet. Bilder verlassen das Gerät nur, wenn du sie teilst.',
    adsNote: 'Die App zeigt ein paar Anzeigen von Google. Sie sind auf kindgerechte Inhalte eingestellt und richten sich nicht nach den Interessen deines Kindes. Um eine Anzeige zu senden, bekommt Google Angaben zum Gerät, zum Beispiel die Internetadresse. Eine Anzeige im Vollbild unterbricht niemals einen Anruf.',
    thanks: 'Danke an', thanksNote: 'Tabler Icons, MIT-Lizenz. Kartenumrisse von Natural Earth, gemeinfrei. Schriften von Google Fonts, SIL Open Font License.',
    version: (v) => `Version ${v}`,
  },
};
