import { Fragment, useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import {
  PARENT_COMMUNICATION_STEPS,
  PARENT_EMPATHY_ITEMS,
  PROGRAM_DELIVERABLES,
  PROGRAM_OPTIONS,
  REFUND_POLICY_ITEMS,
  UNIFIED_PROGRAM_STAGES,
} from '../data/programData';
import { RevealBlock } from './RevealBlock';

export function ParentProcessSection() {
  const [isRefundOpen, setIsRefundOpen] = useState(false);

  return (
    <section className="border-b border-[#DDD0C3] bg-[#EAE0D5]/45 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part 1: Why Now Section */}
        <RevealBlock>
          <div id="why-now" className="scroll-mt-24">
            <div className="max-w-5xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                WHY NOW · 자기 주도 성장
              </p>
              <h2 className="mt-2.5 text-[clamp(1.45rem,2.45vw,2.05rem)] font-bold leading-[1.4] tracking-tight text-[#2C241E] break-keep">
                쏟아지는 정보와 주어진 답이 넘치는 시대일수록
                <br />
                더 많은 외부 자극이 아닌 &lsquo;스스로 생각하고 선택하는 힘&rsquo;이 필요합니다.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#4E4137] break-keep sm:text-base">
                AI 시대에는 과거의 정답표가 더 이상 답을 주지 않습니다. 지식은 누구나 쉽게 얻지만, 스스로 묻고 판단하는 힘은 저절로 자라지 않기 때문입니다.
                <br className="hidden lg:inline" />
                <span className="lg:hidden"> </span>
                학년이 올라가고 속도가 빨라지기 전에, 자신의 생각을 꺼내 방향을 정해보는 경험이 지금 필요합니다.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {PARENT_EMPATHY_ITEMS.map((item) => (
                <article
                  key={item.index}
                  className="flex h-full flex-col rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] p-6 sm:p-7"
                >
                  <div className="lg:min-h-[72px]">
                    <span className="text-xs font-semibold text-[#7A5E48] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#2C241E]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center rounded-lg bg-[#EAE0D5]/70 p-4 lg:h-[138px]">
                    <p className="font-editorial text-sm leading-[1.75] text-[#2C241E]">
                      {item.teenQuote}
                    </p>
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-[1.75] text-[#5E4F44]">
                    {item.context}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* Part 2: 4-Stage Coaching & Mentoring Program */}
        <RevealBlock className="mt-20">
          <div id="program" className="scroll-mt-24 border-t border-[#D8C9BA] pt-16">
            <div className="min-w-0 max-w-full">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                1:1 COACHING &amp; MENTORING PROGRAM
              </p>
              <h3 className="mt-2.5 text-[clamp(1.18rem,4.9vw,1.5rem)] font-bold leading-[1.4] tracking-tight text-[#2C241E] break-keep sm:text-[28px]">
                내면의 중심이 서지 않으면,
                <br />
                어떤 공부도 끝까지 이어지지 않습니다.
              </h3>
              <p className="mt-3.5 max-w-full text-[14.5px] font-semibold leading-[1.7] text-[#2C241E] break-keep sm:text-base lg:whitespace-nowrap">
                8회 세션으로 흔들리지 않는 기준을 세워, 스스로 버티고 해내는 힘을 만듭니다.
              </p>
              <p className="mt-2.5 max-w-4xl text-sm leading-[1.8] text-[#4E4137] break-keep sm:text-[15px]">
                학년·학기 전환기나 시험 직후처럼 리셋이 필요한 시점에 특히 잘 맞습니다. 단기간의 내신 점수 급등이나 문제 풀이 관리가 목적이라면 이 프로그램은 맞지 않으며, 스스로 기준을 세우고 끝까지 버티며 나아갈 힘을 키우고 싶을 때 적합합니다.
              </p>

              <div className="mt-5 flex max-w-full flex-col gap-1 border-t border-[#D8C9BA]/80 pt-3.5 text-[13px] leading-relaxed text-[#6E5C4E] break-keep">
                <span className="font-medium text-[#5E4F44]">
                  청소년 1:1 8회 + 학부모 소통 세션 2회(시작 전·종료 후) · 회당 50분 · 첫 세션 시작일로부터 3개월 유효 (서울·부산 대면 중심 · Step 01·02 대면 권장, Step 03·04 대면 선호 · 화상 협의 가능)
                </span>
                <span className="text-[#5E4F44]">
                  모든 과정은 수석 Thinking Partner 1인 전담으로 진행되어, 코치 변경에 따른 맥락 단절이나 품질 편차가 없습니다.
                </span>
                <span className="mt-0.5 text-[12.5px] leading-[1.7] text-[#6E5C4E]">
                  단계별 회차는 참고용이며 청소년의 상태와 속도에 맞춰 유연하게 진행됩니다.
                  <br className="hidden lg:inline" />
                  <span className="lg:hidden"> </span>
                  8회 종료 후 추가 연계는 학생과 학부모의 합의에 따라 목표 확장이나 점검이 필요한 경우에만 별도로 논의합니다.
                </span>
              </div>
            </div>

            {/* 4-Stage Journey Cards */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
              {UNIFIED_PROGRAM_STAGES.map((stage) => (
                <article
                  key={stage.step}
                  className="flex h-full flex-col rounded-xl border border-[#CFC0B0] bg-[#FAF6F2] p-6 shadow-[0_2px_12px_-4px_rgba(44,36,30,0.06)]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#EAE0D5] pb-3.5">
                    <span className="text-sm font-bold text-[#2C241E] tabular-nums whitespace-nowrap">
                      Step {stage.step}
                    </span>
                    <span className="text-xs font-semibold text-[#7A5E48] tabular-nums whitespace-nowrap">
                      {stage.referenceSessions}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col lg:min-h-[228px]">
                    <h4 className="text-[17px] font-bold leading-snug text-[#2C241E] break-keep">
                      {stage.title}
                    </h4>
                    <p className="mt-1.5 text-xs font-medium text-[#7A5E48] break-keep">
                      {stage.subtitle}
                    </p>
                    <p className="mt-3.5 text-sm leading-[1.7] text-[#4E4137] break-keep">
                      {stage.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#EAE0D5] pt-5">
                    {stage.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[13px] text-[#5E4F44]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5E48]" />
                        <span className="leading-relaxed break-keep">{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Core Deliverables (지금과 앞으로 남는 핵심 결과물) */}
            <div className="mt-7 rounded-xl border border-[#DDD0C3] bg-[#F5EFEA]/85 px-5 py-5 sm:px-7">
              <div className="flex flex-col justify-between gap-1 border-b border-[#DFD2C4] pb-3 sm:flex-row sm:items-baseline">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  과정을 마치며 남는 핵심 결과물
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                {PROGRAM_DELIVERABLES.map((item) => (
                  <div key={item.index} className="flex flex-col">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#7A5E48] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <h4 className="text-sm font-bold leading-snug text-[#2C241E] break-keep">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-1 pl-[22px] text-xs leading-relaxed text-[#5E4F44] break-keep">
                      {item.detailLines.map((line, idx) => (
                        <Fragment key={line}>
                          {idx > 0 && (
                            <>
                              <span className="lg:hidden"> </span>
                              <br className="hidden lg:inline" />
                            </>
                          )}
                          {line}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#DFD2C4] pt-4 text-xs leading-[1.75] text-[#5E4F44] break-keep">
                <p>
                  Step마다 쌓이는 전용 워크시트(Life Balance Wheel, 가치·강점 탐색, 중단기·실행 계획, 모니터링 시트 등)는 무단 복제 방지를 위해 홈페이지에 파일·이미지를 공개하지 않으며, &lsquo;시작 전 · 학부모 사전 소통 세션&rsquo;에서 실제 사용하는 양식과 구성을 직접 보여드립니다.
                </p>
                <p>
                  누적 아카이브는 진로 탐색, 선택 과목 고민, 자기소개·면접의 기준을 정리하는 원재료로 활용되며, 입시 결과·성적 보장이나 대필·컨설팅 과정은 아닙니다.{' '}
                  또한 청소년의 심리적 안전과 신뢰 보호를 위해 대화 원문·세부 기록은 비공개가 원칙이며, 초기 신뢰 형성 세션 이후에는 합의된 범위 내 코치 정리 요약만 학부모와 공유됩니다.
                </p>
              </div>
            </div>

            {/* Parent Communication & Guidance Strip */}
            <div className="mt-5 rounded-xl border border-[#DDD0C3] bg-[#FAF6F2]/80 px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  학부모 소통 및 진행 안내
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4E4137] break-keep">
                  청소년의 심리적 안전과 신뢰를 지키면서, 가정 내에서도 같은 방향을 바라볼 수 있도록 아래의 소통 과정을 함께 진행합니다.
                  <br className="hidden lg:inline" />
                  <span className="lg:hidden"> </span>
                  코칭은 아이의 변화를 만드는 시간이며, 사전·사후 소통 세션은 그 변화가 가정에서도 이어지도록 방향을 맞추는 자리입니다.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E4D8CC] pt-4 md:grid-cols-3 md:gap-5">
                {PARENT_COMMUNICATION_STEPS.map((step) => (
                  <div key={step.title} className="flex flex-col">
                    <h4 className="text-[13.5px] font-bold leading-snug text-[#2C241E] break-keep">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed tracking-[-0.015em] text-[#5E4F44] break-keep">
                      {step.descriptionLines.map((line, idx) => (
                        <Fragment key={line}>
                          {idx > 0 && (
                            <>
                              <span className="lg:hidden"> </span>
                              <br className="hidden lg:inline" />
                            </>
                          )}
                          {line}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tuition Info Box */}
            <div className="mt-5 rounded-xl border border-[#DDD0C3] bg-[#F5EFEA]/90 px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                수강료 안내 (VAT 포함)
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                <div className="flex flex-col rounded-lg border border-[#C8B7A6] bg-[#FAF6F2] p-5">
                  <h4 className="text-[15.5px] font-bold leading-snug text-[#2C241E] tabular-nums break-keep sm:text-base">
                    정규 8회 과정 &mdash; 1,320,000원
                  </h4>
                  <p className="mt-2 text-xs leading-[1.75] text-[#4E4137] break-keep sm:text-[13px]">
                    청소년 1:1 코칭·멘토링 8회(1인 전담, 회당 50분) + 학부모 소통 세션 2회(사전·사후, 활동지·기록지 구성 확인 포함) + 중간 방향 요약 이메일 + Step 01~04 누적 아카이브(진로·과목 선택·자기소개 원재료)
                  </p>
                </div>

                <div className="flex flex-col rounded-lg border border-[#DDD0C3] bg-[#FAF6F2]/70 p-5">
                  <h4 className="text-[15px] font-bold leading-snug text-[#2C241E] tabular-nums break-keep">
                    먼저 경험해 보는 1회 체험 &mdash; 150,000원
                  </h4>
                  <p className="mt-2 text-xs leading-[1.75] text-[#5E4F44] break-keep sm:text-[13px]">
                    별도의 진단이나 결과물을 제공하기보다, 정규 과정 시작 전 아이와 코치의 대화 적합성을 확인하는 단회 세션입니다. (체험 후 정규 8회 등록 시 체험비 150,000원을 제외한 1,170,000원으로 결제 진행)
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-1 border-t border-[#DFD2C4] pt-3.5 text-xs leading-relaxed text-[#6E5C4E] break-keep">
                <p>결제 방법: 카드 결제 및 계좌이체 (현금영수증 발행 가능)</p>
                <p>※ 모든 과정은 1회 50분 기준, 코치 교체 없는 1인 전담 진행입니다.</p>
              </div>
            </div>

            {/* Refund Policy Accordion (default collapsed) */}
            <div className="mt-3 overflow-hidden rounded-xl border border-[#DDD0C3] bg-[#FAF6F2]/75">
              <button
                type="button"
                onClick={() => setIsRefundOpen((prev) => !prev)}
                aria-expanded={isRefundOpen}
                aria-controls="refund-policy-panel"
                className="flex w-full flex-col items-start justify-between gap-2.5 px-5 py-4 text-left transition-colors hover:bg-[#F5EFEA]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C6F56] sm:flex-row sm:items-center sm:gap-4 sm:px-7"
              >
                <span className="text-[13px] leading-relaxed text-[#4E4137] break-keep">
                  첫 세션 시작 전 취소 시 전액 환불되며, 중도 취소 시 단회 정상가 기준으로 진행 회차를 정산합니다.
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#7A5E48] whitespace-nowrap">
                  중도 취소 및 환불 기준 자세히 보기
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isRefundOpen ? 'rotate-180 text-[#2C241E]' : ''
                    }`}
                  />
                </span>
              </button>

              {isRefundOpen && (
                <div
                  id="refund-policy-panel"
                  className="border-t border-[#E4D8CC] bg-[#F5EFEA]/60 px-5 py-4 sm:px-7 sm:py-5"
                >
                  <ol className="space-y-2 text-xs leading-[1.75] text-[#4E4137] break-keep sm:text-[13px]">
                    {REFUND_POLICY_ITEMS.map((item, idx) => {
                      const matchIdx = item.highlight
                        ? item.text.indexOf(item.highlight)
                        : -1;
                      return (
                        <li key={item.text} className="flex items-start gap-2.5">
                          <span className="shrink-0 font-semibold text-[#7A5E48] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>
                            {item.highlight && matchIdx !== -1 ? (
                              <>
                                {item.text.slice(0, matchIdx)}
                                <strong className="font-bold text-[#2C241E] tabular-nums underline decoration-[#8C6F56]/45 decoration-1 underline-offset-[3px]">
                                  {item.highlight}
                                </strong>
                                {item.text.slice(matchIdx + item.highlight.length)}
                              </>
                            ) : (
                              item.text
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </div>

            {/* Quiet Text/Line Options (필요 시 선택) */}
            <div className="mt-7 border-t border-[#D8C9BA] pt-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                    옵션 (필요 시 선택)
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5E4F44]">
                    정규 4단계 과정과 별도로 필요에 따라 선택하실 수 있습니다.
                  </p>
                </div>

                <div className="divide-y divide-[#DFD2C4] lg:col-span-8">
                  {PROGRAM_OPTIONS.map((opt) => (
                    <div
                      key={opt.title}
                      className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="w-full shrink-0 text-sm font-bold text-[#2C241E] break-keep sm:w-56">
                        {opt.title}
                      </span>
                      <p className="text-sm leading-relaxed text-[#5E4F44] break-keep">
                        {opt.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Independent Section Bottom CTA */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#D8C9BA] pt-6 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-base font-bold leading-relaxed text-[#2C241E] break-keep">
                  ‘조금 더 지켜보자’며 미루기보다, 작은 대화가 필요해 보이는 지금이 가장 가볍게 시작하기 좋은 때입니다.
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#5E4F44] break-keep">
                  등록 권유가 아닌 20분 사전 대화로 현재 시점의 적합성을 먼저 점검하며, 홈페이지에 공개하지 않는 활동지·기록지 구성과 소통 경계도 사전 소통 과정에서 직접 안내해 드립니다.
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2C241E] px-6 py-3 text-sm font-semibold text-[#FAF6F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#43372E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE0D5]"
              >
                사전 대화 신청하기
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
