"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import {
  Clock,
  Video,
  Phone,
  CheckCircle2,
  ArrowRight,
  Search,
  ShieldCheck,
  Eye,
  FileText,
  Sparkles,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  MessageSquare,
} from "lucide-react"

export type AppointmentWatchItem = {
  id: string
  title: string
  handle: string
  thumbnail?: string
  priceText?: string
  maison?: string
  reference?: string
  condition?: string
  caseSize?: string
  movement?: string
  year?: string
  boxAndPapers?: string
  imperfections?: string
}

type ConfirmedBooking = Record<string, string | undefined>

type Props = {
  watches: AppointmentWatchItem[]
  initialWatchHandle?: string
  countryCode: string
}

const TIME_SLOTS = [
  "11:00 AM PKT",
  "12:30 PM PKT",
  "02:00 PM PKT",
  "03:30 PM PKT",
  "05:00 PM PKT",
  "06:30 PM PKT",
]

const CONSULTATION_TYPES = [
  {
    id: "video",
    label: "Video Inspection",
    badge: "Most Popular",
    icon: Video,
    description: "Live HD walkthrough on WhatsApp Video or Zoom with jeweler's loupe magnification.",
  },
  {
    id: "call",
    label: "Phone Consultation",
    badge: "Direct",
    icon: Phone,
    description: "Direct call with a senior horologist to discuss reference, history, and timing accuracy.",
  },
]

