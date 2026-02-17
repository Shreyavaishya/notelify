const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It is not enough to be busy; so are the ants. The question is: what are we busy about?", author: "Henry David Thoreau" },
  { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
  { text: "Small steps every day lead to big changes over time.", author: "Unknown" },
  { text: "Breathe. You're doing the best you can.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Be gentle with yourself. You're doing the best you can.", author: "Unknown" },
  { text: "Happiness is not something readymade. It comes from your own actions.", author: "Dalai Lama" },
  { text: "The present moment is the only moment available to us, and it is the door to all moments.", author: "Thich Nhat Hanh" },
];

export function getQuote(): { text: string; author: string } {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return QUOTES[dayOfYear % QUOTES.length];
}
