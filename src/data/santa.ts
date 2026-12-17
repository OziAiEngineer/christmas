/** Everything Santa says on the phone and in chat. {name} and {town} are filled in. Original text. */
export type TopicId = 'hello' | 'kind' | 'tidy' | 'bedtime' | 'brave';

export const TOPICS: { id: TopicId; label: string; lines: string[] }[] = [
  { id: 'hello', label: 'Just to say hello', lines: [
    'Ho ho ho! Hello {name}, this is Santa, calling from the North Pole.',
    'It is very snowy here. The reindeer have icicles on their noses. How are you today?',
    'That is good to hear. Tell me, what are you looking forward to most this Christmas?',
    'What a lovely thing to look forward to. I have written it down in my big book.',
    'I must get back to the workshop now. Be good to each other. Merry Christmas, {name}!',
  ] },
  { id: 'kind', label: 'Well done for being kind', lines: [
    'Ho ho ho! Is that {name}? Santa here, with my reading glasses on.',
    'A letter landed on my desk this morning. It says you have been very kind lately. What did you do?',
    'Well now. That is exactly the sort of thing I like to read about.',
    'Kindness is the only thing that makes the sleigh go faster, you know. The reindeer can feel it.',
    'Thank you, {name}. Keep it up, and have a very merry Christmas!',
  ] },
  { id: 'tidy', label: 'Please tidy your room', lines: [
    'Ho ho ho! Hello {name}, it is Santa. I have a small problem and I need your help.',
    'When I come at night, it is dark, and I have very big boots. Are there any toys on your floor?',
    'Hmm. Last year I stepped on a toy brick. I said ouch so loudly that Rudolph fell over.',
    'Could you tidy up before bedtime, so I have a safe place to walk?',
    'Thank you, {name}. My feet thank you too. Merry Christmas!',
  ] },
  { id: 'bedtime', label: 'Time for bed', lines: [
    'Hello {name}, this is Santa. I am whispering, because the elves are already asleep.',
    'It is getting late. Have you brushed your teeth?',
    'Good. Now find your cosiest spot, and pull the blanket right up to your chin.',
    'I can only land the sleigh when everyone in the house is fast asleep.',
    'Good night, {name}. Sweet dreams. Merry Christmas.',
  ] },
  { id: 'brave', label: 'You can be brave', lines: [
    'Ho ho ho! Hello {name}, it is Santa. I heard you have something big coming up.',
    'Shall I tell you a secret? I am a little nervous every single Christmas Eve.',
    'Do you know what I do? I take one slow breath in, and one slow breath out. Try it with me.',
    'There. Being brave only means doing the thing while your tummy still tickles.',
    'You can do it, {name}. All of us at the North Pole are cheering for you!',
  ] },
];

