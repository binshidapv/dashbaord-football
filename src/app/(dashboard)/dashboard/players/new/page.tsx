"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronRight, ChevronLeft, Check, Pencil } from "lucide-react"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

// ─── Mock lookup data ─────────────────────────────────────────────────────────

const CITIES = ["Umm Al Quwain", "Dubai", "Abu Dhabi", "Sharjah", "Ajman"]

const CENTRES: Record<string, string[]> = {
    "Umm Al Quwain": ["FC Strikers Academy - Umm Al Quwain"],
    "Dubai":         ["FC Strikers Academy - Dubai South", "FC Strikers Academy - Al Quoz"],
    "Abu Dhabi":     ["FC Strikers Academy - Abu Dhabi"],
    "Sharjah":       ["FC Strikers Academy - Sharjah"],
    "Ajman":         ["FC Strikers Academy - Ajman"],
}

const PACKAGES: { name: string; fee: number }[] = [
    { name: "Once in a Week - Saturday Or Sunday",                    fee: 200 },
    { name: "Sponsored Kids",                                         fee: 1   },
    { name: "Standard - Saturday & Sunday + FCSFA Transport",        fee: 400 },
    { name: "Standard - Saturday & Sunday",                          fee: 300 },
    { name: "Once in a Week - Saturday Or Sunday + FCSFA Transport", fee: 250 },
    { name: "Four Months Package",                                    fee: 800 },
]

const BATCHES   = ["U10", "U12", "U15", "U17", "U19", "Senior"]
const ROLES     = ["Goalkeeper", "Defender", "Midfielder", "Forward", "Winger"]
const DAYS      = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const DAY_TIMES: Record<string, string> = {
    Sun: "08:00 AM to 09:30 AM",
    Mon: "05:00 PM to 06:30 PM",
    Tue: "05:00 PM to 06:30 PM",
    Wed: "05:00 PM to 06:30 PM",
    Thu: "05:00 PM to 06:30 PM",
    Fri: "05:00 PM to 06:30 PM",
    Sat: "08:00 AM to 09:30 AM",
}
const REGISTRATION_FEE = 125

// ─── Form state shape ─────────────────────────────────────────────────────────

interface Personal {
    firstName: string; lastName: string; mobile: string; parentName: string
    dob: string; joiningDate: string; gender: string; email: string
    leadSource: string; jerseyNo: string; areaOfResidence: string; address: string
}

interface Batch {
    city: string; centre: string; playingRole: string
    coachingPackage: string; coachingFee: string; batch: string
    startDate: string; selectedDays: string[]
}

const defaultPersonal: Personal = {
    firstName: "", lastName: "", mobile: "", parentName: "",
    dob: "", joiningDate: format(new Date(), "yyyy-MM-dd"),
    gender: "", email: "", leadSource: "", jerseyNo: "",
    areaOfResidence: "", address: "",
}

const defaultBatch: Batch = {
    city: "", centre: "", playingRole: "",
    coachingPackage: "", coachingFee: "", batch: "",
    startDate: "", selectedDays: [],
}

// ─── Shared field / input styles ──────────────────────────────────────────────

const inputCls = "w-full h-10 px-3 text-sm rounded border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-gray-400"
const selectCls = inputCls + " appearance-none cursor-pointer"
const labelCls  = "block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1"
const requiredCls = "text-red-500 ml-0.5"

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
    return (
        <div>
            <label className={labelCls}>
                {label}{required && <span className={requiredCls}>*</span>}
            </label>
            {children}
        </div>
    )
}

// ─── Step indicator ───────────────────────────────────────────────────────────

const STEPS = ["Personal details", "Batch Details", "Preview"] as const

