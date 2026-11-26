import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { ReservationsClient } from "@/components/dashboard/reservations/ReservationsClient";
import { listReservations } from "@/lib/actions/reservations";

export default async function ReservationsPage() {
  const t = await getTranslations("dashboard.reservations");
  const common = await getTranslations("dashboard.common");
  const session = await auth();
  if (!session.orgId) {
    return <p className="text-body-sm text-muted">{common("selectOrganizationLeads")}</p>;
  }

  const result = await listReservations({ limit: 50 });
  const rows = result.success ? result.data.rows : [];
  const total = result.success ? result.data.total : 0;

  return (
    <Suspense fallback={<p className="text-body-sm text-muted">{t("loading")}</p>}>
      <ReservationsClient initialRows={rows} initialTotal={total} />
    </Suspense>
  );
}
