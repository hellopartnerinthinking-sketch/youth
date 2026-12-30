import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_LIST } from '../data/programData';
import { RevealBlock } from './RevealBlock';

const DEFAULT_OPEN_FAQ_IDS = ['faq-reluctant', 'faq-confidential'];

export function FaqSection() {
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(DEFAULT_OPEN_FAQ_IDS);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-[#DDD0C3] bg-[#EAE0D5]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                FAQ · 자주 묻는 질문
              </p>
              <h2 className="mt-2.5 text-balance text-2xl font-bold leading-snug text-[#2C241E] sm:text-[28px]">
                부모님과 청소년이
                <br />
                신청 전 가장 궁금해하시는 점
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-[#5E4F44]">
                진행 방식과 회차 구성, 비밀 보장 원칙에 대해 자주 묻는 질문을 정리했습니다.
                청소년의 개별 상황에 대한 더 자세한 안내는 아래 상담 문의를 통해 확인하실 수 있습니다.
              </p>
            </div>

            <div className="min-w-0 divide-y divide-[#D8C9BA] rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] lg:col-span-8">
              {FAQ_LIST.map((item) => {
                const isOpen = openFaqIds.includes(item.id);
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#EAE0D5]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C6F56]"
                    >
                      <div className="pr-2">
                        <span className="block text-xs font-medium text-[#7A5E48]">
                          {item.category}
                        </span>
                        <span className="mt-1 block text-base font-bold text-[#2C241E]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#7A5E48] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2C241E]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E6DACD] bg-[#F5EFEA]/70 px-6 py-5">
                        <p className="text-sm leading-[1.8] text-[#4E4137] break-keep sm:text-[15px]">
                          {item.answer}
                        </p>
                        {item.exceptionNote && (
                          <div className="mt-4 border-t border-[#DFD2C4] pt-3.5">
                            <p className="text-xs font-semibold text-[#2C241E]">
                              {item.exceptionNote.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-[1.75] text-[#4E4137] break-keep">
                              {item.exceptionNote.body}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
