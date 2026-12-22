import { Fragment } from 'react';
import { HERO_FOUNDATIONS } from '../data/programData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-16 border-b border-[#DDD0C3] bg-[#F5EFEA]">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="min-w-0 flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-xs font-semibold leading-relaxed tracking-[0.14em] text-[#7A5E48]">
              PARTNER IN THINKING
              <span className="hidden sm:inline"> · </span>
              <br className="sm:hidden" />
              청소년 자기주도 코칭·멘토링
            </p>

            <h1 className="text-[clamp(1.25rem,5.7vw,1.75rem)] font-bold leading-[1.34] tracking-tight text-[#2C241E] break-keep sm:text-[clamp(1.75rem,3vw,2.65rem)]">
              주어진 길이 아니라
              <br />
              스스로 길을 만들어갈 수 있도록
              <br />
              함께 하는 생각 파트너
            </h1>

            <p className="mt-6 max-w-xl text-[15.5px] leading-[1.85] text-[#4E4137] break-keep sm:text-[16.5px]">
              정체성이 세워지는 시기, 내가 누구이고 어떻게 살아갈지
              <br className="hidden sm:inline" /> 그려가는 자기주도 코칭·멘토링.
            </p>
          </div>

          {/* Right Media Column */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0">
              <EditorialImage
                src="/src/assets/images/hero_coaching_space_1797428720560.jpg"
                alt="따뜻한 자연광이 들어오는 스튜디오 책상에서 노트를 펼치고 생각을 정리하는 모습"
                aspectClass="aspect-[16/10]"
                className="border-[#D8C9BA] bg-[#EAE0D5]"
                fallbackTitle="PARTNER IN THINKING 스튜디오"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 2-Column Core Pillar Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#D8C9BA] pt-10 md:grid-cols-2 md:gap-12">
          {HERO_FOUNDATIONS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-xs font-semibold tracking-[0.08em] text-[#7A5E48]">
                {item.label}
              </span>
              <span className="mt-2 text-lg font-bold leading-snug text-[#2C241E]">
                {item.value}
              </span>
              <p className="mt-2 text-sm leading-[1.7] text-[#5E4F44] break-keep">
                {item.detailLines.map((line, idx) => (
                  <Fragment key={line}>
                    {idx > 0 && (
                      <>
                        <span className="md:hidden"> </span>
                        <br className="hidden md:inline" />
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
    </section>
  );
}