function Stepper({ current }: { current: number }) {
    return (
        <div className="border border-gray-200 dark:border-zinc-700 rounded-xl p-4 mb-5">
            <div className="flex items-center">
                {STEPS.map((label, i) => {
                    const done    = i < current
                    const active  = i === current
                    return (
                        <div key={i} className="flex items-center flex-1 last:flex-none">
                            <div className="flex items-center gap-2.5">
                                <div className={cn(
                                    "h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors",
                                    done   ? "bg-green-600 text-white" :
                                    active ? "bg-green-600 text-white" :
                                             "border-2 border-gray-300 dark:border-zinc-600 text-gray-400"
                                )}>
                                    {done ? <Check className="h-3.5 w-3.5" /> : String(i + 1).padStart(2, "0")}
                                </div>
                                <span className={cn(
                                    "text-sm font-medium",
                                    active || done ? "text-green-700 dark:text-green-400" : "text-gray-400 dark:text-gray-500"
                                )}>
                                    {label}
                                </span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className="flex-1 h-px bg-gray-200 dark:bg-zinc-700 mx-4" />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

// ─── Step 1: Personal Details ─────────────────────────────────────────────────

function StepPersonal({ data, onChange, onNext }: {
    data: Personal
    onChange: (d: Partial<Personal>) => void
    onNext: () => void
}) {
    const set = (k: keyof Personal) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        onChange({ [k]: e.target.value })

    const valid = data.firstName.trim() && data.mobile.trim() && data.joiningDate

    return (
        <div className="rounded-xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100 dark:border-zinc-800 p-6">
            <div className="grid grid-cols-6 gap-4 mb-4">
                <Field label="First Name" required>
                    <input className={inputCls} value={data.firstName} onChange={set("firstName")} placeholder="First name" />
                </Field>
                <Field label="Last Name">
                    <input className={inputCls} value={data.lastName} onChange={set("lastName")} placeholder="Last name" />
                </Field>
                <Field label="Mobile No" required>
                    <div className="flex">
                        <span className="h-10 px-2.5 flex items-center text-sm border border-r-0 border-gray-300 dark:border-zinc-600 rounded-l bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300">+971</span>
                        <input className={cn(inputCls, "rounded-l-none")} value={data.mobile} onChange={set("mobile")} placeholder="5x xxx xxxx" />
                    </div>
                </Field>
                <Field label="Parent's Name">
                    <input className={inputCls} value={data.parentName} onChange={set("parentName")} placeholder="Parent's name" />
                </Field>
                <Field label="Date of Birth">
                    <input type="date" className={inputCls} value={data.dob} onChange={set("dob")} />
                </Field>
                <Field label="Joining Date" required>
                    <input type="date" className={inputCls} value={data.joiningDate} onChange={set("joiningDate")} />
                </Field>
            </div>

            <div className="grid grid-cols-5 gap-4 mb-4">
                <Field label="Gender">
                    <select className={selectCls} value={data.gender} onChange={set("gender")}>
                        <option value="">Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                </Field>
                <Field label="Student Email">
                    <input type="email" className={inputCls} value={data.email} onChange={set("email")} placeholder="email@example.com" />
                </Field>
                <Field label="Lead Source">
                    <input className={inputCls} value={data.leadSource} onChange={set("leadSource")} placeholder="e.g. Referral" />
                </Field>
                <Field label="Jersey No">
                    <input type="number" className={inputCls} value={data.jerseyNo} onChange={set("jerseyNo")} placeholder="00" />
                </Field>
                <Field label="Area of Residence">
                    <input className={inputCls} value={data.areaOfResidence} onChange={set("areaOfResidence")} placeholder="Area / District" />
                </Field>
            </div>

            <div className="mb-6 w-1/3">
                <Field label="Address">
                    <textarea className={cn(inputCls, "h-20 resize-none pt-2")} value={data.address} onChange={set("address")} placeholder="Full address…" />
                </Field>
            </div>

            <button
                onClick={onNext}
                disabled={!valid}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
                Next Page <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    )
}

// ─── Step 2: Batch Details ────────────────────────────────────────────────────

function StepBatch({ data, onChange, onNext, onBack }: {
    data: Batch
    onChange: (d: Partial<Batch>) => void
    onNext: () => void
    onBack: () => void
}) {
    const set = (k: keyof Batch) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        onChange({ [k]: e.target.value })

    const handleCity = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange({ city: e.target.value, centre: "" })
    }

    const handlePackage = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const pkg = PACKAGES.find((p) => p.name === e.target.value)
        onChange({ coachingPackage: e.target.value, coachingFee: pkg ? String(pkg.fee) : "" })
    }

    const toggleDay = (day: string) => {
        const days = data.selectedDays.includes(day)
            ? data.selectedDays.filter((d) => d !== day)
            : [...data.selectedDays, day]
        onChange({ selectedDays: days })
    }

    const centreList = CENTRES[data.city] || []
    const valid = data.city && data.centre && data.coachingPackage && data.batch && data.startDate

    return (
        <div className="rounded-xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100 dark:border-zinc-800 p-6">
            {/* City / Centre / Role / Reg fee */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                <Field label="Select City" required>
                    <select className={selectCls} value={data.city} onChange={handleCity}>
                        <option value="">Select city</option>
                        {CITIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                </Field>
                <Field label="Select Centre" required>
                    <select className={selectCls} value={data.centre} onChange={set("centre")} disabled={!data.city}>
                        <option value="">Select centre</option>
                        {centreList.map((c) => <option key={c}>{c}</option>)}
                    </select>
                </Field>
                <Field label="Playing Role">
                    <select className={selectCls} value={data.playingRole} onChange={set("playingRole")}>
                        <option value="">Select Playing Role</option>
                        {ROLES.map((r) => <option key={r}>{r}</option>)}
                    </select>
                </Field>
                <Field label="Registration Fee">
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-sm text-gray-400 font-medium">AED</span>
                        <input readOnly className={cn(inputCls, "pl-10 bg-gray-50 dark:bg-zinc-800 text-gray-500 cursor-default")}
                            value={data.centre ? REGISTRATION_FEE : ""} />
                    </div>
                </Field>
            </div>

            {/* Coaching Package Details */}
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">Coaching Package Details</p>
            <div className="grid grid-cols-4 gap-4 mb-6">
                <Field label="Select Coaching Package" required>
                    <select className={selectCls} value={data.coachingPackage} onChange={handlePackage}>
                        <option value="">Select package</option>
                        {PACKAGES.map((p) => <option key={p.name}>{p.name}</option>)}
                    </select>
                </Field>
                <Field label="Select Batch" required>
                    <select className={selectCls} value={data.batch} onChange={set("batch")}>
                        <option value="">Select batch</option>
                        {BATCHES.map((b) => <option key={b}>{b}</option>)}
                    </select>
                </Field>
                <Field label="Coaching Package Fee" required>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-sm text-gray-400 font-medium">AED</span>
                        <input readOnly className={cn(inputCls, "pl-10 bg-gray-50 dark:bg-zinc-800 text-gray-500 cursor-default")}
                            value={data.coachingFee} />
                    </div>
                </Field>
                <Field label="Coaching Package Start Date" required>
                    <input type="date" className={inputCls} value={data.startDate} onChange={set("startDate")} />
                    <p className="text-[10px] text-gray-400 mt-1">Select a start date to activate the package & attendance</p>
                </Field>
            </div>

            {/* Day selector */}
            <div className="grid grid-cols-2 gap-6">
                <div>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Select Preferred Days & Sessions<span className={requiredCls}>*</span>
                    </p>
                    <div className="flex gap-2">
                        {DAYS.map((day) => (
                            <button
                                key={day}
                                type="button"
                                onClick={() => toggleDay(day)}
                                className={cn(
                                    "h-9 w-11 rounded text-xs font-semibold border transition-colors",
                                    data.selectedDays.includes(day)
                                        ? "border-gray-800 dark:border-gray-200 text-gray-800 dark:text-gray-100 bg-white dark:bg-zinc-900"
                                        : "border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-gray-400 hover:border-gray-400"
                                )}
                            >
                                {day}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    {data.selectedDays.length > 0 && (
                        <>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">Sessions</p>
                            <div className="space-y-2">
                                {data.selectedDays.map((day) => (
                                    <div key={day} className="text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded px-3 py-2">
                                        <span className="font-semibold text-gray-700 dark:text-gray-200">{day} </span>
                                        {DAY_TIMES[day]}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-3 mt-8">
                <button onClick={onBack}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-600 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                    <ChevronLeft className="h-4 w-4" /> Previous page
                </button>
                <button onClick={onNext} disabled={!valid}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                    Next Page <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

// ─── Step 3: Preview ──────────────────────────────────────────────────────────

function PreviewRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex gap-1 text-sm">
            <span className="font-semibold text-gray-700 dark:text-gray-200 shrink-0">{label} :</span>
            <span className="text-gray-600 dark:text-gray-300">{value || "NA"}</span>
        </div>
    )
}

function StepPreview({ personal, batch, onBack, onSubmit, goToStep }: {
    personal: Personal; batch: Batch
    onBack: () => void; onSubmit: () => void; goToStep: (s: number) => void
}) {
    const pkg = PACKAGES.find((p) => p.name === batch.coachingPackage)

    const preferredDaysTime = batch.selectedDays
        .map((d) => `${d} (${DAY_TIMES[d]})`)
        .join(", ")

    return (
        <div className="rounded-xl bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100 dark:border-zinc-800 p-6">
            <p className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-5">
                Preview the form before assigning!
            </p>

            {/* Student Information */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3">Student Information</p>
                    <div className="space-y-1.5">
                        <PreviewRow label="Student Name"     value={`${personal.firstName} ${personal.lastName}`.trim()} />
                        <PreviewRow label="Mobile Number"    value={personal.mobile ? `+971 ${personal.mobile}` : ""} />
                        <PreviewRow label="Parent's Name"    value={personal.parentName} />
                        <PreviewRow label="Date of Birth"    value={personal.dob} />
                        <PreviewRow label="Joining Date"     value={personal.joiningDate} />
                        <PreviewRow label="Gender"           value={personal.gender} />
                        <PreviewRow label="Email"            value={personal.email} />
                        <PreviewRow label="Lead Source"      value={personal.leadSource} />
                        <PreviewRow label="Area of Residence" value={personal.areaOfResidence} />
                        <PreviewRow label="Address"          value={personal.address} />
                        <PreviewRow label="Jersey Number"    value={personal.jerseyNo} />
                    </div>
                </div>
                <button onClick={() => goToStep(0)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-gray-300 dark:border-zinc-600 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors shrink-0">
                    <Pencil className="h-3 w-3" /> Edit
                </button>
            </div>

            <div className="h-px bg-gray-200 dark:bg-zinc-700 mb-6" />

            {/* Package Information */}
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3">Package Information</p>
                    <div className="space-y-1.5">
                        <PreviewRow label="City"                        value={batch.city} />
                        <PreviewRow label="Centre"                      value={batch.centre} />
                        <PreviewRow label="Batch"                       value={batch.batch} />
                        <PreviewRow label="Playing Role"                value={batch.playingRole} />
                        <PreviewRow label="Registration Fee"            value={batch.centre ? `AED ${REGISTRATION_FEE}` : ""} />
                        <PreviewRow label="Coaching Package & Fee"      value={pkg ? `${pkg.name} (AED ${pkg.fee})` : ""} />
                        <PreviewRow label="Coaching Package Start Date" value={batch.startDate} />
                        <PreviewRow label="Preferred Days & Time"       value={preferredDaysTime} />
                    </div>
                </div>
                <button onClick={() => goToStep(1)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-gray-300 dark:border-zinc-600 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors shrink-0">
                    <Pencil className="h-3 w-3" /> Edit
                </button>
            </div>

            <div className="flex items-center gap-3 mt-8">
                <button onClick={onBack}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 dark:border-zinc-600 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors">
                    <ChevronLeft className="h-4 w-4" /> Previous page
                </button>
                <button onClick={onSubmit}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors">
                    Create Student <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NewPlayerPage() {
    const router  = useRouter()
    const [step, setStep]         = useState(0)
    const [personal, setPersonal] = useState<Personal>(defaultPersonal)
    const [batch, setBatch]       = useState<Batch>(defaultBatch)

    const updatePersonal = (d: Partial<Personal>) => setPersonal((p) => ({ ...p, ...d }))
    const updateBatch    = (d: Partial<Batch>)    => setBatch((b) => ({ ...b, ...d }))

    const handleSubmit = () => {
        console.log("Create player:", { personal, batch })
        router.push("/dashboard/players")
    }

    return (
        <div className="space-y-4">
            {/* Breadcrumb + title */}
            <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">
                    Players / <span className="text-gray-600 dark:text-gray-300">Add Player</span>
                </p>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Player Details</h1>
            </div>

            <Stepper current={step} />

            {step === 0 && (
                <StepPersonal
                    data={personal}
                    onChange={updatePersonal}
                    onNext={() => setStep(1)}
                />
            )}
            {step === 1 && (
                <StepBatch
                    data={batch}
                    onChange={updateBatch}
                    onNext={() => setStep(2)}
                    onBack={() => setStep(0)}
                />
            )}
            {step === 2 && (
                <StepPreview
                    personal={personal}
                    batch={batch}
                    onBack={() => setStep(1)}
                    onSubmit={handleSubmit}
                    goToStep={setStep}
                />
            )}
        </div>
    )
}
