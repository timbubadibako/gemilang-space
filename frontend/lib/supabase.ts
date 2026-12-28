import { unstable_cache } from "next/cache";

/**
 * Supabase Cloud Client Helper (Zero-dependency stdlib fetch over PostgREST)
 * Project: gemilang-space (Singapore - ap-southeast-1)
 */

export const CMS_CACHE_TAG = "cms-content";
export const CMS_REVALIDATE_SECONDS = 2592000; // 30 days — updated via on-demand revalidateTag/revalidatePath

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export interface SiteContentRow<T = unknown> {
  key: string;
  content: T;
  updated_at: string;
}

export type LeadSource = "contact_form" | "estimator_drawer" | "manual";
export type LeadStatus = "new" | "contacted" | "proposal" | "won" | "lost";

export interface BusinessLeadRow {
  id: string;
  source: LeadSource;
  name: string;
  email?: string | null;
  whatsapp?: string | null;
  company?: string | null;
  service_interest?: string | null;
  budget_estimate?: string | null;
  message?: string | null;
  status: LeadStatus;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ClientProjectRow {
  id: string;
  title: string;
  client_name: string;
  category: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "backlog" | "todo" | "in_progress" | "review" | "done";
  client_price: number;
  client_payment_status: "unpaid" | "dp_50" | "paid";
  dev_payout: number;
  payout_status: "unpaid" | "partial" | "paid";
  assigned_dev?: string;
  deadline?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * Standard Supabase REST API Caller
 */
export async function supabaseRest<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    useServiceRole?: boolean;
    headers?: Record<string, string>;
    revalidate?: number | false;
  } = {}
): Promise<{ data: T | null; error: string | null }> {
  const {
    method = "GET",
    body,
    useServiceRole = false,
    headers = {},
    revalidate,
  } = options;

  const key = useServiceRole && SUPABASE_SERVICE_KEY ? SUPABASE_SERVICE_KEY : SUPABASE_ANON_KEY;
  if (!SUPABASE_URL || !key) {
    return { data: null, error: "Supabase environment variables belum dikonfigurasi." };
  }
  const url = `${SUPABASE_URL}/rest/v1/${path.startsWith("/") ? path.slice(1) : path}`;

  const requestHeaders: Record<string, string> = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...headers,
  };

  const fetchOptions: RequestInit & { next?: { revalidate?: number | false } } = {
    method,
    headers: requestHeaders,
  };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  if (typeof revalidate !== "undefined") {
    fetchOptions.next = { revalidate };
  }

  try {
    const res = await fetch(url, fetchOptions);

    if (!res.ok) {
      const errText = await res.text();
      return { data: null, error: `Supabase Error (${res.status}): ${errText}` };
    }

    if (res.status === 204) {
      return { data: null, error: null };
    }

    const text = await res.text();
    const data = text ? (JSON.parse(text) as T) : null;
    return { data, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { data: null, error: message };
  }
}

/**
 * CMS Content Helpers
 */
export async function getCMSContentFromDB<T = unknown>(key: string): Promise<T | null> {
  const { data, error } = await supabaseRest<SiteContentRow<T>[]>(
    `site_content?key=eq.${encodeURIComponent(key)}&select=*`,
    { method: "GET" }
  );

  if (error || !data || data.length === 0) {
    return null;
  }

  return data[0].content;
}

export async function getAllCMSContentFromDB(): Promise<Record<string, unknown>> {
  const { data, error } = await supabaseRest<SiteContentRow[]>("site_content?select=*", {
    method: "GET",
  });

  if (error || !data) {
    return {};
  }

  const result: Record<string, unknown> = {};
  for (const row of data) {
    result[row.key] = row.content;
  }
  return result;
}

export async function upsertCMSContentToDB(
  key: string,
  content: unknown
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabaseRest(
    "site_content",
    {
      method: "POST",
      useServiceRole: true,
      headers: {
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: {
        key,
        content,
        updated_at: new Date().toISOString(),
      },
    }
  );

  if (error) {
    return { success: false, error };
  }

  return { success: true };
}

/**
 * Cached CMS Reader for Server Components (30-day ISR + On-Demand Tag Invalidation)
 */
export const getCachedCMSContent = unstable_cache(
  async (): Promise<Record<string, unknown>> => {
    return getAllCMSContentFromDB();
  },
  ["gemilang-cms-all"],
  {
    revalidate: CMS_REVALIDATE_SECONDS,
    tags: [CMS_CACHE_TAG],
  }
);

/**
 * Business Leads Helpers
 */
export async function getBusinessLeadsFromDB(): Promise<{
  data: BusinessLeadRow[];
  error: string | null;
}> {
  const { data, error } = await supabaseRest<BusinessLeadRow[]>(
    "business_leads?select=*&order=created_at.desc",
    {
      method: "GET",
      useServiceRole: true,
      revalidate: 0,
    }
  );

  return { data: data || [], error };
}

export async function createBusinessLeadInDB(
  payload: Omit<BusinessLeadRow, "id" | "status" | "created_at" | "updated_at"> & {
    status?: LeadStatus;
  }
): Promise<{ data: BusinessLeadRow | null; error: string | null }> {
  const { data, error } = await supabaseRest<BusinessLeadRow[]>("business_leads", {
    method: "POST",
    useServiceRole: true,
    headers: {
      Prefer: "return=representation",
    },
    body: {
      source: payload.source,
      name: payload.name,
      email: payload.email || null,
      whatsapp: payload.whatsapp || null,
      company: payload.company || null,
      service_interest: payload.service_interest || null,
      budget_estimate: payload.budget_estimate || null,
      message: payload.message || null,
      status: payload.status || "new",
      notes: payload.notes || null,
    },
  });

  if (error) {
    return { data: null, error };
  }
  return { data: data && data.length > 0 ? data[0] : null, error: null };
}

export async function updateBusinessLeadInDB(
  id: string,
  updates: Partial<Pick<BusinessLeadRow, "status" | "notes" | "budget_estimate" | "service_interest">>
): Promise<{ data: BusinessLeadRow | null; error: string | null }> {
  const { data, error } = await supabaseRest<BusinessLeadRow[]>(
    `business_leads?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      useServiceRole: true,
      headers: {
        Prefer: "return=representation",
      },
      body: {
        ...updates,
        updated_at: new Date().toISOString(),
      },
    }
  );

  if (error) {
    return { data: null, error };
  }
  return { data: data && data.length > 0 ? data[0] : null, error: null };
}

export async function deleteBusinessLeadInDB(
  id: string
): Promise<{ success: boolean; error: string | null }> {
  const { error } = await supabaseRest(
    `business_leads?id=eq.${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      useServiceRole: true,
    }
  );

  return { success: !error, error };
}
