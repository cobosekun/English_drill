interface SentenceDisplayProps {
  sentence: string;
  translation: string;
}

export function SentenceDisplay({ sentence, translation }: SentenceDisplayProps) {
  const parts = sentence.split("_____");

  return (
    <div className="text-center">
      <p className="text-xl text-slate-800 font-medium leading-relaxed">
        {parts[0]}
        <span className="inline-block bg-blue-100 border-b-2 border-blue-500 px-3 py-0.5 mx-1 rounded text-blue-800 font-bold min-w-[80px]">
          ?
        </span>
        {parts[1]}
      </p>
      <p className="text-sm text-slate-500 mt-3 italic">{translation}</p>
    </div>
  );
}
