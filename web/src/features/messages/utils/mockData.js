// utils/mockData.js
// Temporary mock data. Replace with real API calls later.
//
// CONVERSATION SHAPE (what your backend should eventually return per convo):
// {
//   id: string,
//   otherUser: { id, name, initials, isOnline },
//   hasOngoingLoan: boolean,
//   isUnread: boolean,       // true = there are messages the current user hasn't read
//   messages: Message[],
// }
//
// MESSAGE SHAPE:
// {
//   id: string | number,
//   sender: string,          // user id, e.g. "you" or "alex"
//   text: string,
//   ts: number,              // unix ms timestamp
//   status: "sent" | "pending" | "failed",
//   attachment?: {           // optional — only on the first message of a new convo
//     title: string,
//     subtitle: string,
//     meta: string,
//   }
// }

const now = Date.now();
const H = 3600000;
const D = 86400000;

export const YOU = { id: "you", name: "You", initials: "YO" };

export const MOCK_CONVERSATIONS = [
  {
    id: "alex",
    otherUser: { id: "alex", name: "Alex Rivera", initials: "AR", isOnline: true },
    hasOngoingLoan: false,
    isUnread: false,
    messages: [
      { id: 1, sender: "alex", text: "Hey! Did you catch the game last night?", ts: now - 2*D - 2*H, status: "sent" },
      { id: 2, sender: "alex", text: "It was insane in the final quarter 😅", ts: now - 2*D - 2*H + 30000, status: "sent" },
      { id: 3, sender: "you",  text: "No way, I totally missed it! Who won?", ts: now - 2*D - 1.5*H, status: "sent" },
      { id: 4, sender: "alex", text: "Lakers pulled it back at the last second", ts: now - 2*D - 1.5*H + 10000, status: "sent" },
      { id: 5, sender: "you",  text: "That's wild", ts: now - 2*D - 1.5*H + 60000, status: "sent" },
      { id: 6, sender: "you",  text: "I need to watch the replay", ts: now - 2*D - 1.5*H + 90000, status: "sent" },
      { id: 7, sender: "alex", text: "Definitely worth it", ts: now - 25*60*1000, status: "sent" },
      { id: 8, sender: "alex", text: "We should watch together next time", ts: now - 23*60*1000, status: "sent" },
      { id: 9, sender: "you",  text: "For sure! I'm down for that", ts: now - 20*60*1000, status: "sent" },
      { id: 10, sender: "you", text: "Let me know when the next big game is", ts: now - 19*60*1000, status: "sent" },
      { id: 11, sender: "alex", text: "Will do 👍", ts: now - 5*60*1000, status: "sent" },
    ],
  },
  {
    id: "jamie",
    otherUser: { id: "jamie", name: "Jamie Chen", initials: "JC", isOnline: false },
    hasOngoingLoan: true,
    loanDetails: { loanAmount: "5000.00", loanTerm: 6, dueDate: "June 1, 2026", status: "active" },
    // loanDetails: { amount: "5000.00", dueDate: "June 1, 2026", status: "active" },
    isUnread: false,
    messages: [
      { id: 1, sender: "you",   text: "Hey Jamie, are you free this weekend?", ts: now - D - 3*H, status: "sent" },
      { id: 2, sender: "jamie", text: "Yeah! What's up?", ts: now - D - 2.5*H, status: "sent" },
      { id: 3, sender: "jamie", text: "Thinking of doing something fun", ts: now - D - 2.5*H + 15000, status: "sent" },
      { id: 4, sender: "you",   text: "We could go hiking or maybe catch a movie?", ts: now - D - 2*H, status: "sent" },
      { id: 5, sender: "you",   text: "There's that new sci-fi one everyone's talking about", ts: now - D - 2*H + 20000, status: "sent" },
      { id: 6, sender: "jamie", text: "Oh the one with the time travel plot?", ts: now - D - 1*H, status: "sent" },
      { id: 7, sender: "jamie", text: "I've been wanting to see that", ts: now - D - 1*H + 10000, status: "sent" },
      { id: 8, sender: "jamie", text: "Saturday works for me!", ts: now - D - 1*H + 25000, status: "sent" },
      { id: 9, sender: "you",   text: "Saturday it is then 🎬", ts: now - 45*60*1000, status: "sent" },
    ],
  },
  {
    id: "morgan",
    otherUser: { id: "morgan", name: "Morgan Blake", initials: "MB", isOnline: false },
    hasOngoingLoan: false,
    isUnread: false,
    messages: [
      { id: 1,  sender: "morgan", text: "Can you review the design doc I sent?", ts: now - 5*H, status: "sent" },
      { id: 2,  sender: "you",    text: "Sure, just give me a bit", ts: now - 4.5*H, status: "sent" },
      { id: 3,  sender: "you",    text: "Looks really good overall!", ts: now - 3*H, status: "sent" },
      { id: 4,  sender: "you",    text: "Just left a few comments on the spacing section", ts: now - 3*H + 20000, status: "sent" },
      { id: 5,  sender: "you",    text: "And one question on the color system", ts: now - 3*H + 40000, status: "sent" },
      { id: 6,  sender: "morgan", text: "Oh great, thanks for looking at it!", ts: now - 2.5*H, status: "sent" },
      { id: 7,  sender: "morgan", text: "I'll check the comments now", ts: now - 2.5*H + 12000, status: "sent" },
      { id: 8,  sender: "you",    text: "No rush!", ts: now - 30*60*1000, status: "sent" },
      { id: 9,  sender: "morgan", text: "Updated the spacing, makes way more sense now", ts: now - 10*60*1000, status: "sent" },
      { id: 10, sender: "morgan", text: "And I explained the color system in a comment", ts: now - 10*60*1000 + 15000, status: "sent" },
      { id: 11, sender: "morgan", text: "Let me know if it still doesn't make sense!", ts: now - 10*60*1000 + 28000, status: "sent" },
    ],
  },
];