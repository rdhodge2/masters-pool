import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TIER_DATA } from "@/data/tiers";
import { useAuth } from "@/hooks/useAuth";
import { useTeams } from "@/hooks/useTeams";
import { useGolfStore } from "@/store/useGolfStore";
import type { Team } from "@/types/golf";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Login Prompt ──────────────────────────────────────────────────────────────

function LoginPrompt({
  onLogin,
  loading,
}: {
  onLogin: () => void;
  loading: boolean;
}) {
  return (
    <div
      className="py-16 flex flex-col items-center text-center space-y-6 fade-in"
      data-ocid="admin-login-prompt"
    >
      <div
        className="w-24 h-24 rounded-full border-2 flex items-center justify-center"
        style={{
          backgroundColor: "oklch(0.38 0.12 155 / 0.08)",
          borderColor: "oklch(0.38 0.12 155 / 0.30)",
        }}
      >
        <Lock size={36} style={{ color: "oklch(0.70 0.12 67)" }} />
      </div>

      <div className="space-y-3 max-w-sm mx-auto">
        <h3
          className="font-display text-2xl font-bold"
          style={{ color: "oklch(0.38 0.12 155)" }}
        >
          Admin Sign In
        </h3>
        <p
          className="text-sm font-body leading-relaxed"
          style={{ color: "oklch(0.35 0 0 / 0.75)" }}
        >
          Sign in with Internet Identity to manage pool teams — add, edit, or
          remove participants.
        </p>
        {loading ? (
          <div
            className="rounded-lg px-4 py-3 border fade-in"
            style={{
              backgroundColor: "oklch(0.38 0.12 155 / 0.06)",
              borderColor: "oklch(0.38 0.12 155 / 0.25)",
            }}
          >
            <p
              className="text-xs font-body"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              Complete sign-in in the popup window. If the popup didn't open,
              check your browser's pop-up blocker.
            </p>
          </div>
        ) : (
          <p
            className="text-xs font-body rounded-lg px-4 py-3 border"
            style={{
              color: "oklch(0.52 0.01 88)",
              backgroundColor: "oklch(0.94 0.006 88 / 0.6)",
              borderColor: "oklch(0.88 0.008 85)",
            }}
          >
            Internet Identity is a secure, password-free authentication system.
            You'll be redirected to sign in and then returned here
            automatically.
          </p>
        )}
      </div>

      <div className="gold-divider w-32" />

      <div className="flex flex-col items-center gap-3">
        <Button
          type="button"
          onClick={onLogin}
          disabled={loading}
          size="lg"
          className="font-body gap-2.5 px-8 py-3 text-base transition-smooth hover:opacity-90 font-semibold"
          style={{
            backgroundColor: "oklch(0.38 0.12 155)",
            color: "oklch(0.995 0.003 88)",
            boxShadow: loading
              ? "none"
              : "0 4px 16px oklch(0.38 0.12 155 / 0.30)",
            opacity: loading ? 0.7 : 1,
          }}
          data-ocid="btn-login"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <LogIn size={18} />
          )}
          {loading
            ? "Waiting for Internet Identity…"
            : "Sign in with Internet Identity"}
        </Button>
      </div>

      <p className="text-xs font-body" style={{ color: "oklch(0.60 0.01 88)" }}>
        Only the pool admin can sign in and make changes.
      </p>
    </div>
  );
}

// ─── Team Form ─────────────────────────────────────────────────────────────────

interface TeamFormData {
  ownerName: string;
  picks: string[];
}

