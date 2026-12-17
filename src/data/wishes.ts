/** Original lines, free to use on cards. */
export const WISHES = {
  Family: [
    'Home is wherever we burn the cookies together.',
    'Same table, same jokes, best day of the year.',
    'All I wanted was everyone in one room.',
    'May your day be loud, warm and full of leftovers.',
    'From our messy house to yours, Merry Christmas.',
    'Thank you for every year you made feel like magic.',
  ],
  Friends: [
    'You are the good part of every year.',
    'May your lights untangle on the first try.',
    'Wishing you naps, snacks and no early alarms.',
    'Another year of you. Best present going.',
    'Merry Christmas from your favourite troublemaker.',
    'Save me a seat and the last mince pie.',
  ],
  'Far away': [
    'The miles are long, but the hug is on its way.',
    'Same stars over your house tonight. Wave.',
    'We kept your stocking up.',
    'Next year, same sofa.',
    'Missing you today, and saving you a plate.',
  ],
  'New Year': [
    'Here is to small good days, and plenty of them.',
    'New calendar, same lovely people.',
    'May the new year be gentle with you.',
    'Slow mornings, good news, warm feet. Happy New Year.',
  ],
} as const;
export const ALL_WISHES: string[] = Object.values(WISHES).flat();
