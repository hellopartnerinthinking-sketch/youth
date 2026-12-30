import { FormEvent, useEffect, useState } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { TeenKeywordCard } from '../data/programData';
import { db, handleFirestoreError, INQUIRY_CONSTRAINTS, OperationType } from '../lib/firebase';
import { RevealBlock } from './RevealBlock';

interface ContactSectionProps {
  selectedCards: TeenKeywordCard[];
  onClearCards: () => void;
}

interface InquiryRecord {
  parentName: string;
  contact: string;
  studentAge: string;
  concern: string;
  preferredMethod: string;
  note: string;
  keywords: string[];
  submittedAt: string;
}

const AGE_OPTIONS = [
  '초등 5–6학년',
  '중학교 1학년',
  '중학교 2학년',
  '중학교 3학년',
  '고등학교 1학년',
  '고등학교 2–3학년',
  '학교 밖 · 대안교육 청소년',
];

const CONCERN_OPTIONS = [
  '미루기 · 무기력',
  '진로 · 방향성 막막함',
  '학업 스트레스 · 긴장 위축',
  '부모와의 소통 단절',
  '아직 잘 모르겠음 (상담 후 파악)',
];

const CONTACT_METHODS = [
  '전화 사전 상담',
  '이메일 답변',
];

const STORAGE_KEY = 'partner_in_thinking_inquiry_v2';