function TeamForm({
  initial,
  onSave,
  onCancel,
  isEditing,
  saving,
}: {
  initial?: TeamFormData;
  onSave: (data: TeamFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
  saving?: boolean;
}) {
  const [form, setForm] = useState<TeamFormData>(
    initial ?? { ownerName: "", picks: Array(6).fill("") },
  );
  const [errors, setErrors] = useState<string[]>([]);

  function validate(): boolean {
    const errs: string[] = [];
    if (!form.ownerName.trim()) errs.push("Owner name is required.");

    form.picks.forEach((pick, i) => {
      if (!pick) errs.push(`Tier ${i + 1} pick is required.`);
    });

    const filled = form.picks.filter(Boolean);
    const unique = new Set(filled);
    if (unique.size !== filled.length) {
      errs.push("Each player can only be selected once across all tiers.");
    }

    setErrors(errs);
    return errs.length === 0;
  }

  function handleSubmit() {
    if (validate()) onSave(form);
  }

  return (
    <div
      className="rounded-xl p-5 space-y-5 shadow-card fade-in border"
      style={{
        backgroundColor: "oklch(0.995 0.003 88)",
        borderColor: "oklch(0.70 0.12 67 / 0.30)",
      }}
      data-ocid="team-form"
    >
      <div className="flex items-center gap-2">
        <div
          className="w-1 h-5 rounded-full"
          style={{ backgroundColor: "oklch(0.70 0.12 67)" }}
        />
        <p
          className="font-display text-base font-semibold"
          style={{ color: "oklch(0.38 0.12 155)" }}
        >
          {isEditing ? "Edit Team" : "Add New Team"}
        </p>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="owner-name"
          className="font-body text-sm font-medium"
          style={{ color: "oklch(0.20 0 0)" }}
        >
          Owner Name
        </Label>
        <Input
          id="owner-name"
          value={form.ownerName}
          onChange={(e) =>
            setForm((f) => ({ ...f, ownerName: e.target.value }))
          }
          placeholder="e.g. Augusta Fanatic"
          className="font-body bg-background border-input"
          data-ocid="input-owner-name"
        />
      </div>

      <div className="space-y-3">
        <p
          className="font-body text-sm font-medium"
          style={{ color: "oklch(0.20 0 0)" }}
        >
          Player Picks{" "}
          <span className="text-muted-foreground font-normal">
            (one per tier)
          </span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TIER_DATA.map((tier, i) => (
            <div key={tier.tier} className="space-y-1">
              <Label
                htmlFor={`tier-${tier.tier}`}
                className="text-xs text-muted-foreground font-body"
              >
                {tier.label}
              </Label>
              <select
                id={`tier-${tier.tier}`}
                value={form.picks[i]}
                onChange={(e) => {
                  const picks = [...form.picks];
                  picks[i] = e.target.value;
                  setForm((f) => ({ ...f, picks }));
                }}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                style={{ color: "oklch(0.20 0 0)" }}
                data-ocid={`select-tier-${tier.tier}`}
              >
                <option value="">— Select player —</option>
                {tier.players.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {errors.length > 0 && (
        <div
          className="flex items-start gap-2 p-3 rounded-lg border text-sm font-body fade-in"
          style={{
            backgroundColor: "oklch(0.55 0.22 25 / 0.08)",
            borderColor: "oklch(0.55 0.22 25 / 0.30)",
            color: "oklch(0.45 0.18 25)",
          }}
          data-ocid="form-errors"
        >
          <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
          <ul className="space-y-0.5 list-none">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-2 justify-end pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
          className="font-body"
          data-ocid="btn-cancel-form"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="font-body gap-1.5 transition-smooth hover:opacity-90"
          style={{
            backgroundColor: "oklch(0.70 0.12 67)",
            color: "oklch(0.10 0 0)",
          }}
          data-ocid="btn-save-team"
        >
          {saving ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Plus size={14} />
          )}
          {isEditing ? "Update Team" : "Save Team"}
        </Button>
      </div>
    </div>
  );
}

// ─── Delete Confirmation Dialog ────────────────────────────────────────────────

function DeleteDialog({
  team,
  onConfirm,
  onCancel,
}: {
  team: Team;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent
        className="bg-card border-border font-body"
        data-ocid="delete-dialog"
      >
        <AlertDialogHeader>
          <AlertDialogTitle
            className="font-display"
            style={{ color: "oklch(0.38 0.12 155)" }}
          >
            Remove Team?
          </AlertDialogTitle>
          <AlertDialogDescription className="font-body text-muted-foreground">
            This will permanently remove{" "}
            <span
              className="font-semibold"
              style={{ color: "oklch(0.20 0 0)" }}
            >
              {team.ownerName}
            </span>
            's team from the pool. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            className="font-body"
            data-ocid="btn-delete-cancel"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-body"
            data-ocid="btn-delete-confirm"
          >
            <Trash2 size={14} className="mr-1.5" />
            Remove Team
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// ─── Admin Page ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { isAuthenticated, authState, login, logout } = useAuth();
  const { teams, teamsLoading, addTeam, updateTeam, deleteTeam } = useTeams();
  const principalId = useGolfStore((s) => s.principalId);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingTeam, setDeletingTeam] = useState<Team | null>(null);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  function handleLogin() {
    login();
  }

  function handleCopyPrincipal() {
    if (!principalId) return;
    navigator.clipboard.writeText(principalId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  async function handleAddTeam(data: TeamFormData) {
    setSaving(true);
    try {
      await addTeam({
        id: `team-${Date.now()}`,
        ownerName: data.ownerName,
        picks: data.picks,
      });
      setShowForm(false);
      toast.success(`${data.ownerName}'s team added to the pool!`);
    } catch {
      toast.error("Failed to add team. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateTeam(id: string, data: TeamFormData) {
    setSaving(true);
    try {
      await updateTeam({ id, ownerName: data.ownerName, picks: data.picks });
      setEditingId(null);
      toast.success(`${data.ownerName}'s team updated!`);
    } catch {
      toast.error("Failed to update team. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deletingTeam) return;
    setSaving(true);
    try {
      await deleteTeam(deletingTeam.id);
      toast.success(`Removed ${deletingTeam.ownerName}'s team.`);
      setDeletingTeam(null);
    } catch {
      toast.error("Failed to remove team. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // Not logged in — show login prompt
  if (!isAuthenticated) {
    return (
      <div className="fade-in" data-ocid="admin-page">
        <div className="mb-6">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold"
            style={{ color: "oklch(0.38 0.12 155)" }}
          >
            Admin
          </h2>
        </div>
        <LoginPrompt
          onLogin={handleLogin}
          loading={authState === "authenticating"}
        />
      </div>
    );
  }

  // ─── Full Admin Panel (authorized) ────────────────────────────────────────

  const editingTeam = editingId
    ? teams.find((t) => t.id === editingId)
    : undefined;

  return (
    <div className="fade-in space-y-6" data-ocid="admin-page">
      {deletingTeam && (
        <DeleteDialog
          team={deletingTeam}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingTeam(null)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="min-w-0">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold"
            style={{ color: "oklch(0.38 0.12 155)" }}
          >
            Admin Panel
          </h2>
          {principalId && (
            <div className="flex items-center gap-1.5 mt-1">
              <p
                className="text-xs font-mono truncate max-w-[180px]"
                style={{ color: "oklch(0.52 0.01 88)" }}
              >
                {principalId.slice(0, 20)}…
              </p>
              <button
                type="button"
                onClick={handleCopyPrincipal}
                className="flex-shrink-0 p-0.5 rounded transition-smooth"
                style={{ color: "oklch(0.60 0.01 88)" }}
                aria-label="Copy your principal ID"
                data-ocid="btn-copy-principal-header"
              >
                {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
              </button>
            </div>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={logout}
          className="font-body gap-2 text-sm"
          data-ocid="btn-logout"
        >
          <LogOut size={14} />
          Sign out
        </Button>
      </div>

      <div className="gold-divider" />

      {!showForm && editingId === null && (
        <Button
          type="button"
          onClick={() => setShowForm(true)}
          disabled={teamsLoading || saving}
          className="font-body gap-2 transition-smooth hover:opacity-90"
          style={{
            backgroundColor: "oklch(0.38 0.12 155)",
            color: "oklch(0.995 0.003 88)",
          }}
          data-ocid="btn-add-team"
        >
          <Plus size={16} />
          Add New Team
        </Button>
      )}

      {showForm && (
        <TeamForm
          onSave={handleAddTeam}
          onCancel={() => setShowForm(false)}
          saving={saving}
        />
      )}

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
          <Users size={14} />
          <span>
            {teams.length} team{teams.length !== 1 ? "s" : ""} registered
          </span>
          {teamsLoading && <Loader2 size={12} className="animate-spin ml-1" />}
        </div>

        {teamsLoading && teams.length === 0 ? (
          <div
            className="py-12 flex flex-col items-center text-center space-y-3 rounded-xl border"
            style={{ borderColor: "oklch(0.88 0.008 85)" }}
            data-ocid="admin-loading"
          >
            <Loader2
              size={24}
              className="animate-spin"
              style={{ color: "oklch(0.38 0.12 155 / 0.50)" }}
            />
            <p className="text-muted-foreground font-body text-sm">
              Loading teams from backend…
            </p>
          </div>
        ) : teams.length === 0 ? (
          <div
            className="py-12 flex flex-col items-center text-center space-y-3 rounded-xl border-2 border-dashed"
            style={{ borderColor: "oklch(0.88 0.008 85)" }}
            data-ocid="admin-empty"
          >
            <Users size={28} className="text-muted-foreground/50" />
            <p className="text-muted-foreground font-body text-sm">
              No teams yet. Add the first one above.
            </p>
          </div>
        ) : (
          teams.map((team) =>
            editingId === team.id && editingTeam ? (
              <TeamForm
                key={team.id}
                initial={{
                  ownerName: editingTeam.ownerName,
                  picks: [...editingTeam.picks],
                }}
                onSave={(data) => handleUpdateTeam(team.id, data)}
                onCancel={() => setEditingId(null)}
                isEditing
                saving={saving}
              />
            ) : (
              <AdminTeamCard
                key={team.id}
                team={team}
                onEdit={() => {
                  setShowForm(false);
                  setEditingId(team.id);
                }}
                onDelete={() => setDeletingTeam(team)}
                disabled={teamsLoading || saving}
              />
            ),
          )
        )}
      </div>
    </div>
  );
}

// ─── Admin Team Card ───────────────────────────────────────────────────────────

function AdminTeamCard({
  team,
  onEdit,
  onDelete,
  disabled,
}: {
  team: Team;
  onEdit: () => void;
  onDelete: () => void;
  disabled?: boolean;
}) {
  return (
    <div
      className="rounded-xl p-4 flex items-start justify-between gap-3 transition-smooth shadow-card border"
      style={{
        backgroundColor: "oklch(0.995 0.003 88)",
        borderColor: "oklch(0.88 0.008 85)",
        opacity: disabled ? 0.7 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled)
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "oklch(0.70 0.12 67 / 0.35)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "oklch(0.88 0.008 85)";
      }}
      data-ocid={`admin-team-row-${team.id}`}
    >
      <div className="min-w-0 flex-1">
        <p
          className="font-display font-semibold"
          style={{ color: "oklch(0.20 0 0)" }}
        >
          {team.ownerName}
        </p>
        <div className="flex flex-wrap gap-1 mt-2">
          {team.picks.map((pick, idx) => (
            <Badge
              key={`${team.id}-${pick}`}
              variant="outline"
              className="text-[10px] font-body"
              style={{
                borderColor: "oklch(0.88 0.008 85)",
                color: "oklch(0.52 0.01 88)",
              }}
            >
              T{idx + 1}: {pick}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className="p-1.5 rounded-md transition-smooth disabled:opacity-50"
          style={{ color: "oklch(0.52 0.01 88)" }}
          onMouseEnter={(e) => {
            if (!disabled) {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.38 0.12 155 / 0.08)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "oklch(0.70 0.12 67)";
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "transparent";
            (e.currentTarget as HTMLButtonElement).style.color =
              "oklch(0.52 0.01 88)";
          }}
          aria-label={`Edit ${team.ownerName}'s team`}
          data-ocid={`btn-edit-team-${team.id}`}
        >
          <Pencil size={14} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          disabled={disabled}
          className="p-1.5 rounded-md transition-smooth disabled:opacity-50"
          style={{ color: "oklch(0.52 0.01 88)" }}
          onMouseEnter={(e) => {
            if (!disabled) {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.55 0.22 25 / 0.08)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "oklch(0.50 0.20 25)";
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "transparent";
            (e.currentTarget as HTMLButtonElement).style.color =
              "oklch(0.52 0.01 88)";
          }}
          aria-label={`Delete ${team.ownerName}'s team`}
          data-ocid={`btn-delete-team-${team.id}`}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
