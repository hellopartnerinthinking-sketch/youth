import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { ArrowLeft, Check, LogIn, LogOut, Search, ShieldAlert, Trash2 } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  INQUIRY_CONSTRAINTS,
  InquiryStatus,
  OperationType,
} from '../lib/firebase';

interface AdminDashboardProps {
  onBackToHome: () => void;
}

interface FirestoreInquiry {
  id: string;
  parentName: string;
  contact: string;
  studentAge: string;
  concern: string;
  preferredMethod: string;
  note: string;
  keywords: string[];
  status: InquiryStatus;
  adminMemo?: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: '신규 접수',
  in_progress: '상담 진행 중',
  completed: '안내 완료',
};

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'border-[#8C6F56] bg-[#EAE0D5] text-[#2C241E]',
  in_progress: 'border-[#CBBBA8] bg-[#FAF6F2] text-[#7A5E48]',
  completed: 'border-[#DDD0C3] bg-[#F5EFEA] text-[#6E5C4E]',
};

function formatTimestamp(ts?: Timestamp | null): string {
  if (!ts) return '접수 시간 확인 중';
  try {
    return ts.toDate().toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '접수 시간 확인 중';
  }
}

export function AdminDashboard({ onBackToHome }: AdminDashboardProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [inquiries, setInquiries] = useState<FirestoreInquiry[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [memoDrafts, setMemoDrafts] = useState<Record<string, string>>({});
  const [savingMemoId, setSavingMemoId] = useState<string | null>(null);
  const [savedMemoId, setSavedMemoId] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setAuthError('');
    });
    return unsubscribe;
  }, []);

  const isAuthorizedAdmin = Boolean(
    authReady &&
      user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase(),
  );

  useEffect(() => {
    if (!authReady || !isAuthorizedAdmin) {
      setInquiries([]);
      return;
    }

    setIsLoadingData(true);
    const path = 'inquiries';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: FirestoreInquiry[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            parentName: String(data.parentName ?? ''),
            contact: String(data.contact ?? ''),
            studentAge: String(data.studentAge ?? ''),
            concern: String(data.concern ?? ''),
            preferredMethod: String(data.preferredMethod ?? ''),
            note: String(data.note ?? ''),
            keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
            status: (data.status as InquiryStatus) || 'new',
            adminMemo: typeof data.adminMemo === 'string' ? data.adminMemo : '',
            createdAt: (data.createdAt as Timestamp | null) ?? null,
            updatedAt: (data.updatedAt as Timestamp | null) ?? null,
          };
        });
        setInquiries(docs);
        setMemoDrafts((prev) => {
          const next = { ...prev };
          for (const item of docs) {
            if (next[item.id] === undefined) {
              next[item.id] = item.adminMemo ?? '';
            }
          }
          return next;
        });
        setIsLoadingData(false);
      },
      (error) => {
        setIsLoadingData(false);
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );

    return unsubscribe;
  }, [authReady, isAuthorizedAdmin]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    setIsLoggingIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      if (error instanceof Error && error.message.includes('popup-closed-by-user')) {
        setAuthError('로그인이 취소되었습니다. 다시 시도해 주세요.');
      } else {
        setAuthError('Google 로그인 중 문제가 발생했습니다. 팝업 차단을 확인 후 다시 시도해 주세요.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSwitchAccount = async () => {
    setAuthError('');
    setIsLoggingIn(true);
    try {
      await signOut(auth);
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('계정 전환 중 문제가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleStatusChange = async (inquiryId: string, nextStatus: InquiryStatus) => {
    if (!INQUIRY_CONSTRAINTS.statuses.includes(nextStatus)) return;
    setUpdatingStatusId(inquiryId);
    const path = `inquiries/${inquiryId}`;
    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleSaveMemo = async (inquiryId: string) => {
    const rawMemo = memoDrafts[inquiryId] ?? '';
    const trimmedMemo = rawMemo.trim().slice(0, INQUIRY_CONSTRAINTS.adminMemoMax);
    setSavingMemoId(inquiryId);
    const path = `inquiries/${inquiryId}`;
    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), {
        adminMemo: trimmedMemo,
        updatedAt: serverTimestamp(),
      });
      setMemoDrafts((prev) => ({ ...prev, [inquiryId]: trimmedMemo }));
      setSavedMemoId(inquiryId);
      setTimeout(() => {
        setSavedMemoId((current) => (current === inquiryId ? null : current));
      }, 2000);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setSavingMemoId(null);
    }
  };

  const handleDeleteInquiry = async (inquiryId: string) => {
    const path = `inquiries/${inquiryId}`;
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId));
      setConfirmDeleteId(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const counts = useMemo(() => {
    let newCount = 0;
    let progressCount = 0;
    let completedCount = 0;
    for (const item of inquiries) {
      if (item.status === 'new') newCount += 1;
      else if (item.status === 'in_progress') progressCount += 1;
      else if (item.status === 'completed') completedCount += 1;
    }
    return {
      total: inquiries.length,
      newCount,
      activeAndDone: progressCount + completedCount,
    };
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.parentName.toLowerCase().includes(q) ||
        item.contact.toLowerCase().includes(q) ||
        item.concern.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, searchTerm]);

  return (
    <div className="min-h-screen bg-[#F5EFEA] text-[#2C241E]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DDD0C3] bg-[#F5EFEA]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold tracking-[0.06em] text-[#2C241E] whitespace-nowrap">
              PARTNER IN THINKING
            </span>
            <span className="border-l border-[#D8C9BA] pl-3 text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
              ADMIN
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] px-3.5 py-2 text-xs font-medium text-[#4E4137] whitespace-nowrap transition-colors hover:bg-[#EAE0D5]"
              >
                <LogOut className="h-3.5 w-3.5" />
                로그아웃
              </button>
            )}
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2C241E] px-4 py-2 text-xs font-semibold text-[#FAF6F2] whitespace-nowrap transition-colors hover:bg-[#43372E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              홈페이지로 돌아가기
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {!authReady ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#D8C9BA] bg-[#FAF6F2] p-8 text-center">
            <p className="text-sm text-[#5E4F44]">인증 상태를 확인하고 있습니다...</p>
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#D8C9BA] bg-[#FAF6F2] p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
              ADMIN LOGIN · 상담 문의 관리
            </p>
            <h1 className="mt-2.5 text-2xl font-bold text-[#2C241E]">
              관리자 계정으로 로그인해 주세요
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4F44]">
              접수된 학부모 상담 문의는 개인정보 보호를 위해 승인된 관리자 계정(
              <strong className="text-[#2C241E]">{ADMIN_EMAIL}</strong>)으로 로그인한 경우에만
              조회 및 관리할 수 있습니다.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-[#9E4736]/30 bg-[#FBECE8] px-4 py-3 text-sm font-medium text-[#7C2D1E]"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={isLoggingIn}
              onClick={handleGoogleLogin}
              className="mt-7 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#2C241E] px-6 py-3 text-sm font-semibold text-[#FAF6F2] transition-colors hover:bg-[#43372E] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {isLoggingIn ? '로그인 창을 여는 중...' : `${ADMIN_EMAIL} Google 로그인`}
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#D8C9BA] bg-[#FAF6F2] p-8 sm:p-10">
            <div className="flex items-center gap-2.5 text-[#7C2D1E]">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <span className="text-xs font-semibold tracking-[0.12em]">ACCESS RESTRICTED</span>
            </div>
            <h1 className="mt-3 text-xl font-bold text-[#2C241E]">
              관리자 권한이 없는 계정입니다
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4F44]">
              현재 로그인된 계정은 <strong className="text-[#2C241E]">{user.email}</strong>
              입니다. 문의 내역 열람 및 관리는{' '}
              <strong className="text-[#2C241E]">{ADMIN_EMAIL}</strong> 계정으로만 허용됩니다.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-[#9E4736]/30 bg-[#FBECE8] px-4 py-3 text-sm font-medium text-[#7C2D1E]"
              >
                {authError}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={isLoggingIn}
                onClick={handleSwitchAccount}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2C241E] px-5 py-2.5 text-sm font-semibold text-[#FAF6F2] transition-colors hover:bg-[#43372E] disabled:opacity-60"
              >
                <LogIn className="h-4 w-4" />
                {ADMIN_EMAIL}으로 전환
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBBBA8] bg-[#F5EFEA] px-5 py-2.5 text-sm font-medium text-[#4E4137] transition-colors hover:bg-[#EAE0D5]"
              >
                로그아웃
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Dashboard Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8C9BA] pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A5E48]">
                  CONSULTATION INQUIRIES · {user.email}
                </p>
                <h1 className="mt-2 text-2xl font-bold text-[#2C241E] sm:text-[28px]">
                  상담 문의 접수 현황
                </h1>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] px-4 py-3">
                  <p className="text-[11px] font-semibold text-[#7A5E48]">전체 문의</p>
                  <p className="mt-1 text-xl font-bold text-[#2C241E] tabular-nums">
                    {counts.total}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] px-4 py-3">
                  <p className="text-[11px] font-semibold text-[#7A5E48]">신규 접수</p>
                  <p className="mt-1 text-xl font-bold text-[#2C241E] tabular-nums">
                    {counts.newCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] px-4 py-3">
                  <p className="text-[11px] font-semibold text-[#7A5E48]">진행 · 완료</p>
                  <p className="mt-1 text-xl font-bold text-[#2C241E] tabular-nums">
                    {counts.activeAndDone}
                  </p>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'new', 'in_progress', 'completed'] as const).map((key) => {
                  const active = statusFilter === key;
                  const label = key === 'all' ? '전체' : STATUS_LABELS[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStatusFilter(key)}
                      className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#2C241E] bg-[#2C241E] text-[#FAF6F2]'
                          : 'border-[#D8C9BA] bg-[#FAF6F2] text-[#5E4F44] hover:border-[#8C6F56]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A5E48]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="보호자 성함, 연락처, 고민 검색"
                  className="min-h-[40px] w-full rounded-lg border border-[#CBBBA8] bg-[#FAF6F2] py-2 pr-3.5 pl-10 text-sm text-[#2C241E] placeholder:text-[#9C8A7A] focus:border-[#2C241E] focus:outline-none"
                />
              </div>
            </div>

            {/* Inquiry List */}
            {isLoadingData ? (
              <div className="mt-10 rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] p-10 text-center text-sm text-[#5E4F44]">
                접수된 문의를 불러오는 중입니다...
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="mt-10 rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] p-10 text-center">
                <p className="text-base font-bold text-[#2C241E]">
                  {inquiries.length === 0
                    ? '아직 접수된 상담 문의가 없습니다'
                    : '조건에 맞는 문의가 없습니다'}
                </p>
                <p className="mt-2 text-sm text-[#5E4F44]">
                  {inquiries.length === 0
                    ? '홈페이지 Contact 영역에서 문의가 접수되면 이곳에 실시간으로 표시됩니다.'
                    : '필터나 검색어를 조정해 다른 문의를 확인해 보세요.'}
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {filteredInquiries.map((item) => {
                  const draftMemo = memoDrafts[item.id] ?? item.adminMemo ?? '';
                  const isMemoDirty = draftMemo.trim() !== (item.adminMemo ?? '').trim();

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#D8C9BA] bg-[#FAF6F2] p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D5] pb-4 sm:flex-row sm:items-center">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[item.status]}`}
                          >
                            {STATUS_LABELS[item.status]}
                          </span>
                          <h2 className="text-lg font-bold text-[#2C241E]">
                            {item.parentName} 보호자님
                          </h2>
                          <span className="text-xs font-medium text-[#7A5E48]">
                            {item.studentAge}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[#6E5C4E] tabular-nums">
                            {formatTimestamp(item.createdAt)}
                          </span>

                          {confirmDeleteId === item.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(item.id)}
                                className="rounded-md bg-[#7C2D1E] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#5E2115]"
                              >
                                삭제 확인
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-[#CBBBA8] bg-white px-2.5 py-1 text-xs font-medium text-[#4E4137]"
                              >
                                취소
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              aria-label="문의 삭제"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#7A5E48] transition-colors hover:border-[#D8C9BA] hover:bg-[#F5EFEA] hover:text-[#7C2D1E]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                        <div>
                          <p className="text-xs font-semibold text-[#7A5E48]">연락처</p>
                          <p className="mt-1 font-semibold text-[#2C241E] tabular-nums">
                            {item.contact}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#7A5E48]">희망 상담 방식</p>
                          <p className="mt-1 font-medium text-[#2C241E]">{item.preferredMethod}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#7A5E48]">주요 고민</p>
                          <p className="mt-1 font-medium text-[#2C241E]">{item.concern}</p>
                        </div>
                      </div>

                      {item.keywords.length > 0 && (
                        <div className="mt-4 rounded-lg bg-[#EAE0D5]/60 px-3.5 py-2.5 text-xs text-[#2C241E]">
                          <span className="font-semibold text-[#7A5E48]">Explore 선택 키워드:</span>{' '}
                          {item.keywords.join(' · ')}
                        </div>
                      )}

                      {item.note && (
                        <div className="mt-4 rounded-lg border border-[#E6DACD] bg-[#F5EFEA]/70 p-4">
                          <p className="text-xs font-semibold text-[#7A5E48]">남기신 이야기</p>
                          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#2C241E]">
                            {item.note}
                          </p>
                        </div>
                      )}

                      {/* Status & Memo Controls */}
                      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#EAE0D5] pt-4 lg:grid-cols-12 lg:items-start">
                        <div className="lg:col-span-5">
                          <p className="text-xs font-semibold text-[#7A5E48]">진행 상태 변경</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {INQUIRY_CONSTRAINTS.statuses.map((st) => {
                              const active = item.status === st;
                              return (
                                <button
                                  key={st}
                                  type="button"
                                  disabled={updatingStatusId === item.id}
                                  onClick={() => handleStatusChange(item.id, st)}
                                  className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                                    active
                                      ? 'border-[#2C241E] bg-[#2C241E] text-[#FAF6F2]'
                                      : 'border-[#CBBBA8] bg-[#F5EFEA] text-[#4E4137] hover:border-[#8C6F56]'
                                  }`}
                                >
                                  {STATUS_LABELS[st]}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <label
                            htmlFor={`memo-${item.id}`}
                            className="block text-xs font-semibold text-[#7A5E48]"
                          >
                            관리자 메모 (내부 기록용)
                          </label>
                          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start">
                            <textarea
                              id={`memo-${item.id}`}
                              rows={2}
                              maxLength={INQUIRY_CONSTRAINTS.adminMemoMax}
                              value={draftMemo}
                              onChange={(e) =>
                                setMemoDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              placeholder="사전 전화 통화 내용이나 진행 메모를 남기세요."
                              className="w-full rounded-lg border border-[#CBBBA8] bg-white px-3 py-2 text-xs leading-relaxed text-[#2C241E] placeholder:text-[#9C8A7A] focus:border-[#2C241E] focus:outline-none"
                            />
                            <button
                              type="button"
                              disabled={savingMemoId === item.id || !isMemoDirty}
                              onClick={() => handleSaveMemo(item.id)}
                              className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#2C241E] px-4 py-2 text-xs font-semibold text-[#FAF6F2] whitespace-nowrap transition-colors hover:bg-[#43372E] disabled:opacity-45"
                            >
                              {savedMemoId === item.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  저장됨
                                </>
                              ) : savingMemoId === item.id ? (
                                '저장 중...'
                              ) : (
                                '메모 저장'
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
