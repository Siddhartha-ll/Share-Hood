import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";

export default function Requests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(() => api("/community/requests").then((data) => setRequests(data.requests || []))
    .catch((err) => setError(err.message || "Unable to load requests.")), []);
  useEffect(() => { load().finally(() => setLoading(false)); }, [load]);
  async function respond(id, status) {
    try {
      await api(`/community/requests/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      setRequests((items) => items.map((item) => Number(item.id) === Number(id) ? { ...item, status } : item));
    } catch (err) { setError(err.message || "Unable to update request."); }
  }
  const received = requests.filter((item) => Number(item.owner_id) === Number(user?.id));
  const sent = requests.filter((item) => Number(item.requester_id) === Number(user?.id));
  const RequestCard = ({ item, incoming }) => <article className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><h3 className="font-semibold text-slate-900">{item.listing_title}</h3><span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-700">{item.status}</span></div><p className="mt-2 text-sm text-slate-600">{incoming ? `From ${item.requester_name}` : `To ${item.owner_name}`}</p><p className="mt-3 text-sm leading-6 text-slate-700">{item.message}</p><p className="mt-3 text-xs text-slate-400">{new Date(item.created_at).toLocaleDateString()}</p>{incoming && item.status === "pending" && <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3"><button onClick={() => respond(item.id, "accepted")} className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white">Accept</button><button onClick={() => respond(item.id, "declined")} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Decline</button></div>}</article>;
  return <div><h1 className="text-2xl font-bold text-slate-900">Requests</h1><p className="mt-1 text-sm text-slate-500">Track requests you have sent and manage requests for your listings.</p>{error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}{loading ? <p className="mt-6 text-sm text-slate-500">Loading requests...</p> : <div className="mt-7 grid gap-8 xl:grid-cols-2"><section><h2 className="mb-3 text-lg font-bold text-slate-900">Received</h2>{received.length ? <div className="space-y-3">{received.map((item) => <RequestCard key={item.id} item={item} incoming />)}</div> : <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">You have not received any requests.</p>}</section><section><h2 className="mb-3 text-lg font-bold text-slate-900">Sent</h2>{sent.length ? <div className="space-y-3">{sent.map((item) => <RequestCard key={item.id} item={item} />)}</div> : <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">You have not sent any requests yet.</p>}</section></div>}</div>;
}