export function ContactSection({ selectedCards, onClearCards }: ContactSectionProps) {
  const [parentName, setParentName] = useState('');
  const [contact, setContact] = useState('');
  const [studentAge, setStudentAge] = useState('중학교 2학년');
  const [concern, setConcern] = useState(CONCERN_OPTIONS[0]);
  const [preferredMethod, setPreferredMethod] = useState('전화 사전 상담');
  const [note, setNote] = useState('');
  const [includeKeywords, setIncludeKeywords] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSubmitted(JSON.parse(raw) as InquiryRecord);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    if (selectedCards.length > 0) {
      setIncludeKeywords(true);
    }
  }, [selectedCards]);

  const validateContact = (value: string) => {
    const trimmed = value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digits = trimmed.replace(/\D/g, '');
    return emailRegex.test(trimmed) || (digits.length >= 9 && digits.length <= 12);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    const cleanParentName = parentName.trim().slice(0, INQUIRY_CONSTRAINTS.parentNameMax);
    const cleanContact = contact.trim().slice(0, INQUIRY_CONSTRAINTS.contactMax);
    const cleanStudentAge = studentAge.trim().slice(0, INQUIRY_CONSTRAINTS.studentAgeMax);
    const cleanConcern = concern.trim().slice(0, INQUIRY_CONSTRAINTS.concernMax);
    const cleanNote = note.trim().slice(0, INQUIRY_CONSTRAINTS.noteMax);
    const cleanKeywords = (includeKeywords ? selectedCards.map((c) => `#${c.keyword}`) : [])
      .slice(0, INQUIRY_CONSTRAINTS.keywordsMax)
      .map((k) => k.slice(0, INQUIRY_CONSTRAINTS.keywordItemMax));

    if (!cleanParentName) {
      setErrorMsg('보호자 성함을 입력해 주세요.');
      return;
    }

    if (!validateContact(cleanContact)) {
      setErrorMsg('연락 가능한 휴대폰 번호 또는 이메일 주소를 정확히 입력해 주세요.');
      return;
    }

    if (
      !INQUIRY_CONSTRAINTS.preferredMethods.includes(
        preferredMethod as (typeof INQUIRY_CONSTRAINTS.preferredMethods)[number],
      )
    ) {
      setErrorMsg('희망 상담 및 답변 방식을 선택해 주세요.');
      return;
    }

    setIsSubmitting(true);
    const inquiryRef = doc(collection(db, 'inquiries'));
    const path = `inquiries/${inquiryRef.id}`;

    try {
      await setDoc(inquiryRef, {
        parentName: cleanParentName,
        contact: cleanContact,
        studentAge: cleanStudentAge,
        concern: cleanConcern,
        preferredMethod,
        note: cleanNote,
        keywords: cleanKeywords,
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      setIsSubmitting(false);
      handleFirestoreError(error, OperationType.CREATE, path);
    }

    const record: InquiryRecord = {
      parentName: cleanParentName,
      contact: cleanContact,
      studentAge: cleanStudentAge,
      concern: cleanConcern,
      preferredMethod,
      note: cleanNote,
      keywords: cleanKeywords,
      submittedAt: new Date().toLocaleString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore
    }

    setIsSubmitting(false);
    setSubmitted(record);
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setErrorMsg('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[#FAF6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Warm Closing Column */}
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                CONTACT · 초기 상담 신청
              </p>
              <h2 className="mt-2.5 text-[clamp(1.18rem,4.9vw,1.55rem)] font-bold leading-[1.4] tracking-tight text-[#2C241E] break-keep sm:text-[clamp(1.55rem,2.3vw,2.05rem)]">
                청소년이 스스로 길을 묻기 시작할 때,
                <br />
                믿을 수 있는 파트너로 함께합니다.
              </h2>
              <p className="mt-4 text-sm leading-[1.85] text-[#4E4137] break-keep sm:text-base">
                8회 과정을 바로 결정하지 않으셔도 괜찮습니다. 20분 사전 대화는 등록을 권하는 자리가 아니라,
                현재 청소년에게 코칭이 적합한 시점인지 점검하고 진행 방식과 소통 경계를 함께 안내하는 자리입니다.
                서울·부산 대면 중심의 진행 방식과 1회 체험 여부를 부담 없이 살펴보세요.
              </p>

              <div className="mt-8 divide-y divide-[#DFD2C4] border-y border-[#DFD2C4]">
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#7A5E48]">사전 대화 및 문의</p>
                  <p className="mt-1 text-sm text-[#2C241E]">
                    전화 또는 이메일로 진행됩니다.
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#7A5E48]">정규 코칭·멘토링 세션</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#4E4137] break-keep">
                    서울·부산 대면 중심(Step 01·02 대면 권장, Step 03·04 대면 선호 · 수석 Thinking Partner 1인 전담)
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-semibold text-[#7A5E48]">문의 메일</p>
                  <p className="mt-1 text-sm font-medium text-[#2C241E] tabular-nums">
                    hello.partnerinthinking@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* Right Parent Inquiry Form */}
            <div className="min-w-0 rounded-xl border border-[#D8C9BA] bg-[#F5EFEA] p-6 sm:p-7 lg:col-span-6">
              {submitted ? (
                <div className="py-2">
                  <div className="flex items-center gap-2.5 text-[#2C241E]">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#7A5E48]" />
                    <span className="text-sm font-bold">초기 상담 문의가 접수되었습니다</span>
                  </div>

                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#2C241E]">
                    {submitted.parentName}님, 소중한 이야기를 남겨주셔서 감사합니다.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E4137]">
                    선택하신 <strong>{submitted.preferredMethod}</strong> 방식으로 영업일 기준 24시간 이내에 정중히 답변 및 연락드리겠습니다.
                  </p>

                  <div className="mt-6 space-y-3 rounded-lg border border-[#D8C9BA] bg-[#FAF6F2] p-5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#EAE0D5] pb-2.5">
                      <span className="text-[#7A5E48]">접수 일시</span>
                      <span className="font-medium text-[#2C241E] tabular-nums">
                        {submitted.submittedAt}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#EAE0D5] pb-2.5">
                      <span className="text-[#7A5E48]">자녀 연령 · 학년</span>
                      <span className="font-medium text-[#2C241E]">{submitted.studentAge}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#EAE0D5] pb-2.5">
                      <span className="text-[#7A5E48]">주요 고민</span>
                      <span className="font-medium text-[#2C241E]">{submitted.concern}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-[#7A5E48]">연락처</span>
                      <span className="font-medium text-[#2C241E] tabular-nums">
                        {submitted.contact}
                      </span>
                    </div>
                    {submitted.keywords.length > 0 && (
                      <div className="mt-2 rounded-md bg-[#EAE0D5]/70 px-3.5 py-2.5 text-xs text-[#2C241E]">
                        청소년이 고른 탐색 키워드: <strong>{submitted.keywords.join(' · ')}</strong>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C5B3A3] bg-[#FAF6F2] px-4 py-2.5 text-sm font-medium text-[#2C241E] transition-colors hover:bg-[#EAE0D5]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    새로운 문의 남기기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {selectedCards.length > 0 && (
                    <div className="rounded-lg border border-[#C5B3A3] bg-[#FAF6F2] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <label className="flex cursor-pointer items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={includeKeywords}
                            onChange={(e) => setIncludeKeywords(e.target.checked)}
                            className="mt-1 h-4 w-4 rounded border-[#B8A594] accent-[#2C241E]"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#2C241E]">
                              청소년이 탐색 카드에서 고른 키워드 함께 전달하기
                            </span>
                            <span className="mt-0.5 block text-xs text-[#5E4F44]">
                              선택 키워드: {selectedCards.map((c) => `#${c.keyword}`).join(' · ')}
                            </span>
                          </div>
                        </label>
                        <button
                          type="button"
                          onClick={onClearCards}
                          className="text-xs font-medium text-[#7A5E48] underline hover:text-[#2C241E] whitespace-nowrap shrink-0"
                        >
                          선택 비우기
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guardian-name"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        보호자 성함 <span className="text-[#7A5E48]">*</span>
                      </label>
                      <input
                        id="guardian-name"
                        type="text"
                        maxLength={INQUIRY_CONSTRAINTS.parentNameMax}
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="예: 박서연"
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#2C241E] placeholder:text-[#9C8A7A] focus:border-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#8C6F56]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guardian-contact"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        연락처 (휴대폰 또는 이메일) <span className="text-[#7A5E48]">*</span>
                      </label>
                      <input
                        id="guardian-contact"
                        type="text"
                        maxLength={INQUIRY_CONSTRAINTS.contactMax}
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="010-0000-0000 또는 이메일"
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#2C241E] placeholder:text-[#9C8A7A] focus:border-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#8C6F56]/25"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="child-age"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        자녀 연령 · 학년
                      </label>
                      <select
                        id="child-age"
                        value={studentAge}
                        onChange={(e) => setStudentAge(e.target.value)}
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#2C241E] focus:border-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#8C6F56]/25"
                      >
                        {AGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="primary-concern"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        현재 가장 고민되는 부분
                      </label>
                      <select
                        id="primary-concern"
                        value={concern}
                        onChange={(e) => setConcern(e.target.value)}
                        className="mt-2 block min-h-[44px] w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#2C241E] focus:border-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#8C6F56]/25"
                      >
                        {CONCERN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#2C241E]">
                      희망 상담 및 답변 방식
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {CONTACT_METHODS.map((method) => {
                        const active = preferredMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPreferredMethod(method)}
                            className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] sm:text-sm ${
                              active
                                ? 'border-[#2C241E] bg-[#2C241E] text-[#FAF6F2]'
                                : 'border-[#CBBBA8] bg-[#FAF6F2] text-[#4E4137] hover:border-[#8C6F56]'
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="additional-note"
                      className="block text-sm font-semibold text-[#2C241E]"
                    >
                      남기고 싶은 이야기 (선택)
                    </label>
                    <textarea
                      id="additional-note"
                      rows={3}
                      maxLength={INQUIRY_CONSTRAINTS.noteMax}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="예: 청소년이 진로 이야기에 부담을 많이 느껴서, 우선 편안하게 마음을 열 수 있는 대화를 원합니다."
                      className="mt-2 block w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2.5 text-sm leading-relaxed text-[#2C241E] placeholder:text-[#9C8A7A] focus:border-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#8C6F56]/25"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#9E4736]/30 bg-[#FBECE8] px-4 py-3 text-sm font-medium text-[#7C2D1E]"
                    >
                      확인 필요: {errorMsg}
                    </div>
                  )}

                  <div className="pt-1">
                    <p className="mb-3 text-xs leading-[1.7] text-[#5E4F44] break-keep">
                      20분 사전 대화는 등록 권유 없이 적합성을 점검하는 자리이며, 실제 사용하는 양식과 구성·소통 경계는 사전 소통 과정에서 직접 확인하실 수 있습니다.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#2C241E] px-6 py-3.5 text-sm font-semibold text-[#FAF6F2] transition-colors duration-150 hover:bg-[#43372E] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFEA]"
                    >
                      {isSubmitting ? '접수 중입니다...' : '상담 및 답변 요청하기'}
                    </button>
                    <p className="mt-2.5 text-center text-[11px] leading-relaxed text-[#7A6859] break-keep sm:text-[11.5px]">
                      수석 Thinking Partner가 영업일 기준 24시간 내 직접 회신합니다 · 등록 강요 없으며 상담 안내 외 용도로 사용하지 않습니다.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