export default function AppointmentBookingTemplate({
  watches,
  initialWatchHandle,
  countryCode: _countryCode,
}: Props) {
  // Pre-select watch ONLY if matching handle is provided in query param (?watch=...)
  const initialSelected = useMemo(() => {
    if (!initialWatchHandle) return null
    return watches.find((w) => w.handle === initialWatchHandle) || null
  }, [watches, initialWatchHandle])

  const [selectedWatch, setSelectedWatch] = useState<AppointmentWatchItem | null>(initialSelected)
  const [isCustomConsultation, setIsCustomConsultation] = useState(false)
  const [watchSearch, setWatchSearch] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const [appointmentType, setAppointmentType] = useState<string>("video")
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("03:30 PM PKT")

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [notes, setNotes] = useState("")

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null)

  // Generate next 14 business days
  const availableDates = useMemo(() => {
    const dates: { dateStr: string; displayDay: string; dayNum: number; month: string }[] = []
    const now = new Date()
    const cursor = new Date(now)
    cursor.setDate(cursor.getDate() + 1) // Start tomorrow

    while (dates.length < 12) {
      // 0 is Sunday, skip Sundays
      if (cursor.getDay() !== 0) {
        const dateStr = cursor.toISOString().split("T")[0]
        const displayDay = cursor.toLocaleDateString("en-US", { weekday: "short" })
        const dayNum = cursor.getDate()
        const month = cursor.toLocaleDateString("en-US", { month: "short" })
        dates.push({ dateStr, displayDay, dayNum, month })
      }
      cursor.setDate(cursor.getDate() + 1)
    }
    return dates
  }, [])

  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      setSelectedDate(availableDates[0].dateStr)
    }
  }, [availableDates, selectedDate])

  // Filter watches by search
  const filteredWatches = useMemo(() => {
    if (!watchSearch.trim()) return watches
    const q = watchSearch.toLowerCase()
    return watches.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        (w.maison && w.maison.toLowerCase().includes(q)) ||
        (w.reference && w.reference.toLowerCase().includes(q))
    )
  }, [watches, watchSearch])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!name.trim()) {
      setErrorMsg("Please enter your full name.")
      return
    }
    if (!phone.trim()) {
      setErrorMsg("Please provide your WhatsApp or phone number for call coordination.")
      return
    }
    if (!selectedDate || !selectedTime) {
      setErrorMsg("Please select your preferred date and time slot.")
      return
    }

    setIsSubmitting(true)

    try {
      const payload = {
        name,
        phone,
        email,
        watchHandle: isCustomConsultation || !selectedWatch ? "general" : selectedWatch.handle,
        watchTitle: isCustomConsultation || !selectedWatch
          ? "General Horological Consultation"
          : selectedWatch.title,
        watchImage: isCustomConsultation || !selectedWatch
          ? "/assets/editorial-watchmaker.jpg"
          : selectedWatch.thumbnail,
        watchPrice: isCustomConsultation || !selectedWatch ? "Custom" : selectedWatch.priceText,
        appointmentType,
        date: selectedDate,
        time: selectedTime,
        notes,
      }

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to schedule appointment.")
      }

      setConfirmedBooking(data.appointment)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred while booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render Confirmation Screen
  if (confirmedBooking) {
    const formattedDate = new Date(confirmedBooking.date + "T00:00:00").toLocaleDateString(
      "en-US",
      { weekday: "long", month: "long", day: "numeric", year: "numeric" }
    )

    return (
      <div className="bg-background py-16 md:py-24 text-foreground min-h-[85vh]">
        <div className="container-dc max-w-3xl">
          <div className="border border-border bg-paper p-8 md:p-14 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-signal/10 text-signal mb-6">
              <CheckCircle2 className="size-8" strokeWidth={1.75} />
            </div>

            <p className="eyebrow text-signal tracking-[0.22em]">CONFIRMED RESERVATION</p>
            <h1 className="mt-3 text-3xl md:text-5xl font-display">
              Appointment Scheduled
            </h1>
            <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-lg mx-auto">
              Your appointment request has been confirmed. Our horological specialist will connect with you to review this timepiece.
            </p>

            {/* Reference badge */}
            <div className="mt-6 inline-flex items-center gap-2 border border-border bg-background px-4 py-1.5 text-xs font-mono text-muted-foreground">
              <span>Booking Reference:</span>
              <strong className="text-foreground tracking-wider font-semibold">
                {confirmedBooking.bookingId}
              </strong>
            </div>

            {/* Appointment Details Box */}
            <div className="mt-10 border border-border bg-background p-6 md:p-8 text-left grid gap-6 md:grid-cols-2">
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">TIMEPIECE TO REVIEW</p>
                <div className="mt-3 flex items-center gap-4">
                  {confirmedBooking.watchImage ? (
                    <Image
                      src={confirmedBooking.watchImage}
                      alt={confirmedBooking.watchTitle || "Timepiece"}
                      width={64}
                      height={64}
                      className="size-16 object-contain p-1 border border-border bg-paper shrink-0"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="font-display text-base truncate font-semibold">
                      {confirmedBooking.watchTitle}
                    </p>
                    {confirmedBooking.watchPrice ? (
                      <p className="text-xs text-signal font-mono mt-0.5">
                        {confirmedBooking.watchPrice}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="space-y-3 md:border-l md:border-border md:pl-6 text-sm">
                <div>
                  <p className="eyebrow text-muted-foreground text-[10px]">DATE &amp; TIME</p>
                  <p className="mt-1 font-medium text-foreground">
                    {formattedDate}
                  </p>
                  <p className="text-xs text-muted-foreground">{confirmedBooking.time}</p>
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground text-[10px]">FORMAT</p>
                  <p className="mt-1 font-medium capitalize text-foreground">
                    {confirmedBooking.appointmentType === "video"
                      ? "WhatsApp / Zoom Video Walkthrough"
                      : "Phone Consultation"}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground text-[10px]">CONTACT DETAILS</p>
                  <p className="mt-1 text-xs text-foreground font-mono">
                    {confirmedBooking.name} · {confirmedBooking.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps Guidance */}
            <div className="mt-8 border border-border/80 bg-paper/60 p-5 text-left text-xs leading-relaxed text-muted-foreground">
              <div className="flex items-start gap-3">
                <ShieldCheck className="size-5 text-signal shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground text-sm">What happens next?</p>
                  <p className="mt-1">
                    Our team will verify the piece in our safe and send you a confirmation message on WhatsApp (<strong>{confirmedBooking.phone}</strong>) with the high-resolution direct video link 15 minutes before your scheduled slot.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <LocalizedClientLink
                href="/store"
                className="w-full sm:w-auto bg-ink px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-background transition hover:bg-signal"
              >
                Browse All Watches
              </LocalizedClientLink>
              <button
                onClick={() => {
                  setConfirmedBooking(null)
                  setName("")
                  setPhone("")
                  setNotes("")
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border bg-background px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-foreground transition hover:bg-paper"
              >
                <RotateCcw className="size-3.5" />
                Book Another Review
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Active watch to display in preview column
  const displayWatch = isCustomConsultation ? null : selectedWatch

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      {/* Header Banner */}
      <section className="border-b border-border bg-paper/60">
        <div className="container-dc py-8 md:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-muted-foreground"
          >
            <LocalizedClientLink href="/" className="hover:text-foreground">
              Home
            </LocalizedClientLink>
            <span>/</span>
            <span className="text-foreground">Private Consultation</span>
          </nav>

          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-signal tracking-[0.22em]">OUR STANDARD · BESPOKE CARE</p>
            <h1 className="mt-4 text-2xl sm:text-3xl md:text-5xl font-display">
              See it closely.<br />Ask questions.<br />Buy with confidence.
            </h1>
            <p className="mt-4 text-xs sm:text-sm md:text-base text-black leading-relaxed">
              Not sure about a watch? Book a private appointment with our horological team to review the piece via live video or call, inspect its macro details under a loupe, and ask any questions before placing your order.
            </p>
          </div>
        </div>
      </section>

      {/* Main Flow: Form on Left, Watch Preview Card on Right */}
      <section className="container-dc py-8 md:py-16 overflow-x-hidden">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN: Booking Form (7 Cols) */}
          <div className="lg:col-span-7 min-w-0">
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-10">
              {/* STEP 1: Select Watch */}
              <div className="border border-border p-4 sm:p-6 md:p-8 bg-background">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-foreground">
                    1. Select Timepiece to Review
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {displayWatch ? "Specific Piece" : "General / No Watch Selected"}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {/* Dropdown Selector */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex w-full items-center justify-between border border-border bg-paper p-3 text-left transition hover:border-foreground"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {displayWatch?.thumbnail ? (
                          <Image
                            src={displayWatch.thumbnail}
                            alt={displayWatch.title}
                            width={44}
                            height={44}
                            className="size-11 object-contain p-1 border border-border bg-neutral-100 dark:bg-neutral-800 shrink-0"
                          />
                        ) : (
                          <div className="size-11 grid place-items-center bg-background border border-border text-muted-foreground shrink-0">
                            <Sparkles className="size-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate text-foreground">
                            {isCustomConsultation
                              ? "General Consultation / Multiple Watches"
                              : displayWatch?.title || "Choose a timepiece to review (Optional)"}
                          </p>
                          <p className="text-xs text-black truncate">
                            {isCustomConsultation
                              ? "Discuss buying advice, condition inquiries or multiple models"
                              : displayWatch
                                ? `${displayWatch.maison || "Watch"} · ${displayWatch.priceText || ""}`
                                : "Click to select a watch from our vault, or leave blank for general advice"}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`size-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${isDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {/* Dropdown panel */}
                    {isDropdownOpen && (
                      <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-y-auto border border-border bg-background shadow-2xl">
                        {/* Search input */}
                        <div className="sticky top-0 z-10 border-b border-border bg-background p-2">
                          <div className="flex items-center gap-2 border border-border px-3 py-1.5 bg-paper">
                            <Search className="size-4 text-muted-foreground" />
                            <input
                              type="text"
                              placeholder="Search by brand, title, or ref..."
                              value={watchSearch}
                              onChange={(e) => setWatchSearch(e.target.value)}
                              className="w-full bg-transparent text-xs text-foreground focus:outline-none placeholder:text-muted-foreground"
                            />
                          </div>
                        </div>

                        {/* Option: General Consultation / Clear Selection */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedWatch(null)
                            setIsCustomConsultation(true)
                            setIsDropdownOpen(false)
                          }}
                          className={`flex w-full items-center gap-3 border-b border-border p-3 text-left transition hover:bg-paper ${isCustomConsultation || !selectedWatch ? "bg-paper font-semibold" : ""
                            }`}
                        >
                          <div className="size-10 grid place-items-center bg-paper border border-border text-muted-foreground shrink-0">
                            <MessageSquare className="size-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">
                              General Horological Advice / No Specific Watch
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              Not sure yet? Speak with our horologist about sizing, brands, or budget.
                            </p>
                          </div>
                        </button>

                        {/* Watches List */}
                        {filteredWatches.map((w) => {
                          const isSelected = !isCustomConsultation && selectedWatch?.handle === w.handle
                          return (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => {
                                setSelectedWatch(w)
                                setIsCustomConsultation(false)
                                setIsDropdownOpen(false)
                              }}
                              className={`flex w-full items-center gap-3 border-b border-border/50 p-2.5 text-left transition hover:bg-paper ${isSelected ? "bg-paper/80 font-medium" : ""
                                }`}
                            >
                              <Image
                                src={w.thumbnail || "/assets/editorial-watchmaker.jpg"}
                                alt={w.title}
                                width={40}
                                height={40}
                                className="size-10 object-contain p-0.5 bg-neutral-100 dark:bg-neutral-800 border border-border shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-foreground truncate">
                                  {w.title}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                  {w.maison} · Ref {w.reference || "N/A"}
                                </p>
                              </div>
                              <span className="shrink-0 text-xs font-mono font-medium text-signal">
                                {w.priceText}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* STEP 2: Consultation Format */}
              <div className="border border-border p-4 sm:p-6 md:p-8 bg-background">
                <div className="border-b border-border pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-foreground">
                    2. Choose Consultation Format
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {CONSULTATION_TYPES.map((type) => {
                    const active = appointmentType === type.id
                    const Icon = type.icon
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setAppointmentType(type.id)}
                        className={`flex flex-col justify-between border p-4 text-left transition-all ${active
                          ? "border-black bg-paper ring-1 ring-black"
                          : "border-border bg-background hover:border-black/60"
                          }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <Icon className={`size-5 ${active ? "text-black" : "text-black"}`} />
                            <span className="text-[9px] uppercase tracking-wider font-semibold text-black px-1.5 py-0.5 bg-black/10">
                              {type.badge}
                            </span>
                          </div>
                          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-black">
                            {type.label}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-black">
                            {type.description}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* STEP 3: Select Date & Time */}
              <div className="border border-border p-4 sm:p-6 md:p-8 bg-background">
                <div className="border-b border-border pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-foreground">
                    3. Choose Preferred Date &amp; Time
                  </span>
                </div>

                {/* Date Picker Carousel / Grid */}
                <div className="mt-5">
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block mb-2">
                    Available Dates (Mon – Sat)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                    {availableDates.map((item) => {
                      const active = selectedDate === item.dateStr
                      return (
                        <button
                          key={item.dateStr}
                          type="button"
                          onClick={() => setSelectedDate(item.dateStr)}
                          className={`flex flex-col items-center justify-center p-2.5 border transition ${active
                            ? "border-signal bg-signal text-background font-semibold"
                            : "border-border bg-paper hover:bg-background text-foreground"
                            }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider">{item.displayDay}</span>
                          <span className="text-base font-display my-0.5">{item.dayNum}</span>
                          <span className="text-[10px] uppercase">{item.month}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mt-6">
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block mb-2">
                    Select Time Window (Pakistan Standard Time)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`flex items-center justify-center gap-2 p-3 border text-xs tracking-wider transition ${active
                            ? "border-signal bg-paper font-semibold text-signal ring-1 ring-signal"
                            : "border-border bg-background hover:bg-paper text-foreground"
                            }`}
                        >
                          <Clock className="size-3.5 text-muted-foreground" />
                          <span>{slot}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* STEP 4: Contact Information */}
              <div className="border border-border p-4 sm:p-6 md:p-8 bg-background">
                <div className="border-b border-border pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-foreground">
                    4. Your Contact Details
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-wider text-black font-semibold block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mansoor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-border bg-paper p-3 text-sm text-foreground focus:border-foreground focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-black font-semibold block mb-1.5">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-border bg-paper p-3 text-sm text-foreground font-mono focus:border-foreground focus:outline-none"
                    />
                    <span className="text-[10px] text-muted-foreground mt-1 block">
                      Required for direct video inspection call link
                    </span>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-black font-semibold block mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="tariq@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-border bg-paper p-3 text-sm text-foreground focus:border-foreground focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-wider text-black font-semibold block mb-1.5">
                      Specific Questions or Inspection Requests (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g., 'Please demonstrate bracelet stretch', 'Show movement balance wheel action', 'Confirm wrist size fit'"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full border border-border bg-paper p-3 text-sm text-foreground focus:border-foreground focus:outline-none resize-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="mt-4 border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 font-medium">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 flex w-full items-center justify-center gap-3 bg-ink py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition hover:bg-signal disabled:opacity-60"
                >
                  {isSubmitting ? (
                    "Scheduling Appointment..."
                  ) : (
                    <>
                      Confirm Appointment Request
                      <ArrowRight className="size-4" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Reviewing Timepiece Live Card (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="border border-border bg-white dark:bg-neutral-950 overflow-hidden shadow-sm">
              <div className="border-b border-border bg-white dark:bg-neutral-950 px-6 py-4 flex items-center justify-between">
                <span className="eyebrow text-signal tracking-[0.2em]">REVIEWING TIMEPIECE</span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-muted-foreground">
                  In Inspection Safe
                </span>
              </div>

              {displayWatch ? (() => {
                const rawCondition = displayWatch.condition || ""
                // Only short grade: e.g. "GOOD", "EXCELLENT", "FAIR"
                const conditionBadge = rawCondition
                  ? rawCondition.split("(")[0].trim().toUpperCase()
                  : "AUTHENTICATED"
                const conditionDetail = rawCondition.includes("(")
                  ? rawCondition.slice(rawCondition.indexOf("(") + 1).replace(/\)$/, "").trim()
                  : ""
                const conditionNotes = [
                  conditionDetail,
                  displayWatch.imperfections && displayWatch.imperfections !== conditionDetail
                    ? displayWatch.imperfections
                    : "",
                ]
                  .filter(Boolean)
                  .join("; ")

                return (
                  <div className="bg-white dark:bg-neutral-950">
                    {/* High-res watch image - seamlessly blended pure white background */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-white dark:bg-neutral-950 border-b border-border relative flex items-center justify-center p-6">
                      <Image
                        src={displayWatch.thumbnail || "/assets/editorial-watchmaker.jpg"}
                        alt={displayWatch.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-6 transition-transform duration-300 hover:scale-[1.02]"
                      />
                      {conditionBadge && (
                        <span className="absolute top-3 left-3 bg-white/95 dark:bg-neutral-900/95 border border-border px-2.5 py-1 text-[9px] uppercase tracking-widest font-bold text-foreground">
                          {conditionBadge}
                        </span>
                      )}
                    </div>

                    <div className="p-6 md:p-8 bg-white dark:bg-neutral-950">
                      <p className="eyebrow text-muted-foreground text-[10px]">
                        {displayWatch.maison}
                      </p>
                      <h3 className="mt-2 text-xl font-display font-semibold">
                        {displayWatch.title}
                      </h3>
                      <p className="mt-2 font-mono text-base font-semibold text-signal">
                        {displayWatch.priceText}
                      </p>

                      {/* Specs breakdown */}
                      <div className="mt-6 border-t border-border pt-4">
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                          <div>
                            <dt className="text-[10px] uppercase text-muted-foreground font-semibold">
                              Reference
                            </dt>
                            <dd className="mt-0.5 font-medium text-foreground truncate">
                              {displayWatch.reference || "Verified"}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase text-muted-foreground font-semibold">
                              Case Size
                            </dt>
                            <dd className="mt-0.5 font-medium text-foreground">
                              {displayWatch.caseSize || "Standard"}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase text-muted-foreground font-semibold">
                              Movement
                            </dt>
                            <dd className="mt-0.5 font-medium text-foreground truncate">
                              {displayWatch.movement || "Mechanical"}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase text-muted-foreground font-semibold">
                              Completeness
                            </dt>
                            <dd className="mt-0.5 font-medium text-foreground truncate">
                              {displayWatch.boxAndPapers || "Watch only"}
                            </dd>
                          </div>
                        </dl>

                        {conditionNotes ? (
                          <div className="mt-4 border-t border-border pt-3">
                            <p className="text-[10px] uppercase text-muted-foreground font-semibold">
                              Noted Condition Character
                            </p>
                            <p className="mt-1 text-xs text-foreground/85 leading-relaxed">
                              {conditionNotes}
                            </p>
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-6 pt-4 border-t border-border">
                        <LocalizedClientLink
                          href={`/products/${displayWatch.handle}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-signal transition-colors link-underline"
                        >
                          View Full Watch Page
                          <ExternalLink className="size-3" />
                        </LocalizedClientLink>
                      </div>
                    </div>
                  </div>
                )
              })() : (
                <div className="p-8 text-center bg-white dark:bg-neutral-950">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-signal/10 text-signal mb-4">
                    <Eye className="size-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">
                    {isCustomConsultation ? "General Horological Review" : "No Timepiece Selected Yet"}
                  </h3>
                  <p className="mt-2 text-xs text-black leading-relaxed max-w-sm mx-auto">
                    {isCustomConsultation
                      ? "You have selected a general consultation. Our horologist can review multiple watches from our vault, compare sizes, or advise on market value and authenticity."
                      : "Select a specific watch from Step 1 on the left to inspect its macro imagery, condition grade, and reference specs, or proceed to book a general consultation with our team."}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 border border-border bg-neutral-50 dark:bg-neutral-900 px-3.5 py-1.5 text-[11px] text-black">
                    <ShieldCheck className="size-3.5 text-black" />
                    <span>Live 1-on-1 Loupe Inspection Available</span>
                  </div>
                </div>
              )}
            </div>

            {/* Trust Service Guarantee Card */}
            <div className="border border-border bg-white dark:bg-neutral-950 p-6">
              <p className="eyebrow text-black text-[10px] tracking-widest font-bold">
                DIAL CALIBRE CLIENT GUARANTEE
              </p>
              <ul className="mt-4 space-y-3 text-xs text-black">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="size-4 text-black shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-black">Dedicated 1-on-1 specialist:</strong> We handle watches daily and walk you through every detail.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Eye className="size-4 text-black shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-black">Live macro magnification:</strong> Inspect hands, dial printing, and case chamfers under a jeweler’s loupe.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileText className="size-4 text-black shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-black">Zero purchase obligation:</strong> Honest condition appraisal before you commit a single Rupee.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
