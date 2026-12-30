import {
  ACADEMIC_LIST,
  CREDENTIAL_GROUPS,
} from '../data/programData';
import { RevealBlock } from './RevealBlock';

export function AboutCredentialsSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#DDD0C3] bg-[#F5EFEA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title, Philosophy Quote & Attached Portrait */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#7A5E48]">
                CREDENTIALS
              </p>

              <blockquote className="font-editorial mt-5 text-[15px] leading-[1.9] text-[#3B3028] sm:text-base">
                “저는 정답을 알려주기 위해 이 자리에 있는 것이 아닙니다. 내가 누구인지, 무엇을 중요하게 여기며 살아가고 싶은지 스스로 묻기 시작하는 순간, 그 막막한 여정을 혼자 걷지 않도록 함께합니다. 청소년기의 ‘Thinking Partner’로서, 청소년이 스스로 방향을 세우고 오늘의 작은 행동으로 옮길 수 있는 명확한 시야를 찾도록 돕습니다.”
              </blockquote>

              <div className="mt-8 w-full max-w-[320px]">
                <div className="aspect-square w-full overflow-hidden rounded-2xl border border-[#D6C7B8] bg-[#EAE0D5]">
                  <img
                    src="/assets/aistudio/____________da75ab76.png"
                    alt="PARTNER IN THINKING 수석 Thinking Partner 프로필 사진"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#6E5C4E]">
                  PARTNER IN THINKING · 수석 Thinking Partner (1인 전담 진행)
                </p>
              </div>
            </div>

            {/* Right Column: Thin Vertical Divider + Reordered 3 Blocks */}
            <div className="min-w-0 space-y-10 lg:col-span-7 lg:border-l lg:border-[#D6C7B8] lg:pl-12">
              {/* Block 1: Headline + PROFESSIONAL EXPERIENCE */}
              <div>
                <h3 className="text-xl font-bold leading-snug text-[#2C241E] sm:text-2xl">
                  다양한 산업 현장과 학문을 잇는 23년의 통찰
                </h3>
                <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  PROFESSIONAL EXPERIENCE
                </p>
                <p className="mt-3 text-sm leading-[1.85] text-[#4E4137] break-keep sm:text-[15px]">
                  23년간 글로벌 기업 현장에서 브랜드와 전략을 이끌며, 정답이 없는 복잡한 문제를 스스로 정의하고 풀어 왔습니다. 수많은 사람의 성장을 가까이서 도운 그 경험을 바탕으로, 이제는 청소년들이 막연한 불안 대신 스스로의 기준을 세우고 현실적인 시야를 넓힐 수 있도록 돕는 Thinking Partner로 함께합니다.
                </p>
                <p className="mt-3.5 text-sm leading-[1.85] text-[#4E4137] break-keep sm:text-[15px]">
                  <strong className="font-semibold text-[#2C241E]">
                    PARTNER IN THINKING은 외부 강사나 코치를 배정하지 않고, 수석 Thinking Partner가 사전 소통부터 정규 8회, 사후 소통까지 전 과정을 1인으로 직접 전담합니다.
                  </strong>{' '}
                  한 명의 청소년을 처음부터 끝까지 같은 시선과 기록으로 살피기 때문에 코치 변경에 따른 맥락 단절이나 품질 편차 없이 일관된 호흡과 책임감으로 함께합니다.
                </p>
              </div>

              {/* Block 2: ACADEMIC BACKGROUND (Clean Line/List Format) */}
              <div className="border-t border-[#D6C7B8] pt-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  ACADEMIC BACKGROUND
                </p>

                <ul className="mt-4 space-y-2">
                  {ACADEMIC_LIST.map((item) => (
                    <li
                      key={item.institution}
                      className="flex flex-col justify-center gap-0.5 py-0.5 sm:flex-row sm:items-baseline sm:justify-start sm:gap-6"
                    >
                      <span className="w-40 shrink-0 text-sm font-bold text-[#2C241E]">
                        {item.institution}
                      </span>
                      {item.detail && (
                        <span className="text-sm leading-relaxed text-[#5E4F44]">
                          {item.detail}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Block 3: CERTIFICATION & DIAGNOSTIC TOOLS */}
              <div className="border-t border-[#D6C7B8] pt-9">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  CERTIFICATION &amp; DIAGNOSTIC TOOLS
                </p>

                <div className="mt-5 divide-y divide-[#E4D8CC]">
                  {CREDENTIAL_GROUPS.map((group) => (
                    <div key={group.title} className="py-4 first:pt-0 last:pb-0">
                      <span className="text-xs font-semibold text-[#7A5E48]">
                        {group.category}
                      </span>
                      <p className="mt-1 text-base font-bold text-[#2C241E]">{group.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5E4F44]">
                        {group.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
