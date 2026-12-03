import { api } from "./api";

export type DashboardSourceStatus = "connected" | "not_connected" | "error";

export interface DashboardSource<T> {
  status: DashboardSourceStatus;
  updatedAt: string;
  message?: string;
  data: T | null;
}

export interface LiveDashboardOverview {
  generatedAt: string;
  sources: {
    internal: DashboardSource<{
      totalPages: number;
      totalPosts: number;
      totalEnquiries: number;
      enquiriesMtd: number;
      totalRequests: number;
      growth: { posts: number | null; enquiriesMtd: number | null };
      recentSubmissions: Array<{ id: string; name: string; type: string; city?: string; createdAt: string }>;
      topLocations: Array<{ city: string; count: number }>;

      actionRequired?: {
        exhibitor: number;
        buyer: number;
        sponsor: number;
        visitor: number;
      };
    }>;
    analytics: DashboardSource<{
      users: number;
      sessions: number;
      pageViews: number;
      averageSessionSeconds: number;
      bounceRate: number;
      conversions: number;
      daily: Array<{ date: string; users: number; pageViews: number }>;
      pages: Array<{ path: string; views: number; visitors: number; averageSessionSeconds: number; bounceRate: number }>;
      growth: { users: number | null; sessions: number | null; pageViews: number | null; averageSession: number | null; bounceRate: number | null; conversionRate: number | null };
    }>;
    searchConsole: DashboardSource<{
      clicks: number;
      impressions: number;
      ctr: number;
      position: number;
      growth: { clicks: number | null; impressions: number | null; ctr: number | null; position: number | null };
      queries: Array<{ query: string; clicks: number; impressions: number; ctr: number; position: number }>;
      daily: Array<{ date: string; clicks: number; impressions: number }>;
      range: { startDate: string; endDate: string };
    }>;
    pageSpeed: DashboardSource<{
      strategy: "mobile" | "desktop";
      lighthouseAvailable: boolean;
      performanceScore: number;
      seoScore: number;
      lcp: number | null;
      inp: number | null;
      cls: number | null;
      fcp: number | null;
      ttfb: number | null;
      tbt: number | null;
      seoChecks: Array<{
        key: string;
        label: string;
        status: "good" | "needs_work" | "not_checked";
        score: number | null;
      }>;
    }>;
    indexCoverage: DashboardSource<{
      indexed: number;
      total: number;
      notIndexed: number;
      urls: Array<{ url: string; indexed: boolean; coverageState?: string }>;
    }>;
    siteStatus: DashboardSource<{
      online: boolean;
      responseTimeMs: number;
      httpStatus: number;
      sslValid: boolean;
      sslExpiresAt: string | null;
      sslIssuer: string | null;
      certificateDaysRemaining: number | null;
      finalUrl: string;
      redirected: boolean;
      ipAddress: string | null;
      securityHeaders: { present: number; total: number };
      nodeVersion: string;
    }>;
  };
}

const emptyAnalyticsData = {
  users: 0,
  sessions: 0,
  pageViews: 0,
  averageSessionSeconds: 0,
  bounceRate: 0,
  conversions: 0,
  daily: [],
  pages: [],
  growth: { users: null, sessions: null, pageViews: null, averageSession: null, bounceRate: null, conversionRate: null },
};

const emptySearchConsoleData = {
  clicks: 0,
  impressions: 0,
  ctr: 0,
  position: 0,
  growth: { clicks: null, impressions: null, ctr: null, position: null },
  queries: [],
  daily: [],
  range: { startDate: "", endDate: "" },
};

const emptyPageSpeedData = {
  strategy: "mobile" as const,
  lighthouseAvailable: false,
  performanceScore: 0,
  seoScore: 0,
  lcp: null,
  inp: null,
  cls: null,
  fcp: null,
  ttfb: null,
  tbt: null,
  seoChecks: [],
};

const emptyIndexCoverageData = {
  indexed: 0,
  total: 0,
  notIndexed: 0,
  urls: [],
};

const emptySiteStatusData = {
  online: false,
  responseTimeMs: 0,
  httpStatus: 0,
  sslValid: false,
  sslExpiresAt: null,
  sslIssuer: null,
  certificateDaysRemaining: null,
  finalUrl: "",
  redirected: false,
  ipAddress: null,
  securityHeaders: { present: 0, total: 0 },
  nodeVersion: process.version || "v22",
};

const createEmptySource = <T>(data: T) => ({
  status: "not_connected" as const,
  updatedAt: new Date().toISOString(),
  message: "Backend unavailable or integration not configured",
  data,
});

export const dashboardApi = {
  overview: async (): Promise<LiveDashboardOverview> => {
    try {
      const res = await api.get<LiveDashboardOverview | null>("/dashboard/overview");
      if (res && res.sources && res.sources.internal && res.sources.internal.data) {
        return res;
      }
    } catch (err) {
      console.warn("Failed to load /dashboard/overview from backend:", err);
    }

    const now = new Date().toISOString();
    return {
      generatedAt: now,
      sources: {
        internal: {
          status: "connected",
          updatedAt: now,
          data: {
            totalPages: 0,
            totalPosts: 0,
            totalEnquiries: 0,
            enquiriesMtd: 0,
            totalRequests: 0,
            growth: { posts: 0, enquiriesMtd: 0 },
            recentSubmissions: [],
            topLocations: [],
          },
        },
        analytics: createEmptySource(emptyAnalyticsData),
        searchConsole: createEmptySource(emptySearchConsoleData),
        pageSpeed: createEmptySource(emptyPageSpeedData),
        indexCoverage: createEmptySource(emptyIndexCoverageData),
        siteStatus: createEmptySource(emptySiteStatusData),
      },
    };
  },
  pageSpeed: async (): Promise<LiveDashboardOverview["sources"]["pageSpeed"]> => {
    try {
      const res = await api.get<LiveDashboardOverview["sources"]["pageSpeed"]>("/dashboard/pagespeed");
      if (res && res.data) return res;
    } catch {}
    return createEmptySource(emptyPageSpeedData);
  },
  indexCoverage: async (): Promise<LiveDashboardOverview["sources"]["indexCoverage"]> => {
    try {
      const res = await api.get<LiveDashboardOverview["sources"]["indexCoverage"]>("/dashboard/index-coverage");
      if (res && res.data) return res;
    } catch {}
    return createEmptySource(emptyIndexCoverageData);
  },
  siteStatus: async (): Promise<LiveDashboardOverview["sources"]["siteStatus"]> => {
    try {
      const res = await api.get<LiveDashboardOverview["sources"]["siteStatus"]>("/dashboard/site-status");
      if (res && res.data) return res;
    } catch {}
    return createEmptySource(emptySiteStatusData);
  },
};
