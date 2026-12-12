import {
  Activity,
  AudioLines,
  BarChart3,
  BellRing,
  BookOpen,
  BookOpenText,
  Bot,
  BrainCircuit,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ClipboardList,
  Coins,
  DatabaseBackup,
  FileCode,
  FileSearch,
  FileText,
  FolderTree,
  GalleryHorizontalEnd,
  Gauge,
  Handshake,
  Hash,
  Headset,
  History,
  Inbox,
  IndianRupee,
  KeyRound,
  KeySquare,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Link2,
  ListChecks,
  ListTree,
  LockKeyhole,
  Mail,
  MapPinned,
  MessageCircle,
  MessageSquare,
  MessageSquareText,
  MessagesSquare,
  Mic,
  Network,
  Newspaper,
  Package,
  PhoneCall,
  PhoneForwarded,
  PhoneIncoming,
  PhoneOutgoing,
  PieChart,
  Receipt,
  Route,
  Router,
  Rss,
  ScrollText,
  SearchCheck,
  Server,
  Settings,
  Settings2,
  ShieldBan,
  ShieldCheck,
  ShoppingBag,
  Star,
  UserCheck,
  UserCog,
  Users,
  UsersRound,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href?: string;
  icon: LucideIcon;
  disabled?: boolean;
  badge?: string;
  // Shown as a dropdown under this item (the item itself then has no href)
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Main Navigation",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "General Enquiries", href: "/general-enquiries", icon: Mail },
      { label: "Product & Quotation Enquiries", href: "/enquiries", icon: FileText, badge: "NEW" },
      { label: "Contact Us Messages", href: "/contact-us", icon: MessageSquareText },
      { label: "Communication / Follow-ups", href: "/communication", icon: MessageSquare, badge: "NEW" },
    ],
  },
  {
    title: "Sales & Orders",
    items: [
      { label: "Orders", href: "/orders", icon: ShoppingBag, badge: "NEW" },
      { label: "Invoices", href: "/invoices", icon: Receipt, badge: "NEW" },
      { label: "Product Categories", href: "/categories", icon: FolderTree, badge: "NEW" },
      { label: "Product Reviews", href: "/product-reviews", icon: Star, badge: "NEW" },
      { label: "Leads CRM", href: "/leads", icon: Users, badge: "NEW" },
      { label: "Business Reports", href: "/reports", icon: BarChart3, badge: "NEW" },
    ],
  },
  {
    title: "AI Chatbot",
    items: [
      // Same pages and order as the Design House admin. Inbox & Leads (team follow-up) is still at /chatbot/inbox,
      // linked from Chatbot Overview and Reports.
      { label: "Chatbot Overview", href: "/chatbot/overview", icon: Bot, badge: "NEW" },
      { label: "Chat Visitors", href: "/chatbot/visitors", icon: ShieldBan },
      { label: "Chat Conversations", href: "/chatbot/conversations", icon: MessagesSquare },
      { label: "Chatbot Leads", href: "/chatbot/leads", icon: UserCheck },
      { label: "Chatbot Manager", href: "/chatbot/manager", icon: UserCog },
      { label: "AI Training", href: "/chatbot/training", icon: BrainCircuit, badge: "NEW" },
      { label: "Reports", href: "/chatbot/reports", icon: BarChart3 },
      { label: "Chatbot Usage", href: "/chatbot/usage", icon: IndianRupee, badge: "NEW" },
      { label: "Cost Analytics", href: "/chatbot/costs", icon: Coins, badge: "NEW" },
      { label: "Chatbot Settings", href: "/chatbot/settings", icon: Settings2, badge: "NEW" },
      // Who speaks for Shilpa Sharma (ElevenLabs, Cartesia, Sarvam), the voice of each, and hearing it (27 Nov 2026)
      { label: "Voice Studio", href: "/chatbot/voice", icon: AudioLines, badge: "NEW" },
      { label: "Service Keys & Credits", href: "/chatbot/keys", icon: KeyRound, badge: "NEW" },
      // Cartesia accounts lined up for her voice: one used up, the next speaks (28 Nov 2026)
      { label: "Cartesia Keys", href: "/chatbot/cartesia-keys", icon: KeySquare, badge: "NEW" },
      { label: "Demo Bot", href: "/chatbot/demo", icon: Workflow, badge: "DEV" },
      // Developers: two voices in the room — what the voice call keeps (the visitor) and leaves out (30 Nov 2026)
      { label: "Voice Separation", href: "/chatbot/voices", icon: UsersRound, badge: "DEV" },
      // Developers: a WhatsApp alert when a chat goes off-topic (coding, the chatbot's system, flirting, abuse)
      { label: "Off-topic Alerts", href: "/chatbot/alerts", icon: BellRing, badge: "DEV" },
      // Developers: inspect and edit every WhatsApp message sent to visitors and admins (Opus + AiSensy)
      { label: "WhatsApp Templates", href: "/chatbot/whatsapp-templates", icon: MessageCircle, badge: "DEV" },
    ],
  },
  {
    // Phone calls with the AI agents (Shilpa Sharma, Plivo): the same knowledge as the chatbot, plus each agent's own
    // greeting, instructions, files and voice
    title: "AI Calling",
    items: [
      { label: "Calling Overview", href: "/calling/overview", icon: PhoneCall, badge: "NEW" },
      { label: "Voice Agents", href: "/calling/agents", icon: Headset, badge: "NEW" },
      { label: "Knowledge Base", href: "/calling/knowledge", icon: BookOpen },
      { label: "Telephony", href: "/calling/telephony", icon: Router },
      { label: "Phone Numbers", href: "/calling/numbers", icon: Hash },
      { label: "Inbound Calls", href: "/calling/inbound", icon: PhoneIncoming },
      { label: "Outbound Calls", href: "/calling/outbound", icon: PhoneOutgoing },
      // Bulk Calling, all of it (5 Dec 2026): the overview, the lists, every call's result, the recordings, and how it works
      {
        label: "Bulk Calling",
        icon: ListChecks,
        badge: "NEW",
        children: [
          { label: "Overview", href: "/calling/bulk/overview", icon: PieChart },
          { label: "Calling Lists", href: "/calling/campaigns", icon: ListChecks },
          { label: "Call Results", href: "/calling/bulk/calls", icon: ClipboardList },
          { label: "Recordings", href: "/calling/bulk/recordings", icon: Mic },
          { label: "How it works", href: "/calling/bulk/flow", icon: Workflow },
        ],
      },
      { label: "Call Details", href: "/calling/calls", icon: ScrollText },
      // What was said on each call, as a chat, with its recording
      { label: "Call Conversations", href: "/calling/conversations", icon: MessagesSquare, badge: "NEW" },
      // Everyone Shilpa Sharma has talked with on the phone: forget one (she asks their name again) or delete their data
      { label: "Caller History", href: "/calling/callers", icon: UsersRound, badge: "NEW" },
      { label: "Call Recordings", href: "/calling/recordings", icon: Mic },
      // People from phone calls who gave their name or need, or asked for a call back ("Call Leads" until 27 Nov 2026)
      { label: "Phone Leads & Callbacks", href: "/calling/leads", icon: UserCheck },
      { label: "API Keys", href: "/calling/api-keys", icon: KeyRound },
      { label: "Calling Reports", href: "/calling/reports", icon: BarChart3 },
      // Who calls are handed to, level by level (Tier 1 → … → Admin), and who is under whom
      { label: "Transfer Team", href: "/calling/team", icon: PhoneForwarded, badge: "NEW" },
      { label: "Team Structure", href: "/calling/structure", icon: Network, badge: "NEW" },
      { label: "Calling Settings", href: "/calling/settings", icon: Settings2 },
    ],
  },
  {
    title: "Leads & Subscribers",
    items: [
      { label: "Website Feedback", href: "/website-feedback", icon: Star, badge: "NEW" },
      { label: "Newsletter Subscribers", href: "/newsletter", icon: Mail },
    ],
  },
  {
    title: "Content Management",
    items: [
      { label: "Pages & CMS", href: "/pages", icon: FileText },
      { label: "Services Management", href: "/services", icon: BriefcaseBusiness },
      { label: "Products", href: "/products", icon: Package, badge: "NEW" },
      { label: "Solutions", href: "/solutions", icon: Layers, badge: "NEW" },
      { label: "Product City Pages", href: "/product-city-pages", icon: MapPinned, badge: "NEW" },
      { label: "Blog & Insights", href: "/blogs", icon: BookOpenText },
      { label: "Media Library", href: "/gallery", icon: GalleryHorizontalEnd },
      { label: "Video Highlights", href: "/video-highlights", icon: Video, badge: "NEW" },
      { label: "Feedback & Reviews", href: "/feedback-reviews", icon: MessageSquareText },
      { label: "Testimonials", href: "/testimonials", icon: MessageSquare },
      { label: "Testimonial Videos", href: "/testimonial-videos", icon: Video },
      { label: "FAQs", href: "/faqs", icon: MessageSquare },
      { label: "Navigation Menus", href: "/navigation-menus", icon: ListTree },
    ],
  },
  {
    title: "Careers & Applications",
    items: [
      { label: "Career Dashboard", href: "/career-dashboard", icon: LayoutGrid },
      { label: "Job Postings", href: "/job-postings", icon: Briefcase },
      { label: "Applications", href: "/career-applications", icon: Users },
      { label: "Applications & AI Response", href: "/applications-ai-response", icon: Bot },
      { label: "↳ Submit Form", href: "/applications-ai-response?modal=submitform", icon: FileText },
      { label: "↳ Candidate Details", href: "/applications-ai-response?modal=candidatedetails", icon: FileText },
      { label: "↳ Forward to HR", href: "/applications-ai-response?modal=forwardtohr", icon: FileText },
      { label: "Career Settings", href: "/career-settings", icon: Settings2 },
      { label: "IP Block Limits", href: "/ip-block-limits", icon: LockKeyhole, badge: "NEW" },
    ],
  },
  {
    title: "SEO & Performance",
    items: [
      { label: "SEO Audit", href: "/seo", icon: SearchCheck, badge: "NEW" },
      { label: "Advanced SEO", href: "/advanced-seo", icon: FileCode, badge: "NEW" },
      { label: "Audited Pages", href: "/auditpage", icon: FileSearch },
      { label: "Google Search Console", icon: BarChart3, disabled: true },
      { label: "Analytics Dashboard", icon: Gauge, disabled: true },
      { label: "Performance Center", icon: Activity, disabled: true },
      { label: "Site Health Monitor", icon: ShieldCheck, disabled: true },
      { label: "Schema Manager", icon: FileSearch, disabled: true },
      { label: "Redirects Manager", href: "/redirects", icon: Route },
      { label: "Internal Linking", icon: Link2, disabled: true },
    ],
  },
  {
    title: "Reputation Management",
    items: [
      { label: "Google Reviews", href: "/google-reviews", icon: Star, badge: "NEW" },
      { label: "Review Analytics", icon: BarChart3, disabled: true },
      { label: "Response Templates", icon: MessageSquare, disabled: true },
      { label: "Review Alerts", icon: BellRing, disabled: true },
      { label: "Reputation Settings", icon: Settings, disabled: true },
    ],
  },
  {
    title: "System & Security",
    items: [
      { label: "Users & Roles", href: "/roles", icon: Users },
      { label: "Staff Management", href: "/staff", icon: UserCog },
      { label: "Security Center", href: "/system-services", icon: LockKeyhole },
      { label: "Servers & Domains", href: "/infrastructure", icon: Server, badge: "NEW" },
      { label: "Backups & Restore", icon: DatabaseBackup, disabled: true },
      { label: "Audit Logs", href: "/audit-log", icon: History },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
  {
    title: "Activity Log",
    items: [
      { label: "All Activity", href: "/activity-log", icon: History, badge: "NEW" },
    ],
  },
  {
    title: "Add by Admin",
    items: [
      { label: "Dropdown Manager", href: "/add-by-admin/dropdowns", icon: ListChecks, badge: "NEW" },
    ],
  },
];