/** The first entry whose words match wins, so a worried child is answered before anything else. */
export const CHAT: { ask?: string; words: RegExp; reply: string }[] = [
  { words: /\b(sad|lonely|scared|afraid|frightened|hurts?|hurting|cry|crying|miss)\b/i, reply: 'I am sorry you feel that way, {name}. Please tell a grown-up you trust about it today. They will want to know, and they can give you a proper hug.' },
  { words: /\b(real|exist|believe)\b/i, reply: 'You are talking to me, {name}, and the kindness is real every time. That is the part that matters most to me.' },
  { words: /rudolph|red nose/i, reply: 'Rudolph is at the front, as always. His nose shines brightest in fog, or when somebody leaves him carrots.' },
  { ask: 'What do the reindeer eat?', words: /reindeer|dasher|dancer|prancer|vixen|comet|cupid|donner|blitzen/i, reply: 'Moss, hay and a lot of carrots. Rudolph picks out the crunchy ones and leaves the rest for Vixen.' },
  { ask: 'How do you fit down the chimney?', words: /chimney|fireplace|get in\b/i, reply: 'I breathe in, think thin thoughts, and wiggle. If there is no chimney, I have a magic key that opens one door, once a year.' },
  { ask: 'Am I on the nice list?', words: /nice list|naughty|been (good|bad)/i, reply: 'The list stays open until Christmas Eve, {name}. One kind thing today always counts. You can look yourself up in the nice list.' },
  { ask: 'What do the elves do all year?', words: /\b(elf|elves|workshop)\b/i, reply: 'They build from January to November. In December they wrap. On 26 December they sleep for eleven hours, and nobody is allowed to hum.' },
  { ask: 'Which cookies do you like best?', words: /\b(cookies?|biscuits?|milk|snacks?|mince|eat|food|hungry)\b/i, reply: 'Any cookie made by you. If you are asking for a friend, gingerbread. And a carrot for the team, please.' },
  { ask: 'How old are you?', words: /how old|\bage\b|birthday/i, reply: 'I stopped counting after a few hundred. Mrs Claus bakes one cake and puts in as many candles as will fit.' },
  { ask: 'Who is Mrs Claus?', words: /\b(mrs|wife|married)\b/i, reply: 'She plans the route, checks the weather and fixes the sleigh. I mostly hold the reins and say ho ho ho.' },
  { words: /\b(presents?|gifts?|toys?|want|wish|bring)\b/i, reply: 'Write it in a letter so it does not get lost under my desk. You will find paper under Make. One big wish and one wish for somebody else works very well.' },
  { words: /\b(when|arrive|coming|midnight|christmas eve)\b/i, reply: 'After midnight, once everyone is asleep. You can follow the sleigh on the map on Christmas Eve.' },
  { ask: 'What is it like at the North Pole?', words: /north pole|where do you live|\b(cold|weather|snow|snowing)\b/i, reply: 'White, quiet, and it smells of cinnamon. In December the sun does not come up at all, so we hang lanterns everywhere.' },
  { words: /thank/i, reply: 'You are most welcome, {name}. Good manners travel all the way to the North Pole.' },
  { words: /love you/i, reply: 'That warmed my beard right through. Thank you, {name}.' },
  { words: /\bbye\b|goodbye|good night/i, reply: 'Goodbye, {name}. Wrap up warm, and be kind to each other.' },
  { words: /\b(hello|hi|hey)\b|good (morning|evening|afternoon)/i, reply: 'Ho ho ho! Hello, {name}. Pull up a stool by the fire. What would you like to know?' },
];
export const CHAT_FALLBACK = 'My glasses have steamed up and I could not quite read that one. Try asking about the reindeer, the elves or the chimney.';
export const answer = (text: string) => CHAT.find((c) => c.words.test(text))?.reply ?? CHAT_FALLBACK;

export const GOOD_DEEDS = [
  'I shared something I wanted to keep',
  'I helped without being asked',
  'I said sorry and meant it',
  'I was kind to someone who was left out',
  'I said thank you today',
  'I brushed my teeth',
];
export const STILL_TO_DO = [
  'Make somebody a drawing.',
  'Ask a grown-up if you can help with one job.',
  'Let someone else go first today.',
  'Tell someone why you like them.',
];

export const LETTERS = {
  toSanta:
    'Dear Santa,\n\nMy name is {name} and I live in {town}.\n\nThis year I have been \n\nFor Christmas I would love \n\nAnd for somebody else I wish \n\nSay hello to the reindeer from me.\n\nLove, {name}',
  fromSanta:
    'Dear {name},\n\nYour letter arrived at the North Pole this morning, a little frosty at the corners. I read it twice.\n\nThe elves are busy, the reindeer are practising their landings, and {town} is marked on my map with a red pin.\n\nLook after each other, and leave the porch light on.\n\nWith love,\nSanta',
};

/** Letters leave a line to fill in by hand instead of guessing. */
export const fillLetter = (text: string, p: { name: string; town: string }) =>
  fill(text, { name: p.name.trim() || '..........', town: p.town.trim() || '..........' });

export const fill = (text: string, p: { name: string; town: string }) =>
  text.replaceAll('{name}', p.name.trim() || 'my friend').replaceAll('{town}', p.town.trim() || 'your town');
