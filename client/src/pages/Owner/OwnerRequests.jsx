
import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext.jsx";
import { motion } from "motion/react";
import {
    UserRound,
    Mail,
    Phone,
    CarFront,
    MapPin,
    CalendarDays,
    CheckCircle2,
    XCircle,
    Clock3,
    Users,
    ArrowUpRight,
    LoaderCircle,
    ClipboardList,
} from "lucide-react";

const OwnerRequests = () => {
    const { axios } = useAppContext();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                setError("");

                const { data } = await axios.get(
                    "/api/owner/role-requests"
                );

                if (data.success) {
                    setRequests(data.requests);
                } else {
                    setError(
                        data.message || "Unable to load applications."
                    );
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load owner applications."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, [axios]);

    const handleStatusChange = async (id, status) => {
        try {
            setUpdatingId(id);

            const { data } = await axios.patch(
                `/api/owner/role-requests/${id}`,
                { status }
            );

            if (data.success) {
                setRequests((previous) =>
                    previous.map((request) =>
                        request._id === id
                            ? { ...request, status }
                            : request
                    )
                );
            } else {
                alert(data.message || "Failed to update application.");
            }
        } catch (error) {
            console.error("Update application error:", error);
            console.error("Server response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                `Request failed: ${
                    error.response?.status || error.message
                }`
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const pendingCount = requests.filter(
        (request) => request.status === "pending"
    ).length;

    const approvedCount = requests.filter(
        (request) => request.status === "approved"
    ).length;

    const rejectedCount = requests.filter(
        (request) => request.status === "rejected"
    ).length;

    const filteredRequests =
        filter === "all"
            ? requests
            : requests.filter((request) => request.status === filter);

    const stats = [
        {
            label: "Total applications",
            value: requests.length,
            icon: Users,
            iconStyle: "bg-stone-100 text-stone-700",
            description: "All submissions",
        },
        {
            label: "Pending review",
            value: pendingCount,
            icon: Clock3,
            iconStyle: "bg-amber-50 text-[#A77B32]",
            description: "Awaiting a decision",
        },
        {
            label: "Approved",
            value: approvedCount,
            icon: CheckCircle2,
            iconStyle: "bg-emerald-50 text-emerald-700",
            description: "Accepted applicants",
        },
        {
            label: "Rejected",
            value: rejectedCount,
            icon: XCircle,
            iconStyle: "bg-rose-50 text-rose-700",
            description: "Declined applications",
        },
    ];

    return (
        <div className="min-h-screen bg-[#f6f5f2] px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Page heading */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="relative mb-8 overflow-hidden rounded-3xl bg-[#191919] px-6 py-8 text-white sm:px-9 sm:py-10"
                >
                    <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-2 -top-14 h-52 w-52 rounded-full border border-[#B8914C]/30" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#B8914C]/40 bg-[#B8914C]/10 px-3 py-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D6B16F]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B16F]">
                                    Administration
                                </span>
                            </div>

                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Owner Applications
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
                                Review applications, explore vehicle
                                information, and manage who can list cars
                                on your platform.
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B8914C]/15 text-[#D6B16F]">
                                <ClipboardList size={21} />
                            </div>
                            <div>
                                <p className="text-2xl font-semibold leading-none">
                                    {requests.length.toString().padStart(2, "0")}
                                </p>
                                <p className="mt-1.5 text-[10px] uppercase tracking-[0.15em] text-white/45">
                                    Applications
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Statistics */}
                <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.07 }}
                                className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-stone-500">
                                            {stat.label}
                                        </p>
                                        <p className="mt-3 text-3xl font-semibold tracking-tight text-[#191919]">
                                            {stat.value.toString().padStart(2, "0")}
                                        </p>
                                    </div>

                                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}>
                                        <Icon size={21} strokeWidth={1.8} />
                                    </div>
                                </div>

                                <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-400">
                                    {stat.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Application list heading and filters */}
                <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#B8914C]">
                            Applicant directory
                        </p>
                        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#191919] sm:text-2xl">
                            Review submissions
                        </h2>
                        <p className="mt-1.5 text-sm text-stone-500">
                            View applicant profiles and vehicle details.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { label: "All", value: "all", count: requests.length },
                            { label: "Pending", value: "pending", count: pendingCount },
                            { label: "Approved", value: "approved", count: approvedCount },
                            { label: "Rejected", value: "rejected", count: rejectedCount },
                        ].map((item) => (
                            <button
                                key={item.value}
                                onClick={() => setFilter(item.value)}
                                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-200 ${
                                    filter === item.value
                                        ? "border-[#191919] bg-[#191919] text-white shadow-sm"
                                        : "border-stone-200 bg-white text-stone-500 hover:border-stone-400 hover:text-[#191919]"
                                }`}
                            >
                                {item.label}
                                <span
                                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                                        filter === item.value
                                            ? "bg-white/15 text-white"
                                            : "bg-stone-100 text-stone-500"
                                    }`}
                                >
                                    {item.count}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white py-20">
                        <LoaderCircle
                            className="animate-spin text-[#B8914C]"
                            size={30}
                        />
                        <p className="mt-4 text-sm text-stone-500">
                            Loading applications...
                        </p>
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-rose-200 bg-white px-6 py-12 text-center">
                        <XCircle className="mx-auto text-rose-500" size={32} />
                        <h3 className="mt-4 font-semibold text-stone-800">
                            Unable to load applications
                        </h3>
                        <p className="mt-2 text-sm text-rose-600">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-5 rounded-xl bg-[#191919] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#B8914C]"
                        >
                            Try again
                        </button>
                    </div>
                ) : filteredRequests.length === 0 ? (
                    <div className="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-100 text-stone-400">
                            <CarFront size={30} strokeWidth={1.5} />
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-[#191919]">
                            {requests.length === 0
                                ? "No applications yet"
                                : `No ${filter} applications`}
                        </h3>
                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-stone-500">
                            {requests.length === 0
                                ? "New owner applications will appear here when users submit their requests."
                                : "Try selecting another status to see more applications."}
                        </p>
                        {filter !== "all" && (
                            <button
                                onClick={() => setFilter("all")}
                                className="mt-5 text-sm font-semibold text-[#9A7538] hover:text-[#191919]"
                            >
                                View all applications
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
                        {filteredRequests.map((request, index) => {
                            const isUpdating = updatingId === request._id;

                            const statusStyles = {
                                pending: "border-amber-200 bg-amber-50 text-amber-800",
                                approved: "border-emerald-200 bg-emerald-50 text-emerald-800",
                                rejected: "border-rose-200 bg-rose-50 text-rose-700",
                            };

                            return (
                                <motion.article
                                    key={request._id}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.35 }}
                                    className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_4px_22px_rgba(0,0,0,0.025)] transition-all duration-300 hover:border-[#B8914C]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.055)]"
                                >
                                    {/* Gold accent */}
                                    <div className="h-1 w-full bg-linear-to-r from-[#B8914C] via-[#DCC18E] to-transparent" />

                                    <div className="p-5 sm:p-7">
                                        {/* Applicant header */}
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex min-w-0 items-center gap-3.5">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#191919] text-[#D6B16F]">
                                                    <UserRound size={23} strokeWidth={1.6} />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate text-lg font-semibold tracking-tight text-[#191919]">
                                                        {request.fullName}
                                                    </h3>
                                                    <p className="mt-1 text-xs text-stone-400">
                                                        Applied{" "}
                                                        {request.createdAt
                                                            ? new Date(request.createdAt).toLocaleDateString(
                                                                "en-IN",
                                                                {
                                                                    day: "numeric",
                                                                    month: "short",
                                                                    year: "numeric",
                                                                }
                                                            )
                                                            : "Date unavailable"}
                                                    </p>
                                                </div>
                                            </div>

                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-semibold capitalize ${
                                                    statusStyles[request.status] ||
                                                    "border-stone-200 bg-stone-50 text-stone-600"
                                                }`}
                                            >
                                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                {request.status}
                                            </span>
                                        </div>

                                        {/* Contact details */}
                                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#f8f7f4] p-3.5">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#B8914C] shadow-sm">
                                                    <Mail size={16} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                                                        Email address
                                                    </p>
                                                    <p className="mt-1 break-all text-xs font-medium text-stone-700">
                                                        {request.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#f8f7f4] p-3.5">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#B8914C] shadow-sm">
                                                    <Phone size={16} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                                                        Contact number
                                                    </p>
                                                    <p className="mt-1 wrap-break-word text-xs font-medium text-stone-700">
                                                        {request.contactNumber || "Not provided"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Vehicle details */}
                                        <div className="mt-6 rounded-2xl border border-stone-200/80 p-4 sm:p-5">
                                            <div className="mb-4 flex items-center justify-between gap-3">
                                                <div className="flex items-center gap-2">
                                                    <CarFront
                                                        size={18}
                                                        className="text-[#B8914C]"
                                                    />
                                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                                                        Vehicle information
                                                    </p>
                                                </div>
                                                <ArrowUpRight
                                                    size={16}
                                                    className="text-stone-300 transition-colors group-hover:text-[#B8914C]"
                                                />
                                            </div>

                                            <h4 className="text-xl font-semibold tracking-tight text-[#191919] mb-2">
                                                {request.carName}
                                            </h4>
                                                <span className="text-xs font-semibold tracking-tight bg-[#B8914C]/10 border border-[#B8914C] text-[#B8914C] px-5 py-1 rounded-full">
                                                    {request.brand}
                                                </span>


                                            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4">
                                                <div className="flex items-center gap-2.5">
                                                    <CalendarDays
                                                        size={17}
                                                        className="shrink-0 text-[#B8914C]"
                                                    />
                                                    <div>
                                                        <p className="text-[10px] text-stone-400">
                                                            Manufacturing year
                                                        </p>
                                                        <p className="mt-1 text-sm font-semibold text-stone-700">
                                                            {request.year || "—"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2.5">
                                                    <MapPin
                                                        size={17}
                                                        className="shrink-0 text-[#B8914C]"
                                                    />
                                                    <div>
                                                        <p className="text-[10px] text-stone-400">
                                                            City
                                                        </p>
                                                        <p className="mt-1 text-sm font-semibold text-stone-700">
                                                            {request.city || "—"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        {request.status === "pending" ? (
                                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                                <button
                                                    disabled={isUpdating}
                                                    onClick={() =>
                                                        handleStatusChange(
                                                            request._id,
                                                            "approved"
                                                        )
                                                    }
                                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#191919] px-5 py-3 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#B8914C] disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    {isUpdating ? (
                                                        <LoaderCircle
                                                            size={16}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <CheckCircle2 size={16} />
                                                    )}
                                                    Approve application
                                                </button>

                                                <button
                                                    disabled={isUpdating}
                                                    onClick={() =>
                                                        handleStatusChange(
                                                            request._id,
                                                            "rejected"
                                                        )
                                                    }
                                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-xs font-semibold text-stone-600 transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    {isUpdating ? (
                                                        <LoaderCircle
                                                            size={16}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <XCircle size={16} />
                                                    )}
                                                    Reject application
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 text-xs text-stone-400">
                                                {request.status === "approved" ? (
                                                    <CheckCircle2
                                                        size={15}
                                                        className="text-emerald-600"
                                                    />
                                                ) : (
                                                    <XCircle
                                                        size={15}
                                                        className="text-rose-500"
                                                    />
                                                )}
                                                This application has been{" "}
                                                {request.status}.
                                            </div>
                                        )}
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                )}

                {/* Footer note */}
                {!loading && !error && requests.length > 0 && (
                    <p className="mt-8 text-center text-[11px] tracking-wide text-stone-400">
                        OWNER MANAGEMENT · {requests.length} TOTAL APPLICATION
                        {requests.length === 1 ? "" : "S"}
                    </p>
                )}
            </div>
        </div>
    );
};

export default OwnerRequests;
