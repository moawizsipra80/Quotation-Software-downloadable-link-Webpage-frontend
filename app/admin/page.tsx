"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { api } from "../../lib/api";

interface UserInfo {
  id: string;
  email: string;
  role: string;
  created_at: string;
}

interface PurchaseInfo {
  id: number;
  license_key: string;
  user_id: string;
  status: string;
  stripe_subscription_id: string;
  expires_at: string;
  created_at: string;
  devices_count: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"users" | "purchases">("users");
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  
  // Data States
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [purchases, setPurchases] = useState<PurchaseInfo[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Edit Subscription Modal States
  const [selectedSub, setSelectedSub] = useState<PurchaseInfo | null>(null);
  const [newStatus, setNewStatus] = useState("active");
  const [newExpiry, setNewExpiry] = useState("");
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    async function checkAdminAndFetch() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/signin");
          return;
        }
        
        // Fetch users to verify if user is admin
        setAuthLoading(false);
        await fetchData();
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to load dashboard data. Ensure you have administrator rights.");
        setLoading(false);
      }
    }
    checkAdminAndFetch();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      if (activeTab === "users") {
        const data = await api.get("/admin/users");
        setUsers(data);
      } else {
        const data = await api.get("/admin/purchases");
        setPurchases(data);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Access denied. Admin role required.");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: string, currentRole: string) => {
    const targetRole = currentRole === "admin" ? "user" : "admin";
    if (!confirm(`Are you sure you want to change this user's role to '${targetRole}'?`)) {
      return;
    }

    try {
      await api.put(`/admin/users/${userId}/role`, { role: targetRole });
      // Update local state
      setUsers(users.map(u => u.id === userId ? { ...u, role: targetRole } : u));
    } catch (err: any) {
      alert(err.message || "Failed to update role");
    }
  };

  const handleEditSubscription = (sub: PurchaseInfo) => {
    setSelectedSub(sub);
    setNewStatus(sub.status);
    setNewExpiry(sub.expires_at ? new Date(sub.expires_at).toISOString().slice(0, 16) : "");
  };

  const handleSaveSubscription = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSub) return;

    setModalLoading(true);
    try {
      const payload = {
        status: newStatus,
        expires_at: newExpiry ? new Date(newExpiry).toISOString() : null
      };
      
      const updated = await api.put(`/admin/subscriptions/${selectedSub.id}`, payload);
      
      // Update local list state
      setPurchases(purchases.map(p => p.id === selectedSub.id ? { 
        ...p, 
        status: updated.status, 
        expires_at: updated.expires_at 
      } : p));
      
      setSelectedSub(null);
    } catch (err: any) {
      alert(err.message || "Failed to update subscription");
    } finally {
      setModalLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Checking authorization...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen text-foreground px-6 py-24 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8 border-b border-border pb-6">
          <div>
            <span className="brutal-section-label mb-2">Management</span>
            <h1 className="brutal-heading text-4xl">Admin Portal</h1>
            <p className="text-muted-foreground mt-2">Manage customer roles, subscription licenses, and view purchase history.</p>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => router.push("/admin/blog")}
              className="brutal-btn brutal-btn-secondary px-5 py-2.5 text-sm"
            >
              Blog Manager
            </button>
            <button
              onClick={async () => {
                await supabase.auth.signOut();
                router.push("/signin");
              }}
              className="brutal-btn brutal-btn-primary bg-red-600 hover:bg-red-700 text-white border-red-600 px-5 py-2.5 text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {errorMsg ? (
          <div className="brutal-card p-8 text-center max-w-2xl mx-auto my-12">
            <h2 className="brutal-heading text-2xl text-red-500 mb-4">Access Restricted</h2>
            <p className="mb-6 font-medium">{errorMsg}</p>
            <button onClick={() => router.push("/")} className="brutal-btn brutal-btn-primary px-6 py-3">
              Return Home
            </button>
          </div>
        ) : (
          <div>
            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-border pb-1">
              <button
                onClick={() => setActiveTab("users")}
                className={`pb-3 px-4 font-bold text-sm transition-all ${
                  activeTab === "users"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                Users & Roles
              </button>
              <button
                onClick={() => setActiveTab("purchases")}
                className={`pb-3 px-4 font-bold text-sm transition-all ${
                  activeTab === "purchases"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                Purchases & Subscriptions
              </button>
            </div>

            {loading ? (
              <div className="p-12 text-center">
                <p className="font-semibold text-lg animate-pulse">Loading directory details...</p>
              </div>
            ) : activeTab === "users" ? (
              <div className="brutal-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-muted/50 border-b border-border text-sm font-bold">
                        <th className="p-4">User ID / UUID</th>
                        <th className="p-4">Email Address</th>
                        <th className="p-4">Role</th>
                        <th className="p-4">Created Date</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-muted/10">
                          <td className="p-4 font-mono text-xs">{user.id}</td>
                          <td className="p-4 font-medium">{user.email}</td>
                          <td className="p-4">
                            <span className={`inline-block px-2.5 py-1 text-xs font-bold rounded-full border ${
                              user.role === "admin" 
                                ? "bg-green-500/10 border-green-500 text-green-600" 
                                : "bg-zinc-500/10 border-zinc-300 text-zinc-600"
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="p-4 text-muted-foreground">
                            {new Date(user.created_at).toLocaleDateString()}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleRoleChange(user.id, user.role)}
                              className="brutal-btn brutal-btn-secondary px-3 py-1.5 text-xs"
                            >
                              Toggle Role
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="brutal-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-muted/50 border-b border-border text-sm font-bold">
                        <th className="p-4">License Key</th>
                        <th className="p-4">Stripe Sub ID</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Expires At</th>
                        <th className="p-4">Devices Active</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                      {purchases.map((lic) => (
                        <tr key={lic.id} className="hover:bg-muted/10">
                          <td className="p-4 font-mono text-xs font-semibold">{lic.license_key}</td>
                          <td className="p-4 font-mono text-xs text-muted-foreground">
                            {lic.stripe_subscription_id || "N/A"}
                          </td>
                          <td className="p-4">
                            <span className={`inline-block px-2.5 py-1 text-xs font-bold rounded-full border ${
                              lic.status === "active" 
                                ? "bg-green-500/10 border-green-500 text-green-600" 
                                : lic.status === "expired"
                                ? "bg-orange-500/10 border-orange-400 text-orange-600"
                                : "bg-red-500/10 border-red-500 text-red-600"
                            }`}>
                              {lic.status}
                            </span>
                          </td>
                          <td className="p-4 text-muted-foreground">
                            {lic.expires_at ? new Date(lic.expires_at).toLocaleDateString() : "Never"}
                          </td>
                          <td className="p-4 font-medium">{lic.devices_count} / 2</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleEditSubscription(lic)}
                              className="brutal-btn brutal-btn-secondary px-3 py-1.5 text-xs"
                            >
                              Edit Sub
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Subscription Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="brutal-card w-full max-w-md bg-background p-6 space-y-6">
            <h2 className="brutal-heading text-xl">Edit Subscription Status</h2>
            <p className="text-sm font-mono text-muted-foreground break-all">Key: {selectedSub.license_key}</p>
            
            <form onSubmit={handleSaveSubscription} className="space-y-4">
              <div>
                <label className="brutal-label">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="brutal-input mt-2 bg-background"
                >
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="canceled">Canceled</option>
                </select>
              </div>

              <div>
                <label className="brutal-label">Expiration Date</label>
                <input
                  type="datetime-local"
                  value={newExpiry}
                  onChange={(e) => setNewExpiry(e.target.value)}
                  className="brutal-input mt-2 bg-background"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  disabled={modalLoading}
                  className="brutal-btn brutal-btn-primary flex-1 py-2 text-sm disabled:opacity-50"
                >
                  {modalLoading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSub(null)}
                  className="brutal-btn brutal-btn-secondary flex-1 py-2 text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
