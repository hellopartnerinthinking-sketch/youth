import { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { TEEN_EXPLORATION_CARDS, TeenKeywordCard } from '../data/programData';
import { RevealBlock } from './RevealBlock';

interface TeenExploreSectionProps {
  selectedCards: TeenKeywordCard[];
  onChangeSelectedCards: (cards: TeenKeywordCard[]) => void;
}

export function TeenExploreSection({
  selectedCards,
  onChangeSelectedCards,
}: TeenExploreSectionProps) {
  const [activePreviewId, setActivePreviewId] = useState<string>(TEEN_EXPLORATION_CARDS[0].id);

  const selectedIds = selectedCards.map((c) => c.id);

  const handleCardToggle = (card: TeenKeywordCard) => {
    setActivePreviewId(card.id);
    if (selectedIds.includes(card.id)) {
      const next = selectedCards.filter((c) => c.id !== card.id);
      onChangeSelectedCards(next);
    } else if (selectedCards.length >= 2) {
      onChangeSelectedCards([selectedCards[1], card]);
    } else {
      onChangeSelectedCards([...selectedCards, card]);
    }
  };

  const handleReset = () => {
    onChangeSelectedCards([]);
    setActivePreviewId(TEEN_EXPLORATION_CARDS[0].id);
  };

  const activeCard =
    selectedCards.find((c) => c.id === activePreviewId) ||
    selectedCards[selectedCards.length - 1] ||
    null;

  const handleMoveToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="explore"
      className="scroll-mt-20 border-b border-[#DDD0C3] bg-[#FAF6F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                EXPLORE · 나는 어떤 사람일까?
              </p>
              <h2 className="mt-2.5 text-balance text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-snug tracking-tight text-[#2C241E]">
                부담 없이 눌러보며 내 생각 키워드를 찾고,
                <br />
                부모와 대화의 실마리를 여는 가벼운 탐색 공간
              </h2>
              <p className="mt-4 text-base leading-[1.8] text-[#4E4137]">
                훈계나 잔소리, 공부하라는 압박을 주는 곳이 아니에요.
                맞고 틀리는 답 대신 내 속도와 생각을 그대로 존중받으며, 요즘 내 마음과 가까운 카드를 1~2개만 가볍게 눌러 부모님과도 대화를 열 수 있는 작은 실마리를 찾아보세요.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-[#6E5C4E] shrink-0">
              <span className="tabular-nums">선택된 카드 {selectedCards.length} / 2</span>
              {selectedCards.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D8C9BA] bg-white px-3 py-1.5 text-xs font-medium text-[#4E4137] transition-colors hover:bg-[#EAE0D5]/50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  다시 고르기
                </button>
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: 6 Interactive Exploration Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {TEEN_EXPLORATION_CARDS.map((card) => {
                const isSelected = selectedIds.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardToggle(card)}
                    aria-pressed={isSelected}
                    className={`group flex min-h-[128px] flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] ${
                      isSelected
                        ? 'border-[#2C241E] bg-[#2C241E] text-[#FAF6F2] shadow-sm'
                        : 'border-[#D8C9BA] bg-[#F5EFEA]/70 text-[#2C241E] hover:border-[#8C6F56] hover:bg-[#EAE0D5]/60'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-lg font-bold tracking-tight">
                        #{card.keyword}
                      </span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#FAF6F2] bg-[#FAF6F2] text-[#2C241E]'
                            : 'border-[#C5B3A3] bg-white/70 text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isSelected ? 'text-[#E5D8CC]' : 'text-[#5E4F44]'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Coach Question & Insight Panel */}
            <aside className="rounded-xl border border-[#D8C9BA] bg-[#F5EFEA] p-6 sm:p-8 lg:col-span-5">
              {activeCard ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8C9BA] pb-4">
                    <span className="text-xs font-semibold tracking-wide text-[#7A5E48]">
                      THINKING PARTNER NOTE
                    </span>
                    <div
                      role="tablist"
                      aria-label="선택된 탐색 키워드"
                      className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D8C9BA] bg-[#EAE0D5]/75 p-1"
                    >
                      {selectedCards.map((c) => {
                        const isActive = c.id === activeCard.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActivePreviewId(c.id)}
                            className={`rounded-md px-2.5 py-1 text-xs whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] ${
                              isActive
                                ? 'bg-[#2C241E] font-bold text-[#FAF6F2] shadow-sm'
                                : 'font-medium text-[#5E4F44] hover:bg-[#FAF6F2]/70 hover:text-[#2C241E]'
                            }`}
                          >
                            #{c.keyword}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold text-[#7A5E48]">Thinking Partner의 짧은 질문</p>
                    <h3 className="font-editorial mt-2 text-lg font-medium leading-[1.65] text-[#2C241E] sm:text-[19px]">
                      “{activeCard.coachQuestion}”
                    </h3>
                  </div>

                  <div className="mt-6 rounded-lg border border-[#D8C9BA] bg-[#FAF6F2] p-5">
                    <p className="text-xs font-semibold text-[#7A5E48]">한 줄 인사이트</p>
                    <p className="mt-2 text-sm leading-[1.75] text-[#2C241E]">
                      {activeCard.insight}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#D8C9BA] pt-5">
                    <p className="text-xs font-semibold text-[#7A5E48]">
                      오늘 바로 해볼 수 있는 가벼운 실험
                    </p>
                    <p className="mt-1.5 text-sm leading-[1.7] text-[#4E4137]">
                      {activeCard.weeklyExperiment}
                    </p>
                  </div>

                  <div className="mt-7 space-y-2.5">
                    <p className="text-center text-xs text-[#6E5C4E]">
                      선택된 키워드: {selectedCards.map((c) => `#${c.keyword}`).join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={handleMoveToContact}
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#2C241E] px-5 py-3 text-sm font-semibold text-[#FAF6F2] whitespace-nowrap transition-colors duration-150 hover:bg-[#43372E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56]"
                    >
                      선택한 키워드로 상담 문의하기
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-6">
                  <p className="text-xs font-semibold tracking-wide text-[#7A5E48]">
                    THINKING PARTNER NOTE
                  </p>
                  <h3 className="font-editorial mt-3 text-xl font-medium leading-snug text-[#2C241E]">
                    왼쪽 카드 중 요즘 가장 마음에 걸리거나
                    <br />
                    끌리는 키워드를 1~2개 눌러보세요
                  </h3>
                  <p className="mt-4 text-sm leading-[1.75] text-[#5E4F44]">
                    공부 잔소리나 평가 없이 내 생각을 편하게 꺼내 볼 수 있어요. 부모님과 나란히 앉아 눌러보아도 좋고, 혼자 먼저 고르며 대화를 시작할 실마리를 찾아도 좋습니다.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
