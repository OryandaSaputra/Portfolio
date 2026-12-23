import { Clock, Mail, Search, X } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { MessageActions } from "@/features/admin/messages/components/message-actions";
import {
  getAdminMessagesPageData,
  parseAdminMessageFilter,
  type AdminMessageFilter,
  type AdminMessageStatus,
} from "@/features/admin/messages/queries";

type AdminMessagesPageProps = {
  searchParams: Promise<{
    status?: string;
    q?: string;
  }>;
};

const DATE_TIME_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

function getStatusBadge(status: AdminMessageStatus): {
  label: string;
  variant: "default" | "success" | "secondary";
} {
  switch (status) {
    case "unread":
      return { label: "Belum Dibaca", variant: "default" };
    case "read":
      return { label: "Sudah Dibaca", variant: "success" };
    case "archived":
      return { label: "Diarsipkan", variant: "secondary" };
  }
}

function buildFilterHref(status: AdminMessageFilter, query: string): string {
  const params = new URLSearchParams();

  if (status !== "all") {
    params.set("status", status);
  }

  if (query) {
    params.set("q", query);
  }

  const serialized = params.toString();

  return serialized ? `/admin/messages?${serialized}` : "/admin/messages";
}

export default async function AdminMessagesPage({ searchParams }: AdminMessagesPageProps) {
  const resolvedParams = await searchParams;
  const activeStatus = parseAdminMessageFilter(resolvedParams.status);
  const searchQuery = resolvedParams.q?.trim() ?? "";

  const { messages, counts } = await getAdminMessagesPageData({
    status: activeStatus,
    query: searchQuery,
  });

  const filters: Array<{ value: AdminMessageFilter; label: string; count: number }> = [
    { value: "all", label: "Semua", count: counts.all },
    { value: "unread", label: "Belum Dibaca", count: counts.unread },
    { value: "read", label: "Sudah Dibaca", count: counts.read },
    { value: "archived", label: "Diarsipkan", count: counts.archived },
  ];

  const hasActiveFilter = activeStatus !== "all" || searchQuery.length > 0;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Komunikasi"
        title="Pesan Masuk"
        description="Tinjau, saring, tandai status baca, arsipkan, atau balas pesan yang tersimpan pada kotak masuk portofolio."
        actions={
          <Badge variant={counts.unread > 0 ? "default" : "secondary"}>
            {counts.unread} belum dibaca
          </Badge>
        }
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter status pesan" className="flex flex-wrap items-center gap-2">
          {filters.map((filter) => {
            const isActive = activeStatus === filter.value;

            return (
              <Link
                key={filter.value}
                href={buildFilterHref(filter.value, searchQuery)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <span>{filter.label}</span>
                <span className={isActive ? "text-background/75" : "text-muted-foreground"}>
                  {filter.count}
                </span>
              </Link>
            );
          })}
        </nav>

        <form method="GET" action="/admin/messages" className="flex w-full gap-2 lg:max-w-sm">
          {activeStatus !== "all" ? (
            <input type="hidden" name="status" value={activeStatus} />
          ) : null}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Cari pengirim, email, atau subjek..."
              aria-label="Cari pesan masuk"
              className="pl-9"
            />
          </div>
          <Button type="submit" variant="outline">
            Cari
          </Button>
          {searchQuery ? (
            <Button asChild type="button" variant="ghost" size="icon" title="Hapus pencarian">
              <Link
                href={buildFilterHref(activeStatus, "")}
                aria-label="Hapus kata kunci pencarian"
              >
                <X className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </form>
      </div>

      {messages.length === 0 ? (
        <EmptyState
          icon={Mail}
          title={hasActiveFilter ? "Tidak ada pesan yang cocok" : "Kotak masuk masih kosong"}
          description={
            hasActiveFilter
              ? "Tidak ditemukan pesan dengan kombinasi filter atau kata kunci pencarian saat ini."
              : "Pesan yang masuk dari pengunjung portofolio akan ditampilkan di sini untuk ditinjau dan dibalas."
          }
          action={
            hasActiveFilter ? (
              <Button asChild variant="outline">
                <Link href="/admin/messages">Tampilkan Semua Pesan</Link>
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-4">
          {messages.map((item) => {
            const statusBadge = getStatusBadge(item.status);

            return (
              <Card
                key={item.id}
                className={item.status === "unread" ? "gap-0 border-primary/40 py-0" : "gap-0 py-0"}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-semibold">{item.subject}</h2>
                        <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{item.name}</span>
                        <a
                          href={`mailto:${encodeURIComponent(item.email)}`}
                          className="text-primary hover:underline"
                        >
                          {item.email}
                        </a>
                        <span className="inline-flex items-center gap-1.5 text-xs">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {DATE_TIME_FORMATTER.format(item.createdAt)}
                        </span>
                      </div>

                      <p className="mt-4 max-w-3xl text-sm leading-6 whitespace-pre-line text-muted-foreground">
                        {item.message}
                      </p>
                    </div>

                    <MessageActions
                      id={item.id}
                      senderName={item.name}
                      senderEmail={item.email}
                      subject={item.subject}
                      status={item.status}
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
