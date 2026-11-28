# Scheduled jobs (crons)

The app is self-hosted (`npm start` runs `server/index.ts`), so there is no platform
cron. Every job is a plain HTTP `GET` endpoint that must be called by an external
scheduler — system crontab, cron-job.org, GitHub Actions, or any managed cron service.

All endpoints require:

```
Authorization: Bearer <CRON_SECRET>
```

| Endpoint | Schedule | Purpose |
|---|---|---|
| `/api/cron/gmail-renew-watch` | `0 6 * * *` (daily, 06:00) | Renews Gmail `users.watch` before the ~7 day expiry |
| `/api/cron/phone-health-check` | `0 */6 * * *` (every 6 hours) | Re-checks provisioned phone numbers / SIP trunks |
| `/api/cron/supabase-keep-alive` | `30 5 * * *` (daily, 05:30) | Runs a real SQL query so free-tier Supabase does not pause |
| `/api/cron/conversation-retention` | not scheduled by default | Purges conversations past the retention window |

Example crontab:

```cron
0 6 * * *    curl -fsS -H "Authorization: Bearer $CRON_SECRET" https://anselio.com/api/cron/gmail-renew-watch
0 */6 * * *  curl -fsS -H "Authorization: Bearer $CRON_SECRET" https://anselio.com/api/cron/phone-health-check
30 5 * * *   curl -fsS -H "Authorization: Bearer $CRON_SECRET" https://anselio.com/api/cron/supabase-keep-alive
```

If `CRON_SECRET` is unset every endpoint returns 500; a wrong token returns 401.
