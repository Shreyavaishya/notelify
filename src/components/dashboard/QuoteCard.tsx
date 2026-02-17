import { getQuote } from "@/lib/quotes";

export function QuoteCard() {
  const quote = getQuote();

  return (
    <div className="glass rounded-xl p-6 text-center space-y-2">
      <p className="text-muted-foreground italic leading-relaxed">"{quote.text}"</p>
      <p className="text-xs text-muted-foreground/50">— {quote.author}</p>
    </div>
  );
}
