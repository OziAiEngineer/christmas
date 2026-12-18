/**
 * Every word in the app, in English. The other files in this folder hold the same keys in other languages.
 * {name} and {town} are filled in later. Functions get numbers or names and return the whole phrase, so each
 * language can order and inflect it as it likes. src/text/verify.ts checks all of them.
 */
const s = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const en = {
  // ---- used on several screens
  santa: 'Santa',
  santaClaus: 'Santa Claus', // on the call screen, like a contact's name
  northPole: 'North Pole',
  merryChristmas: 'Merry Christmas',
  friend: 'my friend', // Santa says this when no child's name was typed: "Hello my friend, this is Santa"
  back: 'Back',
  close: 'Close',
  ad: 'Ad', // the small label on an advertisement. Very short
  tryAgain: 'Please try again.',
  // how long until something, from days, hours and minutes
  duration: (d: number, h: number, m: number) => (d ? `${s(d, 'day', 'days')} ${h} h` : h ? `${h} h ${m} min` : `${m} min`),

  // ---- the language screen and the first three screens
  language: { title: 'Choose your language', note: 'You can change it later in Settings', go: 'Continue' },
  welcome: {
    skip: 'Skip', next: 'Next', start: 'Open the post office', // short buttons
    step: (n: number, of: number) => `${n} of ${of}`,
    pages: [
      { title: 'A call from Santa, by name', text: 'He rings by voice or video, now or later, and talks about what you choose. Everything he says was written in advance' },
      { title: 'Your photo on a Christmas card', text: 'Pop a face into a frame, add stickers and a message, then send it or keep it' },
      { title: 'Follow the sleigh on Christmas Eve', text: '53 stops on the map. Until then there are letters, a quiz and bedtime stories' },
    ],
  },

  // ---- the five tabs at the bottom. One short word each if possible
  tabs: { home: 'Post office', make: 'Make', santa: 'Santa', play: 'Play', saved: 'Saved' },

  home: {
    settings: 'Settings',
    december: 'December',
    days: (n: number): string => (n === 1 ? 'day' : 'days'), // stands alone under a big number on a stamp
    until: 'until Christmas', // next to that stamp
    and: (h: number, m: number) => `and ${h} h ${m} min`, // under "until Christmas"
    countdown: (d: number, h: number) => `${s(d, 'day', 'days')} and ${s(h, 'hour', 'hours')} until Christmas`,
    card: 'Make a photo card',
    cardNote: 'Pop a face into a frame, then add stickers and a message',
    write: 'Write to Santa', // at most about 22 letters
    dear: 'Dear Santa,', // the first line of a letter, handwritten
    call: 'Get a call from Santa', // at most about 26 letters
    sleigh: 'Follow the sleigh',
    atHome: 'The sleigh is at home',
    onTheWay: (stop: string) => `On the way to ${stop}`, // a city, or the North Pole
    takeOff: (time: string) => `Take-off in ${time}`,
    landing: (time: string) => `Landing in ${time}`,
    wish: 'Wish of the day',
    onCard: 'Put it on a card',
    share: 'Share this wish',
  },

  make: {
    title: 'Make',
    kinds: {
      frame: { label: 'Frames', note: 'Your photo goes inside the frame' },
      face: { label: 'Faces', note: 'Put your face on a gingerbread man, a snowman or a reindeer' },
      border: { label: 'Borders', note: 'Decorations around the edge of a full photo' },
      card: { label: 'Cards', note: 'Write a message, no photo needed' },
      letter: { label: 'Letters', note: 'Paper for writing to Santa, or for his reply' },
    },
    design: (kind: string, n: number) => `${kind}, design ${n}`, // kind is one of the labels above
  },

  play: {
    title: 'Play',
    quiz: 'Christmas quiz', quizNote: 'Eight questions, different every time',
    ttt: 'Noughts and crosses', tttNote: 'Play against Santa. On hard he never loses',
    stories: 'Bedtime stories', storiesNote: 'Four short ones. Santa can read them aloud',
    wishes: 'Wishes', wishesNote: 'Lines to send, or to put on a card',
    wallpapers: 'Wallpapers', wallpapersNote: 'Twenty-four to choose from',
  },

  santaTab: {
    hasPhone: 'Santa has a phone', hasPhoneNote: 'He says your child’s name and talks about what you choose',
    willRing: 'Santa is going to ring', willRingNote: (time: string) => `At ${time}. Keep the app open and he will be right on time.`,
    cancel: 'Cancel the call', voice: 'Voice call', video: 'Video call',
    chat: 'Chat with Santa', chatNote: 'Ask about the reindeer, the elves or the chimney',
    sleigh: 'Follow the sleigh', sleighNote: 'Fifty-three stops on Christmas Eve',
    list: 'The nice list', listNote: 'Tick what you did today and look yourself up',
  },

  saved: {
    title: 'Saved', empty: 'Nothing here yet', emptyNote: 'Cards, photos and letters you save will wait here',
    item: (n: number, of: number, date: string) => `${n} of ${of}, saved ${date}`,
  },

  // ---- planning a call
  call: {
    title: 'Call from Santa',
    who: 'Who is Santa calling?', name: 'Child’s name', firstName: 'First name', whoNote: 'He says it out loud. It stays on this device',
    about: 'What should he talk about?',
    how: 'Voice or video?', voice: 'Voice', video: 'Video', videoNote: 'Santa is a cartoon, and your child sees themselves in the corner. Nothing is recorded',
    when: 'When?', now: 'Now', in30s: 'In 30 seconds', in5m: 'In 5 minutes', in30m: 'In half an hour', in2h: 'In 2 hours',
    laterNote: 'Right on time while the app is open. If it is closed you get a notification, which can be a few minutes late',
    noVoice: 'This device has no voice for this language, so Santa’s words appear as text',
    ring: 'Ring now', plan: 'Plan the call',
    keepOpen: 'Keep the app open', keepOpenNote: 'Notifications are off, so Santa can only ring while the app is on the screen.',
    channel: 'Santa calls', // the name of this kind of notification in the device's settings
    calling: 'Santa is calling', tap: 'Tap to answer', // the notification
  },
  // ---- the call itself
  phone: {
    from: 'Call from', videoFrom: 'Video call from', // "Santa Claus" stands on the next line
    decline: 'Decline', answer: 'Answer', hangUp: 'Hang up', ended: 'Call ended', bye: 'Merry Christmas!',
    yourTurn: 'Your turn. Tap when you have answered',
  },
  /** What Santa says. He speaks to one child, girl or boy, warmly and in short sentences, because a voice reads this aloud. */
  topics: {
    hello: { label: 'Just to say hello', lines: [
      'Ho ho ho! Hello {name}, this is Santa, calling from the North Pole.',
      'It is very snowy here. The reindeer have icicles on their noses. How are you today?',
      'That is good to hear. Tell me, what are you looking forward to most this Christmas?',
      'What a lovely thing to look forward to. I have written it down in my big book.',
      'I must get back to the workshop now. Be good to each other. Merry Christmas, {name}!',
    ] },
    kind: { label: 'Well done for being kind', lines: [
      'Ho ho ho! Is that {name}? Santa here, with my reading glasses on.',
      'A letter landed on my desk this morning. It says you have been very kind lately. What did you do?',
      'Well now. That is exactly the sort of thing I like to read about.',
      'Kindness is the only thing that makes the sleigh go faster, you know. The reindeer can feel it.',
      'Thank you, {name}. Keep it up, and have a very merry Christmas!',
    ] },
    tidy: { label: 'Please tidy your room', lines: [
      'Ho ho ho! Hello {name}, it is Santa. I have a small problem and I need your help.',
      'When I come at night, it is dark, and I have very big boots. Are there any toys on your floor?',
      'Hmm. Last year I stepped on a toy brick. I said ouch so loudly that Rudolph fell over.',
      'Could you tidy up before bedtime, so I have a safe place to walk?',
      'Thank you, {name}. My feet thank you too. Merry Christmas!',
    ] },
    bedtime: { label: 'Time for bed', lines: [
      'Hello {name}, this is Santa. I am whispering, because the elves are already asleep.',
      'It is getting late. Have you brushed your teeth?',
      'Good. Now find your cosiest spot, and pull the blanket right up to your chin.',
      'I can only land the sleigh when everyone in the house is fast asleep.',
      'Good night, {name}. Sweet dreams. Merry Christmas.',
    ] },
    brave: { label: 'You can be brave', lines: [
      'Ho ho ho! Hello {name}, it is Santa. I heard you have something big coming up.',
      'Shall I tell you a secret? I am a little nervous every single Christmas Eve.',
      'Do you know what I do? I take one slow breath in, and one slow breath out. Try it with me.',
      'There. Being brave only means doing the thing while your tummy still tickles.',
      'You can do it, {name}. All of us at the North Pole are cheering for you!',
    ] },
  },

  chat: {
    hello: 'Ho ho ho, {name}! I have my tea and five minutes to spare. What would you like to know?',
    writing: 'Santa is writing', write: 'Write to Santa', question: 'Your question', send: 'Send',
    fallback: 'My glasses have steamed up and I could not quite read that one. Try asking about the reindeer, the elves or the chimney.',
    /**
     * The first entry with a matching word wins, so a worried child is answered before anything else. `words` are lower-case
     * beginnings of words: "cookie" also finds "cookies". A space at the end means the whole word and nothing longer.
     * `ask` is a question the child can tap, and its own words have to find this entry.
     */
    answers: [
      { words: ['sad ', 'lonely', 'scared', 'afraid', 'frighten', 'hurt', 'cry ', 'crying', 'miss ', 'missing '], reply: 'I am sorry you feel that way, {name}. Please tell a grown-up you trust about it today. They will want to know, and they can give you a proper hug.' },
      { words: ['real ', 'exist', 'believe '], reply: 'You are talking to me, {name}, and the kindness is real every time. That is the part that matters most to me.' },
      { words: ['rudolph', 'red nose'], reply: 'Rudolph is at the front, as always. His nose shines brightest in fog, or when somebody leaves him carrots.' },
      { ask: 'What do the reindeer eat?', words: ['reindeer', 'dasher', 'dancer', 'prancer', 'vixen', 'comet', 'cupid', 'donner', 'blitzen'], reply: 'Moss, hay and a lot of carrots. Rudolph picks out the crunchy ones and leaves the rest for Vixen.' },
      { ask: 'How do you fit down the chimney?', words: ['chimney', 'fireplace', 'get in '], reply: 'I breathe in, think thin thoughts, and wiggle. If there is no chimney, I have a magic key that opens one door, once a year.' },
      { ask: 'Am I on the nice list?', words: ['nice list', 'naughty', 'been good', 'been bad'], reply: 'The list stays open until Christmas Eve, {name}. One kind thing today always counts. You can look yourself up in the nice list.' },
      { ask: 'What do the elves do all year?', words: ['elf ', 'elves ', 'workshop'], reply: 'They build from January to November. In December they wrap. On 26 December they sleep for eleven hours, and nobody is allowed to hum.' },
      { ask: 'Which cookies do you like best?', words: ['cookie', 'biscuit', 'milk ', 'snack', 'mince ', 'eat ', 'food ', 'hungry '], reply: 'Any cookie made by you. If you are asking for a friend, gingerbread. And a carrot for the team, please.' },
      { ask: 'How old are you?', words: ['how old', 'age ', 'birthday'], reply: 'I stopped counting after a few hundred. Mrs Claus bakes one cake and puts in as many candles as will fit.' },
      { ask: 'Who is Mrs Claus?', words: ['mrs ', 'wife ', 'married '], reply: 'She plans the route, checks the weather and fixes the sleigh. I mostly hold the reins and say ho ho ho.' },
      { words: ['present ', 'presents ', 'gift', 'toy', 'want ', 'wish', 'bring '], reply: 'Write it in a letter so it does not get lost under my desk. You will find paper under Make. One big wish and one wish for somebody else works very well.' },
      { words: ['when ', 'arrive', 'coming ', 'midnight', 'christmas eve'], reply: 'After midnight, once everyone is asleep. You can follow the sleigh on the map on Christmas Eve.' },
      { ask: 'What is it like at the North Pole?', words: ['north pole', 'where do you live', 'cold ', 'weather ', 'snow ', 'snowing '], reply: 'White, quiet, and it smells of cinnamon. In December the sun does not come up at all, so we hang lanterns everywhere.' },
      { words: ['thank'], reply: 'You are most welcome, {name}. Good manners travel all the way to the North Pole.' },
      { words: ['love you'], reply: 'That warmed my beard right through. Thank you, {name}.' },
      { words: ['bye ', 'goodbye', 'good night'], reply: 'Goodbye, {name}. Wrap up warm, and be kind to each other.' },
      { words: ['hello', 'hi ', 'hey ', 'good morning', 'good evening', 'good afternoon'], reply: 'Ho ho ho! Hello, {name}. Pull up a stool by the fire. What would you like to know?' },
    ] as { ask?: string; words: string[]; reply: string }[],
  },

  niceList: {
    title: 'The nice list', who: 'Whose name shall we look for?', name: 'Your name', firstName: 'First name',
    what: 'What did you do today?', look: 'Look me up',
    nice: 'Nice list', nearly: 'Nearly on the nice list',
    result: (n: number) => `${n} good things today. Santa has underlined your name.`, // 2 to 6
    oneMore: 'One more good deed will do it.',
    deeds: [
      'I shared something I wanted to keep',
      'I helped without being asked',
      'I said sorry and meant it',
      'I was kind to someone who was left out',
      'I said thank you today',
      'I brushed my teeth',
    ],
    ideas: [
      'Make somebody a drawing.',
      'Ask a grown-up if you can help with one job.',
      'Let someone else go first today.',
      'Tell someone why you like them.',
    ],
  },

  // ---- the sleigh on the map
  tracker: {
    title: 'Follow the sleigh', practice: 'Practice flight',
    mapHome: 'Map. Santa is at the North Pole', mapTo: (stop: string) => `Map. Santa is heading for ${stop}`, home: 'home',
    atPole: 'Santa is at the North Pole', next: (stop: string) => `Next stop, ${stop}`, heading: 'Heading home',
    left: (stop: string) => `Just left ${stop}`, tookOff: 'Just took off',
    visited: 'Stops visited', of: (n: number, all: number) => `${n} of ${all}`,
    near: (stop: string) => `Near you (${stop})`,
    prev: 'Previous stop', pause: 'Pause', play: 'Play', forward: 'Next stop', now: 'Back to now', watch: 'Watch a practice flight',
  },
  /** Santa's stops, in this order. Use the names children in your language know. */
  stops: [
    'Kiritimati', 'Auckland', 'Suva', 'Sydney', 'Melbourne', 'Brisbane', 'Tokyo', 'Seoul', 'Manila', 'Perth', 'Singapore',
    'Jakarta', 'Bangkok', 'Dhaka', 'Kolkata', 'Delhi', 'Lahore', 'Karachi', 'Dubai', 'Riyadh', 'Nairobi', 'Istanbul',
    'Rovaniemi', 'Athens', 'Cairo', 'Cape Town', 'Lagos', 'Rome', 'Berlin', 'Paris', 'Madrid', 'London', 'Dublin',
    'Reykjavik', 'Accra', 'Praia', 'Nuuk', 'Rio de Janeiro', 'Buenos Aires', 'Caracas', 'Halifax', 'New York', 'Toronto',
    'Miami', 'Lima', 'Guatemala City', 'Mexico City', 'Chicago', 'Denver', 'Vancouver', 'Los Angeles', 'Anchorage', 'Honolulu',
  ],

  ttt: {
    easy: 'Easy', medium: 'Medium', hard: 'Hard', you: 'You',
    again: 'Play again', restart: 'Start over',
    won: 'You beat Santa', lost: 'Santa got this one', draw: 'Nobody wins this time', yourTurn: 'Your turn', thinking: 'Santa is thinking',
    // a square read aloud for blind players: row 0 to 2 from the top, column 0 to 2 from the left
    square: (row: number, col: number) => `${['top', 'middle', 'bottom'][row]} ${['left', 'centre', 'right'][col]}`,
    empty: 'empty',
  },

  quiz: {
    question: (n: number, of: number) => `Question ${n} of ${of}`, next: 'Next question', score: 'See your score', again: 'Play again',
    result: (n: number, of: number) => `${n} out of ${of}`,
    all: 'Every single one. Santa would like you on his team', most: 'The elves are impressed', few: 'Now you know eight new things about Christmas',
    right: 'That is right', answer: (a: string) => `The answer: ${a}`,
    isRight: (a: string) => `${a}, correct answer`, isWrong: (a: string) => `${a}, not this one`, // read aloud
    /** The first answer is the right one. The screen shuffles them. */
    list: [
      { q: 'Which reindeer has a red nose?', a: ['Rudolph', 'Comet', 'Blitzen'], why: 'He first appeared in a 1939 storybook by Robert L. May.' },
      { q: 'How many reindeer pull the sleigh, counting Rudolph?', a: ['Nine', 'Seven', 'Twelve'], why: 'Eight from the old poem, plus Rudolph.' },
      { q: 'Which country gives London the tree in Trafalgar Square?', a: ['Norway', 'Canada', 'Germany'], why: 'Oslo has sent one every year since 1947.' },
      { q: 'How many points does a snowflake usually have?', a: ['Six', 'Five', 'Eight'], why: 'Water freezes into a six-sided crystal.' },
      { q: 'What hides inside a Christmas cracker?', a: ['A paper crown and a joke', 'A candle', 'A carrot'], why: 'A London sweet-maker came up with crackers in the 1840s.' },
      { q: 'In “The Twelve Days of Christmas”, what sits in the pear tree?', a: ['A partridge', 'A turtle dove', 'A swan'], why: 'The partridge arrives on day one.' },
      { q: 'Who stole Christmas in the book by Dr. Seuss?', a: ['The Grinch', 'Scrooge', 'Jack Frost'], why: 'He gives it all back at the end.' },
      { q: 'Where do many people eat fried chicken at Christmas?', a: ['Japan', 'Norway', 'Peru'], why: 'It has been a popular Christmas meal there since the 1970s.' },
      { q: 'What is Frosty the Snowman’s nose in the song?', a: ['A button', 'A carrot', 'A cherry'], why: 'The song gives him a corncob pipe and a button nose.' },
      { q: 'What season is it in Australia at Christmas?', a: ['Summer', 'Winter', 'Spring'], why: 'South of the equator the seasons are the other way round.' },
      { q: 'Which plant do people kiss under?', a: ['Mistletoe', 'Holly', 'Ivy'], why: 'Mistletoe grows up in the branches of other trees.' },
      { q: 'Which flower is called the Christmas star in many countries?', a: ['Poinsettia', 'Tulip', 'Rose'], why: 'It comes from Mexico, and the red parts are leaves.' },
      { q: 'What colour are a reindeer’s eyes in winter?', a: ['Blue', 'Gold', 'Green'], why: 'They change from gold to blue to see better in the dark.' },
      { q: 'Which town in Finland calls itself Santa’s official home?', a: ['Rovaniemi', 'Helsinki', 'Turku'], why: 'It sits almost on the Arctic Circle.' },
      { q: 'What do children in the Netherlands put out for Sinterklaas?', a: ['A shoe', 'A hat', 'A spoon'], why: 'Often with a carrot in it for his horse.' },
      { q: 'What is 26 December called in Britain?', a: ['Boxing Day', 'Bonfire Day', 'Pancake Day'], why: 'The name probably comes from the boxes once given to workers.' },
      { q: 'Which ballet has a Sugar Plum Fairy?', a: ['The Nutcracker', 'Swan Lake', 'Cinderella'], why: 'Tchaikovsky’s ballet opened in 1892.' },
      { q: 'What do reindeer lose and grow again every year?', a: ['Their antlers', 'Their tails', 'Their hooves'], why: 'Females usually keep theirs through the winter.' },
      { q: 'Which song starts with “Dashing through the snow”?', a: ['Jingle Bells', 'Silent Night', 'Deck the Halls'], why: 'It was published in 1857 as “One Horse Open Sleigh”.' },
      { q: 'Who is Bob Cratchit’s boss in “A Christmas Carol”?', a: ['Ebenezer Scrooge', 'Jacob Marley', 'Tiny Tim'], why: 'After a night with the ghosts, he becomes a much better one.' },
    ],
  },

  stories: {
    read: 'Let Santa read it', stop: 'Stop reading',
    /** Read aloud at bedtime. One string is one paragraph. */
    list: [
      { title: 'The smallest lantern', note: 'A storm, and one tiny yellow dot', text: [
        'At the edge of the North Pole, past the workshop and past the reindeer barn, there was a post with a lantern on it. It was the smallest lantern in the village.',
        'All the other lanterns had important jobs. One lit the sleigh. One lit the kitchen. One lit the long table where the elves wrapped presents. The smallest lantern lit nothing but snow.',
        'On Christmas Eve a storm came down from the mountains. The wind blew so hard that one by one the big lanterns went out. The sleigh lantern. The kitchen lantern. The long table lantern. Puff, puff, puff.',
        'High above, Santa looked down and saw only white. No village. No barn. No way home.',
        'Then Rudolph snorted. Far below, behind the post where the wind could not quite reach, was one tiny yellow dot.',
        '“There,” said Santa. “That is home.”',
        'They came down softly, right beside the post. Santa took off his glove and warmed the little glass with his hand.',
        'Every year since then, before the sleigh leaves, somebody walks out past the barn to light the smallest lantern first.',
      ] },
      { title: 'One red mitten', note: 'Nadia had two until Tuesday', text: [
        'Nadia had two red mittens until Tuesday. On Wednesday she had one.',
        'She looked under the bench at the bus stop. She looked in the hood of her coat. She even looked in the fridge, because you never know.',
        'On Thursday it snowed, so she wore the one mitten and kept the other hand in her pocket.',
        'That afternoon she saw a boy at the bus stop. He had no mittens at all, and he was blowing on his fingers.',
        'Nadia thought about it for a whole minute. Then she gave him the red mitten. “Take turns,” she said. “Left hand, then right hand. It works.”',
        'On Friday there was a parcel on her step. No name on it, only a stamp with a tiny sleigh.',
        'Inside were three red mittens, and a note in very curly writing. It said, “One to replace the one you lost. One to replace the one you gave. And one spare, because I know how it goes.”',
      ] },
      { title: 'The elf who could not wrap', note: 'Lumpy corners, and a good idea', text: [
        'Pim was a careful elf, a cheerful elf, and the worst wrapper in the workshop.',
        'His corners were lumpy. His ribbons came undone. Once he wrapped a teapot and it still looked exactly like a teapot, only cross.',
        '“Never mind,” said the other elves, kindly, and they gave him the job of sweeping up the scraps.',
        'Pim swept up red scraps and gold scraps and scraps with little trees on them. It seemed a shame to throw them out. So every night he glued a few together.',
        'On the last night before Christmas, the paper ran out. There was one present left on the long table, and it was the biggest one of all.',
        'Everybody looked at the empty roll. Pim went quietly to his cupboard and came back with a sheet as wide as a sail, made of a thousand tiny pieces.',
        'It took six elves to fold it. The corners were lumpy. The ribbon came undone twice. It was the most beautiful present anyone had ever seen.',
        'Now there is a second job in the workshop. It is called Pim, and it is the best one.',
      ] },
      { title: 'The letter with no address', note: 'How does the post find its way?', text: [
        'The North Pole post office opens at six. At one minute past, a letter fell through the slot with nothing on the front at all.',
        'No name. No street. Only a smudge that might have been jam.',
        'The postmaster, a very old puffin, turned it over three times. “We cannot deliver a letter to nobody,” she said, and opened it.',
        'It said, “Dear anyone. I am fine. I just wanted to check that somebody is there.”',
        'The puffin sat down. Then she took out her best pen and wrote, “Dear you. Somebody is.”',
        'She did not know where to send it, so she made a hundred copies and put one in every mailbag going everywhere.',
        'That is why, if you look carefully at the bottom of a Christmas card, under all the names, there is sometimes a little smudge that looks like jam.',
      ] },
    ],
  },

  wishes: {
    copy: 'Copy', copied: 'Copied', share: 'Share',
    /** Lines for cards. Translate the warmth and the joke, not the words. At most about 60 letters each. */
    groups: [
      { label: 'Family', lines: [
        'Home is wherever we burn the cookies together.',
        'Same table, same jokes, best day of the year.',
        'All I wanted was everyone in one room.',
        'May your day be loud, warm and full of leftovers.',
        'From our messy house to yours, Merry Christmas.',
        'Thank you for every year you made feel like magic.',
      ] },
      { label: 'Friends', lines: [
        'You are the good part of every year.',
        'May your lights untangle on the first try.',
        'Wishing you naps, snacks and no early alarms.',
        'Another year of you. Best present going.',
        'Merry Christmas from your favourite troublemaker.',
        'Save me a seat and the last mince pie.',
      ] },
      { label: 'Far away', lines: [
        'The miles are long, but the hug is on its way.',
        'Same stars over your house tonight. Wave.',
        'We kept your stocking up.',
        'Next year, same sofa.',
        'Missing you today, and saving you a plate.',
      ] },
      { label: 'New Year', lines: [
        'Here is to small good days, and plenty of them.',
        'New calendar, same lovely people.',
        'May the new year be gentle with you.',
        'Slow mornings, good news, warm feet. Happy New Year.',
      ] },
    ],
  },

  wallpapers: {
    one: (n: number) => `Wallpaper ${n}`, preview: 'Wallpaper preview', working: 'Working', set: 'Set as wallpaper',
    failed: 'That did not work', // also when saving or sharing fails
  },

  // ---- making a card. The tool names at the bottom are one short word each
  editor: {
    failed: 'This design could not be opened.', goBack: 'Go back', opening: 'Opening the design',
    start: 'With love from all of us', // already written on a new card
    leave: 'Leave without saving?', leaveNote: 'Your changes will be lost.', keepEditing: 'Keep editing', leaveYes: 'Leave',
    cameraOff: 'The camera is switched off', cameraOffNote: 'Allow the camera for this app in your device’s settings, or choose a photo instead.',
    badPhoto: 'That photo did not open', badPhotoNote: 'Please try a different one.',
    needPhoto: 'Add a photo first', needPhotoNote: 'This design has an opening for one.', notNow: 'Not now', choose: 'Choose a photo',
    notSaved: 'The card was not saved', notSavedNote: 'Your device may be out of space. Nothing on the card has been lost, so you can try again.',
    save: 'Save', saving: 'Saving',
    letter: 'Letter', photoCard: 'Photo card', card: 'Card',
    tools: { photo: 'Photo', letter: 'Letter', message: 'Message', filter: 'Filter', stickers: 'Stickers', text: 'Text', design: 'Design' },
    canvas: 'Your card', canvasSelected: 'Your card. A decoration is selected',
    move: { left: 'Move left', right: 'Move right', up: 'Move up', down: 'Move down' },
    edit: 'Edit text', smaller: 'Smaller', larger: 'Larger', turnLeft: 'Turn left', turnRight: 'Turn right', mirror: 'Mirror',
    front: 'Bring to front', remove: 'Remove', done: 'Done with this', otherPhoto: 'Choose another photo', takePhoto: 'Take a photo',
    packs: { decor: 'Decorations', words: 'Words', dress: 'Dress up', fun: 'Fun' }, // kinds of stickers; "dress" is hats and beards
    sticker: (pack: string, n: number) => `${pack}, sticker ${n}`,
    design: (n: number) => `Design ${n}`,
    filters: { none: 'Original', fire: 'Fireside', frost: 'Frost', rosy: 'Rosy', album: 'Album', cocoa: 'Cocoa', coal: 'Coal', bright: 'Bright' },
  },
  // ---- writing on a card
  sheet: {
    letter: 'Your letter', message: 'Your message', text: 'Text', // titles
    close: 'Close without changes', done: 'Done', write: 'Write here', lettering: 'Lettering', ink: 'Ink', from: 'Start from',
    toSanta: 'A letter to Santa', fromSanta: 'A reply from Santa',
    inks: { navy: 'Navy', white: 'White', red: 'Red', green: 'Green', gold: 'Gold', blue: 'Blue', brown: 'Brown' },
  },
  /** The child finishes the first one by hand, so keep the gaps and the blank lines (\n\n). */
  letters: {
    toSanta: 'Dear Santa,\n\nMy name is {name} and I live in {town}.\n\nThis year I have been \n\nFor Christmas I would love \n\nAnd for somebody else I wish \n\nSay hello to the reindeer from me.\n\nLove, {name}',
    fromSanta: 'Dear {name},\n\nYour letter arrived at the North Pole this morning, a little frosty at the corners. I read it twice.\n\nThe elves are busy, the reindeer are practising their landings, and {town} is marked on my map with a red pin.\n\nLook after each other, and leave the porch light on.\n\nWith love,\nSanta',
  },

  // ---- a saved card
  view: {
    deleted: 'This one has been deleted.', ready: 'Ready to post', picture: 'Your saved picture',
    delete: 'Delete', deleteAsk: 'Delete this?', deleteNote: 'It will be gone from this app. Copies in your gallery stay.', keep: 'Keep it',
    noAccess: 'No access to your photos', noAccessNote: 'Allow it for this app in your device’s settings.',
    send: 'Send it', gallery: 'Save to gallery', inGallery: 'In your gallery', wallpaper: 'Wallpaper',
  },

  settings: {
    title: 'Settings', language: 'Language',
    name: 'Child’s name', firstName: 'First name', town: 'Home town', townHint: 'Town or city', note: 'Used on calls, in chat and in letters. It never leaves this device',
    voice: 'Santa’s voice', voiceNote: 'Santa speaks with your device’s own reading voice, so he sounds a little different on each one. If you hear nothing, turn up the media volume.',
    hear: 'Hear him', sample: 'Ho ho ho! Hello {name}, this is Santa.',
    parents: 'For parents',
    parentsNote: 'Everything Santa says on calls and in chat was written in advance. Nobody is on the other end, and nothing your child types, says or photographs is sent anywhere. Pictures leave the device only when you share them.',
    adsNote: 'The app shows a few ads from Google. They are set to suit children and are not chosen from your child’s interests. To send an ad, Google receives details about the device, such as its internet address. A full-screen ad never interrupts a call.',
    thanks: 'Thanks to', thanksNote: 'Tabler Icons, MIT licence. Map shapes by Natural Earth, public domain. Lettering from Google Fonts, SIL Open Font Licence.',
    version: (v: string) => `Version ${v}`,
  },
};
export type Text = typeof en;
