import {
  Award,
  BriefcaseBusiness,
  FileImage,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Mail,
  PanelsTopLeft,
  Settings,
  Sparkles,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type AdminNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  available: boolean;
  availabilityLabel?: string;
};

export type AdminNavigationGroup = {
  label: string;
  items: AdminNavigationItem[];
};

export const ADMIN_NAVIGATION_GROUPS: AdminNavigationGroup[] = [
  {
    label: "Ringkasan",
    items: [
      {
        label: "Dasbor",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
        available: true,
      },
    ],
  },
  {
    label: "Konten Portofolio",
    items: [
      {
        label: "Profil",
        href: "/admin/profile",
        icon: UserRound,
        available: true,
      },
      {
        label: "Konten Landing Page",
        href: "/admin/landing-page",
        icon: PanelsTopLeft,
        available: true,
      },
      {
        label: "Pengalaman Kerja",
        href: "/admin/experience",
        icon: BriefcaseBusiness,
        available: true,
      },
      {
        label: "Organisasi",
        href: "/admin/organizations",
        icon: UsersRound,
        available: true,
      },
      {
        label: "Pendidikan",
        href: "/admin/education",
        icon: GraduationCap,
        available: true,
      },
      {
        label: "Keahlian",
        href: "/admin/skills",
        icon: Sparkles,
        available: true,
      },
      {
        label: "Proyek",
        href: "/admin/projects",
        icon: FolderKanban,
        available: true,
      },
      {
        label: "Sertifikat & Sertifikasi",
        href: "/admin/certifications",
        icon: Award,
        available: true,
      },
    ],
  },
  {
    label: "Komunikasi",
    items: [
      {
        label: "Pesan Masuk",
        href: "/admin/messages",
        icon: Mail,
        available: true,
      },
    ],
  },
  {
    label: "Sistem",
    items: [
      {
        label: "Media",
        href: "/admin/media",
        icon: FileImage,
        available: true,
      },
      {
        label: "Pengaturan",
        href: "/admin/settings",
        icon: Settings,
        available: true,
      },
    ],
  },
];

const ADMIN_PAGE_TITLES = [
  {
    prefix: "/admin/dashboard",
    title: "Dasbor",
  },
  {
    prefix: "/admin/profile",
    title: "Profil",
  },
  {
    prefix: "/admin/landing-page",
    title: "Konten Landing Page",
  },
  {
    prefix: "/admin/experience",
    title: "Pengalaman Kerja",
  },
  {
    prefix: "/admin/organizations",
    title: "Organisasi",
  },
  {
    prefix: "/admin/education",
    title: "Pendidikan",
  },
  {
    prefix: "/admin/skills",
    title: "Keahlian",
  },
  {
    prefix: "/admin/projects",
    title: "Proyek",
  },
  {
    prefix: "/admin/certifications",
    title: "Sertifikat & Sertifikasi",
  },
  {
    prefix: "/admin/messages",
    title: "Pesan Masuk",
  },
  {
    prefix: "/admin/media",
    title: "Media",
  },
  {
    prefix: "/admin/settings",
    title: "Pengaturan",
  },
] as const;

export function getAdminPageTitle(pathname: string): string {
  const match = ADMIN_PAGE_TITLES.find(
    ({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  return match?.title ?? "Administrasi";
}
