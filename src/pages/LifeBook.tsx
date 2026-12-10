import { useCallback } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { SlideLayout } from "../components/SlideLayout";
import { SlideTitle } from "../components/SlideTitle";
import { ChapterSlide } from "../components/ChapterSlide";
import { TableOfContentsSlide } from "../components/TableOfContentsSlide";
import { QuestionSlide } from "../components/QuestionSlide";
import { SlideDeck } from "../components/SlideDeck";
import { SlideSubtitle, SlideDate } from "../components/Typography";
import { LIFE_QUESTIONS } from "../constants/lifeQuestions";

/** Slide presentation for "사람은 무엇으로 사는가". */
export function LifeBook() {
  const navigate = useNavigate({ from: "/life" });
  const search = useSearch({ from: "/life" });
  const currentSlide = Number.isFinite(search.slide) ? search.slide : 0;

  const slides = [
    <SlideLayout key="cover" variant="beige">
      <SlideTitle>
        도토리{"\n"}독서모임
      </SlideTitle>
      <SlideSubtitle>사람은 무엇으로 사는가</SlideSubtitle>
      <SlideDate>2026년 12월 10일 (목) 16:00 ~</SlideDate>
    </SlideLayout>,
    <TableOfContentsSlide
      key="toc"
      items={[
        "1. 근황토크",
        "2. 질문",
        "3. 마무리",
      ]}
    />,
    <ChapterSlide key="ch1" title="근황토크" chapterNumber="01" />,
    <ChapterSlide key="ch2" title="질문" chapterNumber="02" />,
    ...LIFE_QUESTIONS.map((question, idx) => (
      <QuestionSlide key={`q-${idx + 1}`} number={idx + 1} question={question} />
    )),
    <ChapterSlide key="ch3" title="마무리" chapterNumber="03" />,
    <SlideLayout key="end" variant="beige">
      <SlideTitle>감사합니다</SlideTitle>
    </SlideLayout>,
  ];

  const totalSlides = slides.length;
  const clampedSlide = Math.min(Math.max(currentSlide, 0), totalSlides - 1);

  const nextSlide = useCallback(
    () => navigate({ search: { slide: Math.min(clampedSlide + 1, totalSlides - 1) } }),
    [navigate, clampedSlide, totalSlides],
  );
  const prevSlide = useCallback(
    () => navigate({ search: { slide: Math.max(clampedSlide - 1, 0) } }),
    [navigate, clampedSlide],
  );
  const exitDeck = useCallback(() => navigate({ to: "/" }), [navigate]);

  return (
    <SlideDeck
      title="사람은 무엇으로 사는가"
      currentSlide={clampedSlide}
      totalSlides={totalSlides}
      onPrev={prevSlide}
      onNext={nextSlide}
      onExit={exitDeck}
    >
      {slides[clampedSlide]}
    </SlideDeck>
  );
}
