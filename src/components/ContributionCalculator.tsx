import {useState, type FormEvent} from 'react';
import {Check, CheckCircle2, Copy, Loader2, Mail, Minus, Plus} from 'lucide-react';
import {EVENT_CONFIG, toBengaliDigits} from '../utils/bengali';

const EXTRA_PRESETS = [0, 500, 1000, 1500, 2000];
const MIN_EXTRA_CONTRIBUTION = 500;
const RECIPIENT_EMAIL = 'sadrulalim.butex48@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
const BKASH_NUMBER = '01852170810';

interface SubmittedLead {
  name: string;
  person: number;
  amount: number;
  baseAmount: number;
  extraAmount: number;
  submitDate: string;
  statusNote?: 'activation' | 'fallback';
}

function formatSubmitDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function ContributionCalculator() {
  const [name, setName] = useState('');
  const [members, setMembers] = useState(1);
  const [extraAmount, setExtraAmount] = useState(0);
  const [customExtra, setCustomExtra] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<SubmittedLead | null>(null);
  const [copied, setCopied] = useState(false);
  const [showBkash, setShowBkash] = useState(false);
  const [bkashCopied, setBkashCopied] = useState(false);

  const handleCopyBkash = async () => {
    setShowBkash(true);
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BKASH_NUMBER;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setBkashCopied(true);
    window.setTimeout(() => setBkashCopied(false), 2500);
  };

  const baseTotal = members * EVENT_CONFIG.baseFare;
  const grandTotal = baseTotal + extraAmount;
  const trimmedName = name.trim();

  const handlePresetClick = (amount: number) => {
    setExtraAmount(amount);
    setCustomExtra(amount === 0 ? '' : String(amount));
    if (errorMsg) setErrorMsg(null);
  };

  const handleCustomChange = (value: string) => {
    const cleaned = value.replace(/[^\d]/g, '').slice(0, 6);
    setCustomExtra(cleaned);
    setExtraAmount(cleaned ? Number(cleaned) : 0);
    if (errorMsg) setErrorMsg(null);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!trimmedName) {
      setErrorMsg('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }

    if (extraAmount > 0 && extraAmount < MIN_EXTRA_CONTRIBUTION) {
      setErrorMsg('অতিরিক্ত কন্ট্রিবিউশন ৫০০ টাকা থেকে শুরু।');
      return;
    }

    const submitDate = formatSubmitDate(new Date());
    setSubmitting(true);

    const amountText =
      extraAmount > 0
        ? `${grandTotal} BDT (Base: ${baseTotal} + Extra: ${extraAmount})`
        : `${grandTotal} BDT`;

    const formData = new FormData();
    formData.append('_subject', `Picnic Lead - ${trimmedName} (${members} Person, ${grandTotal} BDT)`);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append('_url', window.location.href);
    formData.append('Name', trimmedName);
    formData.append('Person', String(members));
    formData.append('Amount', amountText);
    formData.append('Submit date', submitDate);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    let statusNote: 'activation' | 'fallback' | undefined;

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (data?.message && /activat/i.test(data.message)) {
        statusNote = 'activation';
      } else if (!response.ok || data?.success === false || data?.success === 'false') {
        statusNote = 'fallback';
      }
    } catch {
      statusNote = 'fallback';
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
      setSubmittedLead({
        name: trimmedName,
        person: members,
        amount: grandTotal,
        baseAmount: baseTotal,
        extraAmount,
        submitDate,
        statusNote,
      });
    }
  };

  if (submittedLead) {
    const amountLine =
      submittedLead.extraAmount > 0
        ? `${submittedLead.amount} BDT (Base: ${submittedLead.baseAmount} + Extra: ${submittedLead.extraAmount})`
        : `${submittedLead.amount} BDT`;

    const summaryText = [
      `Name: ${submittedLead.name}`,
      `Person: ${submittedLead.person}`,
      `Amount: ${amountLine}`,
      `Submit date: ${submittedLead.submitDate}`,
    ].join('\n');

    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      `Picnic Lead - ${submittedLead.name} (${submittedLead.person})`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div className="rounded-3xl border border-[#BCE5D5] bg-white/95 p-6 text-left sm:p-8 shadow-[0_18px_45px_-22px_rgba(21,139,132,0.22)]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#158B84]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#173440]">
              ধন্যবাদ, {submittedLead.name}!
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#42606D]">
              {submittedLead.statusNote === 'activation'
                ? 'প্রথমবারের জন্য এই ডোমেইন থেকে অ্যাক্টিভেশন ইমেইল পাঠানো হয়েছে।'
                : submittedLead.statusNote === 'fallback'
                  ? 'সরাসরি পাঠানো যায়নি — নিচের ইমেইল বা কপি বাটন ব্যবহার করুন।'
                  : 'আপনার কনফার্মেশন পাঠানো হয়েছে। দেখা হবে লেকশোর রিসোর্ট, কাপ্তাইয়ে!'}
            </p>
          </div>
        </div>

        {submittedLead.statusNote === 'activation' && (
          <p className="mt-4 rounded-2xl border border-[#F4DFB0] bg-[#FFF8E6] px-4 py-3 text-xs sm:text-sm text-[#6B4A10]">
            অনুগ্রহ করে <strong>{RECIPIENT_EMAIL}</strong> ইনবক্স (বা <strong>Spam</strong> ফোল্ডার) চেক করে FormSubmit-এর <strong>ACTIVATE FORM</strong> বাটনে একবার ক্লিক করুন।
          </p>
        )}

        <div className="mt-5 rounded-2xl border border-[#D8EFE7] bg-[#F3FBF8] p-4 font-mono text-[13px] sm:text-sm leading-relaxed text-[#173440] whitespace-pre-line">
          {summaryText}
        </div>

        <p className="mt-4 rounded-2xl border border-[#CBE7DE] bg-[#EEFAF5] px-4 py-3 text-sm sm:text-base font-medium text-[#154A46]">
          বেইস ফেয়ার <strong className="font-bold">১০০ টাকা</strong> জনপ্রতি, তবে এর চেয়ে বেশি পেলে আমরা খুবই খুশি হবো।
        </p>

        {/* bKash button — reveals number and automatically copies it */}
        <div className="mt-4">
          <button
            type="button"
            onClick={handleCopyBkash}
            className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E2136E] px-4 py-2.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C61060] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2136E] focus-visible:ring-offset-2"
          >
            {bkashCopied ? (
              <Check className="h-4 w-4 shrink-0" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" />
            )}
            <span>
              {bkashCopied ? 'বিকাশ নম্বর কপি হয়েছে!' : 'বিকাশ (bKash) নম্বর দেখুন ও কপি করুন'}
            </span>
          </button>

          {showBkash && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F3B9D1] bg-[#FFF1F7] px-4 py-3">
              <div>
                <span className="block text-xs font-medium text-[#8C1D4E]">
                  bKash Send Money নম্বর
                </span>
                <span className="font-mono text-base sm:text-lg font-bold text-[#173440] tabular-nums">
                  {BKASH_NUMBER}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#B41159]">
                {bkashCopied ? 'কপি করা হয়েছে' : 'ট্যাপ করে কপি করুন'}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 rounded-2xl border border-[#F5DFC0] bg-[#FFF7EA] px-4 py-3 text-sm sm:text-base leading-relaxed text-[#5B3D12] space-y-1.5">
          <p className="font-medium">
            বিস্তারিত জানতে দয়া করে{' '}
            <strong className="font-bold text-[#173440]">আব্দুল্লাহ শরীফ</strong> এর সাথে যোগাযোগ করুন।
          </p>
          <p className="font-medium">
            বিকাশে (bKash) <strong className="font-bold text-[#173440]">Send Money</strong> করে গ্রুপে (Abdul Kader Foundation) <strong className="font-bold text-[#173440]">&apos;send&apos;</strong> এই মেসেজটা পাঠাবেন।
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => handleCopy(summaryText)}
            className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#158B84] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#0F736D]"
          >
            {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
            <span>{copied ? 'কপি হয়েছে!' : 'কপি করুন'}</span>
          </button>
          <a
            href={mailtoHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CDE6DF] bg-white px-4 py-2 text-sm font-semibold text-[#173440] whitespace-nowrap hover:bg-[#F5FBF9]"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span>ইমেইলে পাঠান</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedLead(null);
              setName('');
              setErrorMsg(null);
              setShowBkash(false);
              setBkashCopied(false);
            }}
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-[#D9E7EA] bg-white px-4 py-2 text-sm font-semibold text-[#42606D] whitespace-nowrap hover:bg-[#F7FAFB]"
          >
            আবার লিখুন
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E6EFEA] bg-white/94 p-5 text-left sm:p-8 shadow-[0_18px_45px_-22px_rgba(23,52,64,0.18)]"
    >
      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#173440]">
        অংশগ্রহণ ও কন্ট্রিবিউশন ফর্ম
      </h3>
      <p className="mt-1 text-sm sm:text-base text-[#42606D]">
        নাম ও সদস্য সংখ্যা দিয়ে কনফার্ম করুন — বেইস ফেয়ার ১০০ টাকা জনপ্রতি।
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div>
            <label
              htmlFor="participant-name"
              className="mb-2 block text-sm font-semibold text-[#173440]"
            >
              আপনার নাম <span className="text-[#E55959]">*</span>
            </label>
            <input
              id="participant-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="আপনার পুরো নাম লিখুন"
              className="min-h-[44px] w-full rounded-xl border border-[#D9E7EA] bg-white px-4 py-2.5 text-sm text-[#173440] placeholder:text-[#78929E] focus:border-[#158B84] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#158B84]/30"
            />
          </div>

          <div>
            <span className="mb-2 block text-sm font-semibold text-[#173440]">
              কতজন যাচ্ছেন?
            </span>
            <div className="flex items-center justify-between rounded-2xl border border-[#DCEEE8] bg-[#F5FBF9] p-1.5">
              <button
                type="button"
                onClick={() => setMembers((m) => Math.max(1, m - 1))}
                disabled={members <= 1}
                aria-label="সদস্য কমান"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-white text-[#173440] shadow-xs hover:bg-[#E7F5F1] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-5 w-5" />
              </button>
              <span className="font-display text-2xl font-bold text-[#173440] tabular-nums">
                {toBengaliDigits(members)} জন
              </span>
              <button
                type="button"
                onClick={() => setMembers((m) => Math.min(20, m + 1))}
                disabled={members >= 20}
                aria-label="সদস্য বাড়ান"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-white text-[#173440] shadow-xs hover:bg-[#E7F5F1] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-contribution"
              className="mb-2 block text-sm font-semibold text-[#173440]"
            >
              অতিরিক্ত কন্ট্রিবিউশন (ঐচ্ছিক)
            </label>
            <div className="flex flex-wrap gap-2">
              {EXTRA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`min-h-[42px] cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    extraAmount === preset
                      ? 'border-[#158B84] bg-[#158B84] text-white'
                      : 'border-[#D9E7EA] bg-white text-[#173440] hover:border-[#158B84] hover:bg-[#F2FAF9]'
                  }`}
                >
                  {preset === 0 ? 'শুধু বেইস' : `+${toBengaliDigits(preset)}৳`}
                </button>
              ))}
            </div>
            <input
              id="custom-contribution"
              type="text"
              inputMode="numeric"
              value={customExtra}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="৫০০ টাকা বা তার বেশি লিখুন"
              className="mt-2.5 min-h-[44px] w-full rounded-xl border border-[#D9E7EA] bg-white px-4 py-2.5 text-sm text-[#173440] placeholder:text-[#78929E] focus:border-[#158B84] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#158B84]/30"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#F5DFC0] bg-[#FFF7EA] p-5">
          <div>
            {trimmedName && (
              <div className="flex items-baseline justify-between gap-3 border-b border-[#EFE0C7] pb-3 text-sm text-[#594A32]">
                <span className="shrink-0">নাম</span>
                <span className="truncate font-semibold text-[#173440]">{trimmedName}</span>
              </div>
            )}
            <div
              className={`flex items-baseline justify-between border-b border-[#EFE0C7] pb-3 text-sm text-[#594A32] ${
                trimmedName ? 'pt-3' : ''
              }`}
            >
              <span>বেইস ফেয়ার ({toBengaliDigits(members)} × ১০০৳)</span>
              <span className="font-semibold tabular-nums">{toBengaliDigits(baseTotal)} টাকা</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[#EFE0C7] py-3 text-sm text-[#594A32]">
              <span>অতিরিক্ত কন্ট্রিবিউশন</span>
              <span className="font-semibold tabular-nums">{toBengaliDigits(extraAmount)} টাকা</span>
            </div>
            <div className="flex items-baseline justify-between pt-3">
              <span className="text-base font-bold text-[#173440]">সর্বমোট</span>
              <span className="font-display text-3xl font-extrabold text-[#E55959] tabular-nums">
                {toBengaliDigits(grandTotal)} টাকা
              </span>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-[#F3C5C5] bg-[#FFF0F0] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#9B2C2C]"
              >
                {errorMsg}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E55959] px-4 py-2.5 text-base font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#D14848] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                <span>পাঠানো হচ্ছে...</span>
              </>
            ) : (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span>কনফার্ম করুন</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
