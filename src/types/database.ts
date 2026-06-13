export type ContractStatus = "open" | "locked" | "pending_resolution" | "resolved" | "cancelled";
export type ContractOutcome = "yes" | "no" | "invalid";
export type VerificationType = "manual_proof" | "peer_consensus" | "github" | "strava" | "todoist";

export type Profile = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  points_balance: number;
  streak_count: number;
  created_at: string;
};

export type Contract = {
  id: string;
  creator_id: string;
  subject_id: string;
  title: string;
  description: string | null;
  metric: Record<string, unknown>;
  verification: VerificationType;
  deadline_at: string;
  lock_at: string;
  status: ContractStatus;
  outcome: ContractOutcome | null;
  yes_pool: number;
  no_pool: number;
  visibility: "friends" | "private" | "public";
  created_at: string;
};
