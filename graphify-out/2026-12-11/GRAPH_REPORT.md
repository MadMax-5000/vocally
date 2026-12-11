# Graph Report - Anselio  (2026-12-06)

## Corpus Check
- 770 files · ~365,372 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4323 nodes · 13792 edges · 175 communities (157 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57b0df70`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- AppIcon
- cn
- custom-form-action.ts
- sessions.ts
- ChatWidget.tsx
- vapi-sip.ts
- getOrgPrismaId
- ApiSetupTab.tsx
- LeadsClient.tsx
- AppIcon
- Button
- ChatWidgetFloating.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- pbxme/client.ts
- brand.ts
- pricing/page.tsx
- webhook-config.ts
- gmail/oauth.ts
- calendar/connect.ts
- plan-features.ts
- dependencies
- gmail/inbound.ts
- updateAgentDeployment
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- vitest
- DeployInstagramManage.tsx
- repull/connect.ts
- DotMatrixHands
- registry.ts
- @clerk/nextjs
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- logServerError
- shopify.ts
- repull/inbound.ts
- dependencies
- organization.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- repull/context.ts
- useChat.ts
- repull/client.ts
- process-message.ts
- shopify/verify.ts
- loadDeployAgent
- uploadKnowledgeFiles
- WordPressSetupTab.tsx
- language-router.ts
- inbound/route.ts
- hostaway/client.ts
- checkout/route.ts
- agent-security/constants.ts
- zernio.ts
- AgentDetailAnalyticsTab.tsx
- SkeletonBlock
- list-org-leads.ts
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- useRouter
- [locale]/page.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- auth.ts
- parseWebChatConfig
- book-appointment-action.ts
- TemplateStackedCard.tsx
- MockCard
- ConversationDetailSheet.tsx
- SuccessRateChart.tsx
- app-url.ts
- migrate-suggested-messages.ts
- ChatWidgetStyleTab.tsx
- tabs.tsx
- vitest
- agent-chat-handler.ts
- whatsapp/connect.ts
- shopify/verify.ts
- chat/transcribe/route.ts
- createKnowledgeFromUrl
- app/layout.tsx
- email-inbound-addresses.ts
- zernio/client.ts
- run-question.ts
- pipeline.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- i18n/config.ts
- server/index.ts
- with
- whatsapp/service.ts
- AgentDetailAdvancedTab
- DashboardClient.tsx
- logServerWarning
- blog/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- lemonsqueezy/route.ts
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- date-fns
- BillingView.tsx
- phone-settings.ts
- signature.ts
- react-dom@^18.3.1
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- AgentLifecycle.tsx
- NewAgentWizard.tsx
- uploadKnowledgeFiles
- mcp.json
- zernio/inbound.ts
- createKnowledgeFromUrl
- crawl-website.ts
- extract-text.ts
- framer-motion
- form-submit-handler.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- framer-motion
- LandingPricingSection.tsx
- AgentDetailTabs.tsx
- prisma.ts
- diagnostics.ts
- stats-bold.tsx
- session-title.ts
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- AgentDetailSecurityTab.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- shopify/context.ts
- chunkText
- tw-animate-css@^1.4.0
- AgentTestsPanel.tsx
- oauth-state.ts
- VoiceCallView.tsx
- prisma.ts
- DeployPhoneManage.tsx
- api-config.ts
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 335 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 173 edges
4. `react` - 156 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 113 edges
8. `Link` - 107 edges
9. `logServerWarning()` - 102 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `handleFeaturedToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailDeployTab.tsx → lib/actions/agents.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleInstagramToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployInstagramManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`

## Communities (175 total, 18 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.09
Nodes (28): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), encryptToken(), getKey(), ShopifyStoreAuthFields (+20 more)

### Community 1 - "AppIcon"
Cohesion: 0.05
Nodes (47): StartStepProps, MockSiteFrameProps, AgentVisibilityPillProps, ApiConfigTabId, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeaderProps, Props (+39 more)

### Community 2 - "cn"
Cohesion: 0.05
Nodes (84): AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems, DashboardRouteLayout(), FULLSCREEN_DASHBOARD_PATHS (+76 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.09
Nodes (32): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreview() (+24 more)

### Community 4 - "sessions.ts"
Cohesion: 0.16
Nodes (14): AnalyticsPage(), InboxPage(), scheduleRefetch(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, getConversationDetail(), getDashboardStats() (+6 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.05
Nodes (68): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps (+60 more)

### Community 6 - "vapi-sip.ts"
Cohesion: 0.18
Nodes (18): importByocNumberToVapi(), removeByocNumberFromVapi(), createByoSipCredential(), createNativeSipPhoneNumber(), deleteByoPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl() (+10 more)

### Community 7 - "getOrgPrismaId"
Cohesion: 0.17
Nodes (27): PhoneNumbersTab(), connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri(), getMoroccanNumber(), importCarrierNumber(), importSipPhoneNumber() (+19 more)

### Community 8 - "ApiSetupTab.tsx"
Cohesion: 0.06
Nodes (40): ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiSetupTab(), ApiSetupTabProps, StatusPill() (+32 more)

### Community 9 - "LeadsClient.tsx"
Cohesion: 0.22
Nodes (11): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadDetailSheet(), LeadsClient() (+3 more)

### Community 10 - "AppIcon"
Cohesion: 0.06
Nodes (44): CompleteStep(), KnowledgePage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), AttachedDocRow, DocRowActions(), FilesDialog(), formatRowDate() (+36 more)

### Community 11 - "Button"
Cohesion: 0.06
Nodes (47): AgentDetailError(), AgentNotFound(), AgentsPage(), ChatTypewriterQuestionProps, AgentDetailTopbar(), AgentDetailTopbarProps, AgentMoreActionsMenu(), AgentMoreActionsMenuProps (+39 more)

### Community 12 - "ChatWidgetFloating.tsx"
Cohesion: 0.11
Nodes (28): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps (+20 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.14
Nodes (22): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+14 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.14
Nodes (26): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent(), createWebhookSubscription() (+18 more)

### Community 16 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (19): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+11 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (45): NewAgentPage(), ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema (+37 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.16
Nodes (21): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, EnterprisePlanCard(), EnterprisePlanCardProps (+13 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 20 - "gmail/oauth.ts"
Cohesion: 0.14
Nodes (25): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+17 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.10
Nodes (35): CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse, calendlyFetch(), CalendlyInviteeResponse, CalendlyUserMe, getCalendlyUserMe() (+27 more)

### Community 22 - "plan-features.ts"
Cohesion: 0.14
Nodes (19): CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, isPhoneAddonEligible(), monthlyCallMinuteCap(), PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS, PHONE_OVERAGE_MAD (+11 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "gmail/inbound.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 25 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (24): DeployChatWidgetPage(), DeployWordPressPage(), buildChatWidgetDraft(), draftsEqual(), draftToSavePayload(), ChatWidgetManageHeader(), ChatWidgetPreviewPanel(), DeployChatWidgetManage() (+16 more)

### Community 26 - "brand.ts"
Cohesion: 0.08
Nodes (39): GET(), revalidate, GET(), revalidate, LocaleLayout(), BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext (+31 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.17
Nodes (15): isThrottled(), retryAfterMs(), ShopifyCostStatus, shopifyGraphql(), ShopifyGraphqlEnvelope, ShopifyGraphqlError, throttleWaitMs(), getShopifyApiVersion() (+7 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.16
Nodes (17): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+9 more)

### Community 30 - "vitest"
Cohesion: 0.26
Nodes (8): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail(), notifyPropertyTeam()

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.18
Nodes (14): DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+6 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (26): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+18 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "registry.ts"
Cohesion: 0.05
Nodes (55): ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT, REQUEST_SECURE_INPUT (+47 more)

### Community 35 - "@clerk/nextjs"
Cohesion: 0.09
Nodes (24): SignInPage(), SignUpPage(), BlogPostPage(), generateMetadata(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps (+16 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.13
Nodes (32): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+24 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (24): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+16 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.12
Nodes (34): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+26 more)

### Community 39 - "logServerError"
Cohesion: 0.12
Nodes (23): GET(), GET(), POST(), PubSubEnvelope, handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar() (+15 more)

### Community 40 - "shopify.ts"
Cohesion: 0.19
Nodes (23): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+15 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.15
Nodes (21): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES (+13 more)

### Community 42 - "dependencies"
Cohesion: 0.04
Nodes (72): dependencies, @clerk/localizations@^4.12.0, clsx@^2.1.1, cmdk@^1.1.1, @deepgram/sdk@^5.2.0, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0 (+64 more)

### Community 43 - "organization.ts"
Cohesion: 0.21
Nodes (15): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), absoluteUrl() (+7 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.08
Nodes (63): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), baseAction, mockAgentFindFirst, mockBookExternalSlot (+55 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.16
Nodes (10): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), BASE_SPHERES, HeroVoiceSpheres() (+2 more)

### Community 46 - "repull/context.ts"
Cohesion: 0.24
Nodes (14): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+6 more)

### Community 47 - "useChat.ts"
Cohesion: 0.08
Nodes (38): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, load(), getWhatsappSettings() (+30 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.10
Nodes (26): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+18 more)

### Community 49 - "process-message.ts"
Cohesion: 0.11
Nodes (30): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+22 more)

### Community 50 - "shopify/verify.ts"
Cohesion: 0.17
Nodes (14): GET(), NO_STORE_HEADERS, runtime, getAgentChannel(), getShopifyClientSecret(), SHOPIFY_APP_PROXY_PREFIX, SHOPIFY_APP_PROXY_SUBPATH, SHOPIFY_DEFAULT_API_VERSION (+6 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.14
Nodes (15): DeployApiPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), AgentDetailPage(), DashboardPage(), redirect, ensureAgentApiToken() (+7 more)

### Community 52 - "uploadKnowledgeFiles"
Cohesion: 0.16
Nodes (17): onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings(), createKnowledgeFolder() (+9 more)

### Community 53 - "WordPressSetupTab.tsx"
Cohesion: 0.16
Nodes (14): messagesByLocale, useDeploySitesMessages(), WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab(), WordPressEmbedTabProps, WordPressInstallTab() (+6 more)

### Community 54 - "language-router.ts"
Cohesion: 0.10
Nodes (33): POST(), prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted() (+25 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "checkout/route.ts"
Cohesion: 0.21
Nodes (10): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+2 more)

### Community 58 - "agent-security/constants.ts"
Cohesion: 0.17
Nodes (16): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, RATE_LIMIT_EXCEEDED_ERROR (+8 more)

### Community 59 - "zernio.ts"
Cohesion: 0.16
Nodes (18): InstagramSetupTab(), InstagramSetupTabProps, MessengerConnectionTab(), Props, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount() (+10 more)

### Community 60 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.23
Nodes (12): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, StatCard(), Card, CardContent, CardDescription (+4 more)

### Community 61 - "SkeletonBlock"
Cohesion: 0.06
Nodes (54): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+46 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.15
Nodes (17): listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig, buildAgentFormConfigMap(), extractFormContact(), formatCollectLeadLabel(), LeadCaptureType (+9 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.18
Nodes (22): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+14 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "useRouter"
Cohesion: 0.05
Nodes (91): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+83 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (37): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+29 more)

### Community 68 - "provision.ts"
Cohesion: 0.17
Nodes (25): register(), bindPhoneNumberAgent(), importPhoneNumber(), syncAssemblyAiAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv() (+17 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.14
Nodes (19): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+11 more)

### Community 72 - "auth.ts"
Cohesion: 0.21
Nodes (15): decryptToken(), applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest() (+7 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.12
Nodes (23): buildSuggestedMessagesActionDraft(), handleSave(), updateSuggestedMessagesActionSettings(), resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl() (+15 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.17
Nodes (18): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer (+10 more)

### Community 75 - "TemplateStackedCard.tsx"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 78 - "SuccessRateChart.tsx"
Cohesion: 0.21
Nodes (11): BentoShowcase(), clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart() (+3 more)

### Community 79 - "app-url.ts"
Cohesion: 0.47
Nodes (8): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (16): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+8 more)

### Community 81 - "ChatWidgetStyleTab.tsx"
Cohesion: 0.20
Nodes (11): ChatWidgetDraft, ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetContentTab(), ChatWidgetEmbedSection(), ChatWidgetEmbedSectionProps, AppearanceSegment() (+3 more)

### Community 82 - "tabs.tsx"
Cohesion: 0.22
Nodes (9): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), class-variance-authority@^0.7.1, @radix-ui/react-tabs@^1.1.13, class-variance-authority (+1 more)

### Community 83 - "vitest"
Cohesion: 0.06
Nodes (50): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+42 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.09
Nodes (31): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload() (+23 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "shopify/verify.ts"
Cohesion: 0.32
Nodes (11): contextSecret(), hmacBase64(), hmacHex(), normalizeShopDomain(), safeEqual(), shopifySignedParamMessage(), signShopifyWidgetContext(), verifyShopifyAppProxySignature() (+3 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.13
Nodes (26): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, ORIGIN_NOT_ALLOWED_ERROR (+18 more)

### Community 88 - "createKnowledgeFromUrl"
Cohesion: 0.47
Nodes (5): fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

### Community 89 - "app/layout.tsx"
Cohesion: 0.06
Nodes (34): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, DashboardLayout() (+26 more)

### Community 90 - "email-inbound-addresses.ts"
Cohesion: 0.20
Nodes (11): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+3 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.10
Nodes (26): handleConnect(), mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, existingProfileIdFromError(), getOrCreateZernioProfile(), initiateZernioOAuth() (+18 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "i18n/config.ts"
Cohesion: 0.08
Nodes (40): generateMetadata(), ComparisonPage(), generateMetadata(), generateMetadata(), generateMetadata(), SolutionPage(), CONTENT_PATHS, sitemap() (+32 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentDetailAdvancedTab"
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.12
Nodes (24): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+16 more)

### Community 102 - "logServerWarning"
Cohesion: 0.07
Nodes (42): GET(), CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload, POST() (+34 more)

### Community 103 - "blog/page.tsx"
Cohesion: 0.24
Nodes (8): BlogIndexPage(), BlogCard, BlogIndex(), blogGradientConfig(), mulberry32(), PALETTES, formatBlogDate(), blogJsonLd()

### Community 104 - "updateAgentDeployment"
Cohesion: 0.12
Nodes (26): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployComingSoonPanel(), DeployComingSoonPanelProps (+18 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (36): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), Props (+28 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession() (+9 more)

### Community 108 - "lemonsqueezy/route.ts"
Cohesion: 0.26
Nodes (9): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), normId() (+1 more)

### Community 109 - "storage.ts"
Cohesion: 0.33
Nodes (9): handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId(), getKnowledgeBucketName() (+1 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 113 - "BillingView.tsx"
Cohesion: 0.31
Nodes (7): BillingPage(), Props, PlanCtaInlineButton(), BillingPlan, BillingView(), PAID_PLANS, variantIdForPlan()

### Community 114 - "phone-settings.ts"
Cohesion: 0.22
Nodes (9): attachIds(), onSelectOrgDoc(), handleDetach(), attachKnowledgeDocToAgent(), detachKnowledgeDocFromAgent(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings() (+1 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (23): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+15 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.06
Nodes (58): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), updateEscalationActionSettings(), maskKeypadEntries(), maybeRedactPii(), redactPii() (+50 more)

### Community 121 - "AgentLifecycle.tsx"
Cohesion: 0.33
Nodes (7): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, SectionPlaceholder(), SectionPlaceholderProps, StackSpread, StackSpreadSection()

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (29): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+21 more)

### Community 123 - "uploadKnowledgeFiles"
Cohesion: 0.22
Nodes (11): createFolderSchema, createTextSchema, createUrlSchema, formatCreator(), getCreatorEmailsByClerkUserId(), getKnowledgeDashboardData(), KnowledgeDashboardPayload, KnowledgeFolderOption (+3 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "createKnowledgeFromUrl"
Cohesion: 0.28
Nodes (8): onSubmit(), onSubmit(), createKnowledgeFromUrl(), isValidHttpUrl(), processPagesConcurrently(), fetchAndExtractText(), FetchedPage, fetchWithTimeout()

### Community 127 - "crawl-website.ts"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 128 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

### Community 129 - "framer-motion"
Cohesion: 0.18
Nodes (15): EASE_OUT, DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient() (+7 more)

### Community 130 - "form-submit-handler.ts"
Cohesion: 0.11
Nodes (21): formSubmitSchema, POST(), handleShowCustomForm(), resolveFormUi(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+13 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.22
Nodes (9): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+1 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.25
Nodes (8): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES, WIDGET_CONFIG

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.14
Nodes (20): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+12 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "framer-motion"
Cohesion: 0.31
Nodes (6): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform(), framer-motion

### Community 140 - "LandingPricingSection.tsx"
Cohesion: 0.46
Nodes (6): LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan, formatPrice(), getLocalizedPlanMeta()

### Community 141 - "AgentDetailTabs.tsx"
Cohesion: 0.11
Nodes (25): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), handleSave(), SuggestedMessagesActionDraft, agentDetailInclude (+17 more)

### Community 142 - "prisma.ts"
Cohesion: 0.09
Nodes (18): POST(), uiBlockSchema, summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult (+10 more)

### Community 143 - "diagnostics.ts"
Cohesion: 0.33
Nodes (6): APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem, PhoneDiagnosticStatus

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "session-title.ts"
Cohesion: 0.60
Nodes (4): sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle()

### Community 146 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 147 - "oauth-state.ts"
Cohesion: 0.24
Nodes (13): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "AgentDetailSecurityTab.tsx"
Cohesion: 0.07
Nodes (47): CompleteStepProps, ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, CustomFormFieldsEditor(), CustomFormFieldsEditorProps, AGENT_TONES (+39 more)

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "shopify/context.ts"
Cohesion: 0.40
Nodes (5): buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput, ShopifyWidgetContext

### Community 160 - "chunkText"
Cohesion: 0.60
Nodes (4): chunkText(), estimateTokens(), splitIntoParagraphs(), TextChunk

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 165 - "VoiceCallView.tsx"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 167 - "prisma.ts"
Cohesion: 0.10
Nodes (32): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), buildDateTimeContextSection(), resolvePromptTimeZone(), getToolDefinitionsForAgent() (+24 more)

### Community 168 - "DeployPhoneManage.tsx"
Cohesion: 0.12
Nodes (19): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, AudioWaveform(), CallTimer(), PhoneCallPreviewPanel() (+11 more)

### Community 179 - "api-config.ts"
Cohesion: 0.26
Nodes (11): DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage, buildApiCurlSample() (+3 more)

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1150 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `app/layout.tsx` to `shopify/callback/route.ts`, `AppIcon`, `form-submit-handler.ts`, `cn`, `sessions.ts`, `ChatWidget.tsx`, `framer-motion`, `@prisma/client`, `LeadsClient.tsx`, `ChatWidgetFloating.tsx`, `AgentDetailTabs.tsx`, `prisma.ts`, `brand.ts`, `gmail/oauth.ts`, `brand.ts`, `DeployMessengerManage.tsx`, `vitest`, `repull/connect.ts`, `@clerk/nextjs`, `compare/page.tsx`, `gmail-connection.ts`, `logServerError`, `prisma.ts`, `shopify.ts`, `dependencies`, `organization.ts`, `ChatTimeSlotPicker.tsx`, `useChat.ts`, `shopify/verify.ts`, `loadDeployAgent`, `language-router.ts`, `inbound/route.ts`, `agent-security/constants.ts`, `zernio.ts`, `SkeletonBlock`, `AgentDetailAgentTab.tsx`, `repull.ts`, `useRouter`, `[locale]/page.tsx`, `inbound/route.ts`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `email-inbound-addresses.ts`, `zernio/client.ts`, `i18n/config.ts`, `server/index.ts`, `with`, `logServerWarning`, `blog/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `BillingView.tsx`, `robots.ts`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `AgentLifecycle.tsx`, `NewAgentWizard.tsx`, `uploadKnowledgeFiles`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09388335704125178 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `shopify/callback/route.ts`, `AppIcon`, `form-submit-handler.ts`, `custom-form-action.ts`, `sessions.ts`, `[[...sign-in]]/page.tsx`, `AppIcon`, `Button`, `AgentDetailTabs.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `prisma.ts`, `brand.ts`, `pricing/page.tsx`, `diagnostics.ts`, `gmail/oauth.ts`, `AgentDetailSecurityTab.tsx`, `calendar/connect.ts`, `updateAgentDeployment`, `shopify/context.ts`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `registry.ts`, `gmail-connection.ts`, `repull/inbound.ts`, `dependencies`, `booking-block.ts`, `repull/context.ts`, `useChat.ts`, `process-message.ts`, `loadDeployAgent`, `api-config.ts`, `inbound/route.ts`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `TemplateStackedCard.tsx`, `migrate-suggested-messages.ts`, `vitest`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `email-inbound-addresses.ts`, `pipeline.ts`, `logServerWarning`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `zernio/inbound.ts`, `lemonsqueezy/route.ts`, `AgentDetailSecurityTab`, `DeployWhatsAppManage.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `uploadKnowledgeFiles`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.05131313131313131 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `AppIcon` to `framer-motion`, `cn`, `custom-form-action.ts`, `sessions.ts`, `@prisma/client`, `ApiSetupTab.tsx`, `LeadsClient.tsx`, `AppIcon`, `Button`, `ChatWidgetFloating.tsx`, `AgentDetailTabs.tsx`, `LandingPricingSection.tsx`, `next.config.mjs`, `stats-bold.tsx`, `pricing/page.tsx`, `AgentDetailSecurityTab.tsx`, `updateAgentDeployment`, `brand.ts`, `DeployMessengerManage.tsx`, `DeployInstagramManage.tsx`, `AgentTestsPanel.tsx`, `@clerk/nextjs`, `compare/page.tsx`, `VoiceCallView.tsx`, `gmail-connection.ts`, `DeployPhoneManage.tsx`, `shopify.ts`, `dependencies`, `ChatTimeSlotPicker.tsx`, `loadDeployAgent`, `WordPressSetupTab.tsx`, `zernio.ts`, `AgentDetailAnalyticsTab.tsx`, `SkeletonBlock`, `AgentDetailAgentTab.tsx`, `repull.ts`, `useRouter`, `[locale]/page.tsx`, `sms-connection.ts`, `ConversationDetailSheet.tsx`, `ChatWidgetStyleTab.tsx`, `app/layout.tsx`, `i18n/config.ts`, `with`, `DashboardClient.tsx`, `blog/page.tsx`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `BillingView.tsx`, `DeployWhatsAppManage.tsx`, `AgentLifecycle.tsx`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.047080979284369114 - nodes in this community are weakly interconnected._