import { SlideLayout } from "./SlideLayout";

interface QuestionSlideProps {
  number: number;
  question: string;
  variant?: "beige" | "dark";
}

/** Displays a single discussion question on a full slide. */
export function QuestionSlide({ number, question, variant = "dark" }: QuestionSlideProps) {
  const isDark = variant === "dark";

  return (
    <SlideLayout variant={variant}>
      <div className="flex flex-col justify-start h-full max-w-5xl pt-20">
        <span
          className={`text-xl font-extrabold tracking-[0.2em] uppercase mb-8 shrink-0 ${
            isDark ? "text-white/40" : "text-black/40"
          }`}
        >
          QUESTION {String(number).padStart(2, "0")}
        </span>
        <h2 className="text-[52px] font-extrabold leading-[1.4] tracking-[-1.5px] break-keep">
          {question}
        </h2>
      </div>
    </SlideLayout>
  );
}
