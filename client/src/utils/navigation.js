import {
  LayoutDashboard,
  MessageSquare,
  History,
  FileText,
  Image as ImageIcon,
  Languages,
  BellRing,
  Brain,
  Plug,
  UserRound,
  Settings,
  LifeBuoy,
} from "lucide-react";

// Used by Sidebar (menu), DashboardTopbar (page title) and AppRoutes (placeholder pages).
export const navGroups = [
  {
    title: "Main",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
      {
        to: "/dashboard/chat",
        label: "AI Chat",
        icon: MessageSquare,
        phase: "Phase 5",
        description: "Talk to OmniBuddy in Tamil, English and more.",
      },
      {
        to: "/dashboard/history",
        label: "Chat History",
        icon: History,
        phase: "Phase 5",
        description: "Find, rename and delete your earlier conversations.",
      },
    ],
  },
  {
    title: "Assistants",
    items: [
      {
        to: "/dashboard/documents",
        label: "Documents",
        icon: FileText,
        phase: "Phase 6",
        description: "Upload a document, get a summary and ask questions about it.",
      },
      {
        to: "/dashboard/images",
        label: "Images",
        icon: ImageIcon,
        phase: "Phase 6",
        description: "Upload an image and ask what it shows.",
      },
      {
        to: "/dashboard/translate",
        label: "Translate",
        icon: Languages,
        phase: "Phase 6",
        description: "Translate between Tamil, English and other languages.",
      },
      {
        to: "/dashboard/reminders",
        label: "Reminders",
        icon: BellRing,
        phase: "Phase 6",
        description: "Create, edit and review your upcoming reminders.",
      },
      {
        to: "/dashboard/memories",
        label: "Memories",
        icon: Brain,
        phase: "Phase 6",
        description: "See and delete the preferences you chose to save.",
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        to: "/dashboard/platforms",
        label: "Platforms",
        icon: Plug,
        phase: "Phases 7 to 9",
        description: "Connect Telegram, WhatsApp and Instagram when credentials are ready.",
      },
      {
        to: "/dashboard/profile",
        label: "Profile",
        icon: UserRound,
        phase: "Phase 4",
        description: "Manage your name, language and personal settings.",
      },
      {
        to: "/dashboard/settings",
        label: "Settings",
        icon: Settings,
        phase: "Phase 4",
        description: "Manage your account, password and privacy options.",
      },
      {
        to: "/dashboard/help",
        label: "Help & Support",
        icon: LifeBuoy,
        phase: "A later phase",
        description: "Find answers or send a request to the support team.",
      },
    ],
  },
];

export const flatNavItems = navGroups.flatMap((group) => group.items);