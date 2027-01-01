"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
  X,
  Lock,
  Check,
  Menu,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { getApiUrl } from "@/lib/env";
import { cn } from "@/lib/utils";

const API_URL = getApiUrl();
const TOKEN_STORAGE_KEY = "tradify_admin_token";

function getStoredToken(): string | null {
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Storage unavailable
  }
}

function authHeaders(extra?: Record<string, string>): HeadersInit {
  const token = getStoredToken();
  return {
    ...(extra ?? {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

type SectionKey = "dashboard" | "projects" | "courses";
type InquiryStatus = "new" | "contacted" | "qualified" | "closed";
type EnrollmentStatus = "new" | "contacted" | "enrolled" | "closed";

interface InquiryRecord {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  message: string;
  status: InquiryStatus;
  notes: string | null;
  createdAt: string;
}

interface EnrollmentRecord {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background: string | null;
  status: EnrollmentStatus;
  notes: string | null;
  createdAt: string;
}

interface CountsMap {
  total: number;
  [key: string]: number;
}

const PROJECT_STATUSES: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
];

const COURSE_STATUSES: { value: EnrollmentStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "enrolled", label: "Enrolled" },
  { value: "closed", label: "Closed" },
];

const STATUS_BADGE: Record<string, string> = {
  new: "bg-[#eef2ff] text-[#1649b8] border-[#1649b8]/25",
  contacted: "bg-[#fef3c7] text-[#92400e] border-[#f59e0b]/30",
  qualified: "bg-[#dcfce7] text-[#166534] border-[#16a34a]/25",
  enrolled: "bg-[#dcfce7] text-[#166534] border-[#16a34a]/25",
  closed: "bg-[#f3f4f6] text-[#4b5563] border-black/10",
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-PK", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function buildLeadWhatsAppUrl(phone: string, text: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 11) {
    digits = `92${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function buildProjectReplyText(name: string, service: string): string {
  return [
    `Hello ${name},`,
    ``,
    `Thank you for reaching out to Tradify International regarding your *${service}* inquiry.`,
    ``,
    `Our team has reviewed your request and would be happy to discuss the scope, timeline, and next steps. When would be a convenient time to connect?`,
    ``,
    `Best regards,`,
    `Tradify International`,
  ].join("\n");
}

function buildCourseReplyText(name: string, courseTitle: string, mode: string): string {
  return [
    `Hello ${name},`,
    ``,
    `Thank you for your interest in the *${courseTitle}* (${mode}) program at Tradify Institute.`,
    ``,
    `We would be glad to share the upcoming batch schedule, fee details, and registration process. Please let us know if you have any questions.`,
    ``,
    `Best regards,`,
    `Tradify Institute`,
  ].join("\n");
}

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Login form state (empty by default)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // In-panel Change Password modal state
  const [changePwOpen, setChangePwOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showChangeCurrent, setShowChangeCurrent] = useState(false);
  const [showChangeNew, setShowChangeNew] = useState(false);
  const [changePwBusy, setChangePwBusy] = useState(false);
  const [changePwError, setChangePwError] = useState<string | null>(null);
  const [changePwSuccess, setChangePwSuccess] = useState<string | null>(null);

  // Sidebar & view state
  const [section, setSection] = useState<SectionKey>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiryCounts, setInquiryCounts] = useState<CountsMap>({ total: 0 });
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [enrollmentCounts, setEnrollmentCounts] = useState<CountsMap>({ total: 0 });

  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [activeDetail, setActiveDetail] = useState<
    | { type: "projects"; item: InquiryRecord }
    | { type: "courses"; item: EnrollmentRecord }
    | null
  >(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/auth/me`, {
        headers: authHeaders(),
        credentials: "include",
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { admin?: { email: string } };
        setAdminEmail(json.admin?.email ?? "admin");
      } else {
        setStoredToken(null);
        setAdminEmail(null);
      }
    } catch {
      setAdminEmail(null);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const loadData = useCallback(async () => {
    if (!adminEmail) return;
    setLoading(true);
    setDataError(null);

    const qs = new URLSearchParams();
    if (section !== "dashboard") {
      if (search.trim()) qs.set("q", search.trim());
      if (statusFilter !== "all") qs.set("status", statusFilter);
    }
    const qsStr = qs.toString();

    try {
      const headers = authHeaders();
      const [inqRes, enrRes] = await Promise.all([
        fetch(
          `${API_URL}/api/admin/inquiries${section === "projects" && qsStr ? `?${qsStr}` : ""}`,
          { headers, credentials: "include", cache: "no-store" }
        ),
        fetch(
          `${API_URL}/api/admin/enrollments${section === "courses" && qsStr ? `?${qsStr}` : ""}`,
          { headers, credentials: "include", cache: "no-store" }
        ),
      ]);

      if (inqRes.status === 401 || enrRes.status === 401) {
        setStoredToken(null);
        setAdminEmail(null);
        return;
      }

      if (!inqRes.ok || !enrRes.ok) {
        const errBody = (await (inqRes.ok ? enrRes : inqRes)
          .json()
          .catch(() => ({}))) as { error?: string };
        setDataError("Unable to load records right now. Please click Refresh.");
        setInquiries([]);
        setEnrollments([]);
        return;
      }

      const inqJson = (await inqRes.json()) as {
        inquiries: InquiryRecord[];
        counts: CountsMap;
      };
      const enrJson = (await enrRes.json()) as {
        enrollments: EnrollmentRecord[];
        counts: CountsMap;
      };

      setInquiries(inqJson.inquiries);
      setInquiryCounts(inqJson.counts);
      setEnrollments(enrJson.enrollments);
      setEnrollmentCounts(enrJson.counts);
    } catch {
      setDataError("Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [adminEmail, section, search, statusFilter]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  useEffect(() => {
    if (!adminEmail) return;
    const t = window.setTimeout(() => {
      loadData();
    }, 150);
    return () => window.clearTimeout(t);
  }, [adminEmail, section, search, statusFilter, loadData]);

  const navigateSection = (next: SectionKey) => {
    setSection(next);
    setSearch("");
    setStatusFilter("all");
    setConfirmDeleteKey(null);
    setMobileMenuOpen(false);
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        admin?: { email: string };
        token?: string;
      };

      if (!res.ok) {
        setLoginError(json.error ?? "Invalid email or password.");
        return;
      }

      if (json.token) {
        setStoredToken(json.token);
      }
      setAdminEmail(json.admin?.email ?? loginEmail);
      setLoginPassword("");
    } catch {
      setLoginError("Cannot connect to backend server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/api/admin/auth/logout`, {
        method: "POST",
        headers: authHeaders(),
        credentials: "include",
      });
    } finally {
      setStoredToken(null);
      setAdminEmail(null);
      setInquiries([]);
      setEnrollments([]);
      setActiveDetail(null);
      setChangePwOpen(false);
      setLoginEmail("");
      setLoginPassword("");
    }
  };

  const openChangePasswordModal = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setChangePwError(null);
    setChangePwSuccess(null);
    setShowChangeCurrent(false);
    setShowChangeNew(false);
    setMobileMenuOpen(false);
    setChangePwOpen(true);
  };

  const handleChangePassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setChangePwError(null);
    setChangePwSuccess(null);

    if (newPassword.length < 8) {
      setChangePwError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setChangePwError("New password and confirmation do not match.");
      return;
    }

    setChangePwBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/auth/change-password`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        credentials: "include",
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (res.status === 401) {
        setStoredToken(null);
        setAdminEmail(null);
        setChangePwOpen(false);
        return;
      }

      if (!res.ok) {
        setChangePwError(json.error ?? "Unable to update password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setChangePwSuccess(json.message ?? "Password changed successfully.");
    } catch {
      setChangePwError("Cannot connect to backend server.");
    } finally {
      setChangePwBusy(false);
    }
  };

  const updateStatus = async (type: "projects" | "courses", id: number, status: string) => {
    const endpoint =
      type === "projects"
        ? `${API_URL}/api/admin/inquiries/${id}`
        : `${API_URL}/api/admin/enrollments/${id}`;

    const res = await fetch(endpoint, {
      method: "PATCH",
      headers: authHeaders({ "Content-Type": "application/json" }),
      credentials: "include",
      body: JSON.stringify({ status }),
    });

    if (res.status === 401) {
      setStoredToken(null);
      setAdminEmail(null);
      return;
    }
    if (res.ok) {
      loadData();
      if (activeDetail && activeDetail.type === type && activeDetail.item.id === id) {
        setActiveDetail({
          ...activeDetail,
          item: { ...activeDetail.item, status } as never,
        });
      }
    }
  };

  const handleDelete = async (type: "projects" | "courses", id: number) => {
    const endpoint =
      type === "projects"
        ? `${API_URL}/api/admin/inquiries/${id}`
        : `${API_URL}/api/admin/enrollments/${id}`;

    const res = await fetch(endpoint, {
      method: "DELETE",
      headers: authHeaders(),
      credentials: "include",
    });

    if (res.status === 401) {
      setStoredToken(null);
      setAdminEmail(null);
      return;
    }
    if (res.ok) {
      setConfirmDeleteKey(null);
      if (activeDetail?.type === type && activeDetail.item.id === id) {
        setActiveDetail(null);
      }
      loadData();
    }
  };

  const openDetail = (type: "projects" | "courses", item: InquiryRecord | EnrollmentRecord) => {
    setNoteDraft(item.notes ?? "");
    setNoteSaved(false);
    if (type === "projects") {
      setActiveDetail({ type: "projects", item: item as InquiryRecord });
    } else {
      setActiveDetail({ type: "courses", item: item as EnrollmentRecord });
    }
  };

  const saveNote = async () => {
    if (!activeDetail) return;
    setSavingNote(true);
    setNoteSaved(false);

    const endpoint =
      activeDetail.type === "projects"
        ? `${API_URL}/api/admin/inquiries/${activeDetail.item.id}`
        : `${API_URL}/api/admin/enrollments/${activeDetail.item.id}`;

    const res = await fetch(endpoint, {
      method: "PATCH",
      headers: authHeaders({ "Content-Type": "application/json" }),
      credentials: "include",
      body: JSON.stringify({ notes: noteDraft }),
    });

    setSavingNote(false);
    if (res.ok) {
      setNoteSaved(true);
      loadData();
    }
  };

  // Initial session loading screen
  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] text-sm text-white/60">
        Loading...
      </div>
    );
  }

  // Clean Centered Login Screen (logo + "Tradify Admin Panel" only, empty email, no footer links)
  if (!adminEmail) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] px-4 py-12 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#6d28d9]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-[#9333ea]/20 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-white/12 bg-white/[0.04] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-9">
          <div className="flex flex-col items-center text-center">
            <BrandMark size={60} className="ring-white/20" />
            <h1 className="mt-4 text-[21px] font-bold tracking-[-0.02em] text-white">
              Tradify Admin Panel
            </h1>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="off"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 outline-none transition focus:border-[#c084fc]"
                placeholder="Enter admin email"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] py-2.5 pr-11 pl-4 text-[14px] text-white placeholder:text-white/35 outline-none transition focus:border-[#c084fc]"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-white/55 transition hover:bg-white/10 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-400/30 bg-rose-500/12 px-3 py-2 text-[13px] text-rose-200"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="tradify-btn-gradient mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{loggingIn ? "Signing in..." : "Sign In"}</span>
            </button>
          </form>
        </div>
      </main>
    );
  }

  const navItems: {
    key: SectionKey;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
  }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "projects", label: "Projects", icon: Briefcase, count: inquiryCounts.total ?? 0 },
    {
      key: "courses",
      label: "Course Queries",
      icon: GraduationCap,
      count: enrollmentCounts.total ?? 0,
    },
  ];

  const renderProjectsTable = (rows: InquiryRecord[], compact = false) => {
    if (loading) {
      return (
        <div className="px-6 py-10 text-center text-[13.5px] text-[#6d677a]">
          Loading project queries...
        </div>
      );
    }
    if (rows.length === 0) {
      return (
        <div className="px-6 py-10 text-center text-[13.5px] text-[#6d677a]">
          No project queries found.
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-[13.5px]">
          <thead className="border-b border-black/[0.07] bg-[#fafafe] text-[11px] font-semibold tracking-[0.12em] text-[#6d677a] uppercase">
            <tr>
              <th className="px-5 py-3">Client</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06]">
            {rows.map((item) => {
              const delKey = `p-${item.id}`;
              const waHref = buildLeadWhatsAppUrl(
                item.phone,
                buildProjectReplyText(item.fullName, item.service)
              );
              return (
                <tr key={item.id} className="transition hover:bg-[#fafafe]">
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => openDetail("projects", item)}
                      className="cursor-pointer text-left"
                    >
                      <p className="font-semibold text-[#111114] hover:text-[#5b1fa0]">
                        {item.fullName}
                      </p>
                      {!compact && item.company && (
                        <p className="text-[12px] text-[#6d677a]">{item.company}</p>
                      )}
                    </button>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-[#111114]">{item.service}</p>
                    {!compact && (
                      <p className="text-[12px] text-[#6d677a]">
                        {[item.budget, item.timeline].filter(Boolean).join(" · ") || "—"}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-[#111114]">{item.phone}</p>
                    {!compact && (
                      <p className="text-[12px] text-[#6d677a]">{item.email}</p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={`Status for ${item.fullName}`}
                      value={item.status}
                      onChange={(e) => updateStatus("projects", item.id, e.target.value)}
                      className={cn(
                        "cursor-pointer rounded-full border px-2.5 py-1 text-[12px] font-semibold outline-none",
                        STATUS_BADGE[item.status] ?? STATUS_BADGE.closed
                      )}
                    >
                      {PROJECT_STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#6d677a]">
                    {formatDate(item.createdAt)}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openDetail("projects", item)}
                        className="cursor-pointer rounded-lg border border-black/10 px-2.5 py-1.5 text-[12px] font-semibold text-[#3c3648] hover:border-black/25"
                      >
                        View
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg bg-[#22c55e] p-1.5 text-[#08130c] transition hover:bg-[#1fb356]"
                        title="WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                      {!compact &&
                        (confirmDeleteKey === delKey ? (
                          <button
                            type="button"
                            onClick={() => handleDelete("projects", item.id)}
                            className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11.5px] font-semibold text-white"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="cursor-pointer rounded-lg border border-black/10 p-1.5 text-[#6d677a] hover:border-rose-300 hover:text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const renderCoursesTable = (rows: EnrollmentRecord[], compact = false) => {
    if (loading) {
      return (
        <div className="px-6 py-10 text-center text-[13.5px] text-[#6d677a]">
          Loading course queries...
        </div>
      );
    }
    if (rows.length === 0) {
      return (
        <div className="px-6 py-10 text-center text-[13.5px] text-[#6d677a]">
          No course queries found.
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-[13.5px]">
          <thead className="border-b border-black/[0.07] bg-[#fafafe] text-[11px] font-semibold tracking-[0.12em] text-[#6d677a] uppercase">
            <tr>
              <th className="px-5 py-3">Student</th>
              <th className="px-4 py-3">Course / Mode</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06]">
            {rows.map((item) => {
              const delKey = `c-${item.id}`;
              const waHref = buildLeadWhatsAppUrl(
                item.phone,
                buildCourseReplyText(item.fullName, item.courseTitle, item.mode)
              );
              return (
                <tr key={item.id} className="transition hover:bg-[#fafafe]">
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => openDetail("courses", item)}
                      className="cursor-pointer text-left"
                    >
                      <p className="font-semibold text-[#111114] hover:text-[#5b1fa0]">
                        {item.fullName}
                      </p>
                    </button>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-[#111114]">{item.courseTitle}</p>
                    <p className="text-[12px] text-[#6d677a]">{item.mode}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-[#111114]">{item.phone}</p>
                    {!compact && (
                      <p className="text-[12px] text-[#6d677a]">{item.email}</p>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      aria-label={`Status for ${item.fullName}`}
                      value={item.status}
                      onChange={(e) => updateStatus("courses", item.id, e.target.value)}
                      className={cn(
                        "cursor-pointer rounded-full border px-2.5 py-1 text-[12px] font-semibold outline-none",
                        STATUS_BADGE[item.status] ?? STATUS_BADGE.closed
                      )}
                    >
                      {COURSE_STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#6d677a]">
                    {formatDate(item.createdAt)}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openDetail("courses", item)}
                        className="cursor-pointer rounded-lg border border-black/10 px-2.5 py-1.5 text-[12px] font-semibold text-[#3c3648] hover:border-black/25"
                      >
                        View
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg bg-[#22c55e] p-1.5 text-[#08130c] transition hover:bg-[#1fb356]"
                        title="WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                      {!compact &&
                        (confirmDeleteKey === delKey ? (
                          <button
                            type="button"
                            onClick={() => handleDelete("courses", item.id)}
                            className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11.5px] font-semibold text-white"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="cursor-pointer rounded-lg border border-black/10 p-1.5 text-[#6d677a] hover:border-rose-300 hover:text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#140e28] via-[#1c1438] to-[#27164d] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div className="flex items-center gap-3">
          <BrandMark size={36} className="ring-white/20" />
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold tracking-[-0.015em] text-white">
              Tradify
            </p>
            <p className="truncate text-[11px] text-white/50">Admin Panel</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="cursor-pointer rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Admin sidebar navigation" className="flex-1 space-y-1.5 px-3 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = section === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigateSection(item.key)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition",
                active
                  ? "tradify-btn-gradient text-white shadow-[0_6px_18px_rgba(201,21,127,0.3)]"
                  : "text-white/68 hover:bg-white/[0.07] hover:text-white"
              )}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {typeof item.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px]",
                    active ? "bg-white/20 text-white" : "bg-white/10 text-white/75"
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <p className="mb-3 truncate px-1 text-[11.5px] text-white/45">{adminEmail}</p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={openChangePasswordModal}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-[12.5px] font-semibold text-white/75 transition hover:bg-white/[0.11] hover:text-white"
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Change Password</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[13px] font-semibold text-white/85 transition hover:bg-white/[0.12] hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  const sectionTitle =
    section === "dashboard"
      ? "Dashboard"
      : section === "projects"
      ? "Projects Inquiries"
      : "Course Queries";

  const activeStatuses = section === "projects" ? PROJECT_STATUSES : COURSE_STATUSES;

  return (
    <div className="flex min-h-screen bg-[#f5f6fa] text-[#111114]">
      {/* Fixed Desktop Sidebar */}
      <aside className="hidden w-[250px] shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-[260px] max-w-[82vw] shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close overlay"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-black/45 backdrop-blur-xs"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-black/[0.07] bg-white/92 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-black/10 p-2 text-[#111114] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-[18px] font-bold tracking-[-0.02em] text-[#111114] sm:text-[20px]">
              {sectionTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#3c3648] transition hover:border-black/25"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
          {dataError && (
            <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-900">
              {dataError}
            </div>
          )}

          {/* DASHBOARD VIEW: 2 Summary Cards + Recent Courses & Recent Projects Tables */}
          {section === "dashboard" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => navigateSection("courses")}
                  className="group cursor-pointer rounded-2xl border border-black/[0.08] bg-white p-6 text-left shadow-[0_6px_22px_rgba(17,17,20,0.03)] transition hover:border-[#5b1fa0]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3e8ff] text-[#5b1fa0]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1649b8]">
                      {enrollmentCounts.new ?? 0} New
                    </span>
                  </div>
                  <p className="mt-4 text-[12px] font-semibold tracking-[0.1em] text-[#6d677a] uppercase">
                    Total Course Queries
                  </p>
                  <p className="mt-1 text-[34px] font-extrabold tracking-[-0.03em] text-[#111114]">
                    {enrollmentCounts.total ?? 0}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigateSection("projects")}
                  className="group cursor-pointer rounded-2xl border border-black/[0.08] bg-white p-6 text-left shadow-[0_6px_22px_rgba(17,17,20,0.03)] transition hover:border-[#1649b8]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f0ff] text-[#1649b8]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1649b8]">
                      {inquiryCounts.new ?? 0} New
                    </span>
                  </div>
                  <p className="mt-4 text-[12px] font-semibold tracking-[0.1em] text-[#6d677a] uppercase">
                    Total Project Queries
                  </p>
                  <p className="mt-1 text-[34px] font-extrabold tracking-[-0.03em] text-[#111114]">
                    {inquiryCounts.total ?? 0}
                  </p>
                </button>
              </div>

              {/* Recent Course Queries Table */}
              <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_6px_22px_rgba(17,17,20,0.03)]">
                <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-4">
                  <h2 className="text-[15px] font-bold text-[#111114]">
                    Recent Course Queries
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigateSection("courses")}
                    className="cursor-pointer text-[12.5px] font-semibold text-[#5b1fa0] hover:underline"
                  >
                    View all &rarr;
                  </button>
                </div>
                {renderCoursesTable(enrollments.slice(0, 5), true)}
              </div>

              {/* Recent Project Queries Table */}
              <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_6px_22px_rgba(17,17,20,0.03)]">
                <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-4">
                  <h2 className="text-[15px] font-bold text-[#111114]">
                    Recent Project Queries
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigateSection("projects")}
                    className="cursor-pointer text-[12.5px] font-semibold text-[#1649b8] hover:underline"
                  >
                    View all &rarr;
                  </button>
                </div>
                {renderProjectsTable(inquiries.slice(0, 5), true)}
              </div>
            </div>
          )}

          {/* PROJECTS OR COURSE QUERIES FULL SECTION */}
          {section !== "dashboard" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStatusFilter("all")}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition",
                      statusFilter === "all"
                        ? "border-[#111114] bg-[#111114] text-white"
                        : "border-black/10 bg-white text-[#5e596a] hover:border-black/25"
                    )}
                  >
                    All
                  </button>
                  {activeStatuses.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatusFilter(opt.value)}
                      className={cn(
                        "cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition",
                        statusFilter === opt.value
                          ? "border-[#5b1fa0] bg-[#5b1fa0] text-white"
                          : "border-black/10 bg-white text-[#5e596a] hover:border-black/25"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-[270px]">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8a8496]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search ${section === "projects" ? "projects" : "courses"}...`}
                    className="w-full rounded-xl border border-black/[0.09] bg-white py-2 pr-3 pl-9 text-[13.5px] outline-none transition focus:border-[#5b1fa0]"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_6px_22px_rgba(17,17,20,0.03)]">
                {section === "projects"
                  ? renderProjectsTable(inquiries, false)
                  : renderCoursesTable(enrollments, false)}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Detail & Internal Notes Modal */}
      {activeDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-[540px] rounded-2xl border border-black/10 bg-white p-6 shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => setActiveDetail(null)}
              className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#6d677a] hover:bg-black/5 hover:text-[#111114]"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5b1fa0] uppercase">
              {activeDetail.type === "projects" ? "Project Inquiry" : "Course Query"}
            </p>
            <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#111114]">
              {activeDetail.item.fullName}
            </h2>
            <p className="text-[13px] text-[#6d677a]">
              {activeDetail.item.email} &middot; {activeDetail.item.phone}
            </p>

            <div className="mt-4 space-y-2 rounded-xl bg-[#f7f7fb] p-4 text-[13.5px]">
              {activeDetail.type === "projects" ? (
                <>
                  <p>
                    <span className="font-semibold">Service:</span>{" "}
                    {activeDetail.item.service}
                  </p>
                  {activeDetail.item.company && (
                    <p>
                      <span className="font-semibold">Company:</span>{" "}
                      {activeDetail.item.company}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold">Budget:</span>{" "}
                    {activeDetail.item.budget || "—"}
                  </p>
                  <p>
                    <span className="font-semibold">Timeline:</span>{" "}
                    {activeDetail.item.timeline || "—"}
                  </p>
                  <div className="border-t border-black/[0.07] pt-2">
                    <p className="font-semibold">Project Brief:</p>
                    <p className="mt-1 whitespace-pre-wrap text-[#3c3648]">
                      {activeDetail.item.message}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p>
                    <span className="font-semibold">Course:</span>{" "}
                    {activeDetail.item.courseTitle}
                  </p>
                  <p>
                    <span className="font-semibold">Mode:</span>{" "}
                    {activeDetail.item.mode}
                  </p>
                  <div className="border-t border-black/[0.07] pt-2">
                    <p className="font-semibold">Student Note:</p>
                    <p className="mt-1 whitespace-pre-wrap text-[#3c3648]">
                      {activeDetail.item.background || "No additional notes."}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="admin-note-input"
                className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#6d677a] uppercase"
              >
                Internal Note
              </label>
              <textarea
                id="admin-note-input"
                rows={3}
                value={noteDraft}
                onChange={(e) => {
                  setNoteDraft(e.target.value);
                  setNoteSaved(false);
                }}
                placeholder="Add follow-up note..."
                className="w-full resize-none rounded-xl border border-black/12 p-3 text-[13.5px] outline-none focus:border-[#5b1fa0]"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={buildLeadWhatsAppUrl(
                  activeDetail.item.phone,
                  activeDetail.type === "projects"
                    ? buildProjectReplyText(activeDetail.item.fullName, activeDetail.item.service)
                    : buildCourseReplyText(
                        activeDetail.item.fullName,
                        activeDetail.item.courseTitle,
                        activeDetail.item.mode
                      )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-4 py-2.5 text-[13px] font-bold text-[#08130c] hover:bg-[#1fb356]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={saveNote}
                disabled={savingNote}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#111114] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#3f1a96] disabled:opacity-60"
              >
                {noteSaved && <Check className="h-4 w-4" aria-hidden="true" />}
                <span>
                  {savingNote ? "Saving..." : noteSaved ? "Saved" : "Save Note"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {changePwOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-pw-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-[420px] rounded-2xl border border-black/10 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#5b1fa0]">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="change-pw-title" className="text-[17px] font-bold text-[#111114]">
                    Change Password
                  </h2>
                  <p className="text-[12px] text-[#6d677a]">
                    Saved securely in the database
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChangePwOpen(false)}
                aria-label="Close modal"
                className="cursor-pointer rounded-lg p-1.5 text-[#6d677a] hover:bg-black/5 hover:text-[#111114]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="cpw-current"
                  className="mb-1 block text-[11px] font-semibold tracking-[0.12em] text-[#6d677a] uppercase"
                >
                  Current Password
                </label>
                <div className="relative">
                  <input
                    id="cpw-current"
                    type={showChangeCurrent ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-black/12 bg-[#fafafe] py-2.5 pr-10 pl-3.5 text-[13.5px] text-[#111114] outline-none transition focus:border-[#5b1fa0] focus:bg-white"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowChangeCurrent((prev) => !prev)}
                    aria-label={showChangeCurrent ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#6d677a] hover:bg-black/5 hover:text-[#111114]"
                  >
                    {showChangeCurrent ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cpw-new"
                  className="mb-1 block text-[11px] font-semibold tracking-[0.12em] text-[#6d677a] uppercase"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="cpw-new"
                    type={showChangeNew ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-black/12 bg-[#fafafe] py-2.5 pr-10 pl-3.5 text-[13.5px] text-[#111114] outline-none transition focus:border-[#5b1fa0] focus:bg-white"
                    placeholder="Minimum 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowChangeNew((prev) => !prev)}
                    aria-label={showChangeNew ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#6d677a] hover:bg-black/5 hover:text-[#111114]"
                  >
                    {showChangeNew ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cpw-confirm"
                  className="mb-1 block text-[11px] font-semibold tracking-[0.12em] text-[#6d677a] uppercase"
                >
                  Confirm New Password
                </label>
                <input
                  id="cpw-confirm"
                  type={showChangeNew ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="w-full rounded-xl border border-black/12 bg-[#fafafe] px-3.5 py-2.5 text-[13.5px] text-[#111114] outline-none transition focus:border-[#5b1fa0] focus:bg-white"
                  placeholder="Re-enter new password"
                />
              </div>

              {changePwError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[12.5px] text-rose-700"
                >
                  {changePwError}
                </p>
              )}

              {changePwSuccess && (
                <p
                  role="status"
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12.5px] text-emerald-700"
                >
                  {changePwSuccess}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setChangePwOpen(false)}
                  className="cursor-pointer rounded-xl border border-black/10 px-4 py-2 text-[13px] font-semibold text-[#4b5563] hover:bg-black/5"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={changePwBusy}
                  className="tradify-btn-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold text-white hover:opacity-95 disabled:opacity-60"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{changePwBusy ? "Saving..." : "Save Password"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
