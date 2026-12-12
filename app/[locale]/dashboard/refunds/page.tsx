import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { RefundsClient } from "@/components/dashboard/refunds/RefundsClient";
import { listRefundRequests } from "@/lib/actions/refunds";

export default async function RefundsPage() {
  const t = await getTranslations("dashboard.refunds");
  const common = await getTranslations("dashboard.common");
  const session = await auth();
  if (!session.orgId) {
    return <p className="text-body-sm text-muted">{common("selectOrganizationLeads")}</p>;
  }

  const result = await listRefundRequests({ limit: 50 });
  const rows = result.success ? result.data.rows : [];
  const total = result.success ? result.data.total : 0;

  return (
    <Suspense fallback={<p className="text-body-sm text-muted">{t("loading")}</p>}>
      <RefundsClient initialRows={rows} initialTotal={total} />
    </Suspense>
  );
}
