# Graph Report - Anselio  (2026-12-06)

## Corpus Check
- 770 files · ~365,313 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4323 nodes · 13790 edges · 168 communities (150 shown, 18 thin omitted)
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
- phone-connection.ts
- Button
- AgentVariablesSheet.tsx
- AppIcon
- shopify/tools.ts
- web-chat-config.ts
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- pbxme/client.ts
- brand.ts
- pricing/page.tsx
- webhook-config.ts
- calendar/service.ts
- calendar/connect.ts
- [[...sign-in]]/page.tsx
- dependencies
- handlers.ts
- DeployWordPressManage.tsx
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- vitest
- DeployInstagramManage.tsx
- repull/connect.ts
- DotMatrixHands
- registry.ts
- blog/[slug]/page.tsx
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- logServerError
- shopify.ts
- repull/inbound.ts
- dependencies
- embeddings.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- repull/context.ts
- useChat.ts
- repull/client.ts
- process-message.ts
- shopify/verify.ts
- loadDeployAgent
- uploadKnowledgeFiles
- collect-leads-action.ts
- language-router.ts
- gmail/inbound.ts
- hostaway/client.ts
- billing/page.tsx
- agent-security/constants.ts
- zernio.ts
- AgentDetailAnalyticsTab.tsx
- SkeletonBlock
- WhatsAppSettingsTab.tsx
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- useRouter
- ThreeWaysSection.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- ActionCatalogIcon.tsx
- parseWebChatConfig
- book-appointment-action.ts
- TemplateStackedCard.tsx
- MockCard
- ConversationDetailSheet.tsx
- SuccessRateChart.tsx
- app-url.ts
- migrate-suggested-messages.ts
- ResolutionChart.tsx
- tabs.tsx
- vitest
- agent-chat-handler.ts
- whatsapp/connect.ts
- ChatWidgetFloating.tsx
- chat/transcribe/route.ts
- createKnowledgeFromUrl
- app/layout.tsx
- getOrgPrismaId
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
- run-question.ts
- webhooks/route.ts
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- AgentVisibilityPill.tsx
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- date-fns
- remark-gfm
- @supabase/supabase-js
- signature.ts
- package.json
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- NewAgentWizard.tsx
- uploadKnowledgeFiles
- mcp.json
- zernio/inbound.ts
- [locale]/page.tsx
- crawl-website.ts
- extract-text.ts
- framer-motion
- process-message.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- AgentDetailTabs.tsx
- logServerWarning
- @prisma/client
- stats-bold.tsx
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- KnowledgeBaseClient.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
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
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts
- `handleWordPressToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWordPressManage.tsx → lib/actions/agents.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleInstagramToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployInstagramManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts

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

## Communities (168 total, 18 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.09
Nodes (30): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+22 more)

### Community 1 - "AppIcon"
Cohesion: 0.05
Nodes (49): StartStepProps, AgentsPage(), MockSiteFrameProps, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetLauncherPreview(), ChatWidgetLauncherPreviewProps, ChatWidgetManageHeaderProps (+41 more)

### Community 2 - "cn"
Cohesion: 0.05
Nodes (80): AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), ChatWidgetSuggestedMessagesProps, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+72 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.05
Nodes (49): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreview() (+41 more)

### Community 4 - "sessions.ts"
Cohesion: 0.16
Nodes (14): AnalyticsPage(), InboxPage(), scheduleRefetch(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, getConversationDetail(), getDashboardStats() (+6 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.05
Nodes (65): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatFloating(), ChatFloatingProps, formatDuration(), ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps (+57 more)

### Community 6 - "vapi-sip.ts"
Cohesion: 0.14
Nodes (27): ensureVapiSipUri(), importCarrierNumber(), importSipPhoneNumber(), importByocNumberToVapi(), removeByocNumberFromVapi(), countOrgPhoneNumbers(), ensureVapiNativeSipNumber(), importSipNumber() (+19 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.17
Nodes (18): disconnectPhoneNumber(), disconnectPhoneNumberV2(), moroccanE164Schema, MoroccanProvisionResult, SipImportResult, VapiSipUriResult, APP_URL, getPhoneDeployDiagnostics() (+10 more)

### Community 8 - "Button"
Cohesion: 0.04
Nodes (62): AgentDetailError(), AgentNotFound(), ChatTypewriterQuestionProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiResponse, ApiTryPanel() (+54 more)

### Community 9 - "AgentVariablesSheet.tsx"
Cohesion: 0.10
Nodes (30): LeadsPage(), LeadsPageProps, AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows() (+22 more)

### Community 10 - "AppIcon"
Cohesion: 0.06
Nodes (46): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, DocRowActions(), handleDetach(), FilesDialog() (+38 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.15
Nodes (20): getShopifySessionStore(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, toShopifyCustomerGid(), store, formatOrder() (+12 more)

### Community 12 - "web-chat-config.ts"
Cohesion: 0.09
Nodes (40): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, MockSiteFrame(), buildChatWidgetDraft() (+32 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.14
Nodes (22): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+14 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.14
Nodes (27): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent(), createWebhookSubscription() (+19 more)

### Community 16 - "pbxme/client.ts"
Cohesion: 0.15
Nodes (21): connectCarrierByoc(), getMoroccanNumber(), apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited() (+13 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (45): NewAgentPage(), ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema (+37 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (50): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+42 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 20 - "calendar/service.ts"
Cohesion: 0.10
Nodes (25): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+17 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.12
Nodes (31): getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken(), exchangeCalendlyCode(), getCalendlyOAuthRedirectUri() (+23 more)

### Community 22 - "[[...sign-in]]/page.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "handlers.ts"
Cohesion: 0.14
Nodes (16): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+8 more)

### Community 25 - "DeployWordPressManage.tsx"
Cohesion: 0.20
Nodes (14): DeployWordPressPage(), DeployWordPressManage(), handleWordPressToggle(), Props, WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab() (+6 more)

### Community 26 - "brand.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), revalidate, LocaleLayout(), BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext (+29 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (28): canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken(), requireCredentials() (+20 more)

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
Cohesion: 0.12
Nodes (21): ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT, REQUEST_SECURE_INPUT (+13 more)

### Community 35 - "blog/[slug]/page.tsx"
Cohesion: 0.11
Nodes (22): BlogIndexPage(), BlogPostPage(), generateMetadata(), BlogCard, BlogIndex(), BlogLayout(), BlogShare(), BlogTableOfContents() (+14 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.12
Nodes (34): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+26 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (24): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+16 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.06
Nodes (67): GET(), GET(), DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual() (+59 more)

### Community 39 - "logServerError"
Cohesion: 0.14
Nodes (26): GET(), actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), handleCalendarIdChange() (+18 more)

### Community 40 - "shopify.ts"
Cohesion: 0.19
Nodes (23): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+15 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.15
Nodes (21): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES (+13 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0, @hugeicons/core-free-icons@^4.1.2 (+33 more)

### Community 43 - "embeddings.ts"
Cohesion: 0.47
Nodes (5): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbeddings(), getApiKey()

### Community 44 - "booking-block.ts"
Cohesion: 0.12
Nodes (40): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult (+32 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.16
Nodes (10): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), BASE_SPHERES, HeroVoiceSpheres() (+2 more)

### Community 46 - "repull/context.ts"
Cohesion: 0.24
Nodes (14): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+6 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (26): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+18 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.10
Nodes (26): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+18 more)

### Community 49 - "process-message.ts"
Cohesion: 0.14
Nodes (20): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+12 more)

### Community 50 - "shopify/verify.ts"
Cohesion: 0.13
Nodes (25): GET(), NO_STORE_HEADERS, runtime, getAgentChannel(), getShopifyClientSecret(), SHOPIFY_APP_PROXY_PREFIX, SHOPIFY_APP_PROXY_SUBPATH, SHOPIFY_DEFAULT_API_VERSION (+17 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.10
Nodes (25): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), AgentDetailPage(), DashboardPage(), ApiConfigTabId (+17 more)

### Community 52 - "uploadKnowledgeFiles"
Cohesion: 0.19
Nodes (14): onSubmit(), onSubmit(), onSubmit(), onSubmit(), chunkInsertRowsWithValidEmbeddings(), createKnowledgeText(), processFetchedPage(), processPagesConcurrently() (+6 more)

### Community 53 - "collect-leads-action.ts"
Cohesion: 0.15
Nodes (18): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+10 more)

### Community 54 - "language-router.ts"
Cohesion: 0.16
Nodes (20): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), markForwardingVerified(), buildMinutesExhaustedMessage(), buildMinutesNudge(), handleAssistantRequest() (+12 more)

### Community 55 - "gmail/inbound.ts"
Cohesion: 0.10
Nodes (35): getSvixHeaders(), POST(), POST(), PubSubEnvelope, plainTextFromInboundParts(), InboundEmailPayload, ResolvedEmailSession, fetchResendReceivedEmail() (+27 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.11
Nodes (22): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+14 more)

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
Cohesion: 0.07
Nodes (49): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+41 more)

### Community 62 - "WhatsAppSettingsTab.tsx"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.14
Nodes (28): LanguagesStepProps, OPTIONS, AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow() (+20 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "useRouter"
Cohesion: 0.05
Nodes (87): CompleteStepProps, isActionImplemented(), ActionCatalogCard(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps (+79 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "provision.ts"
Cohesion: 0.17
Nodes (25): register(), bindPhoneNumberAgent(), syncAssemblyAiAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl() (+17 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.17
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.10
Nodes (26): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+18 more)

### Community 72 - "ActionCatalogIcon.tsx"
Cohesion: 0.14
Nodes (15): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCardProps (+7 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.09
Nodes (31): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), handleSave(), buildSuggestedMessagesActionDraft(), SuggestedMessagesActionDraft (+23 more)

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
Cohesion: 0.31
Nodes (10): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin() (+2 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.19
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "ResolutionChart.tsx"
Cohesion: 0.24
Nodes (10): monthLabel(), Props, ResolutionChart(), Sample, SERIES, smoothPath(), TICKS, useReducedMotion() (+2 more)

### Community 82 - "tabs.tsx"
Cohesion: 0.22
Nodes (9): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), class-variance-authority@^0.7.1, @radix-ui/react-tabs@^1.1.13, class-variance-authority (+1 more)

### Community 83 - "vitest"
Cohesion: 0.10
Nodes (29): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+21 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.07
Nodes (40): chatRequestSchema, POST(), chatRequestSchema, POST(), sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle() (+32 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "ChatWidgetFloating.tsx"
Cohesion: 0.17
Nodes (15): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+7 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.16
Nodes (21): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, ORIGIN_NOT_ALLOWED_ERROR (+13 more)

### Community 88 - "createKnowledgeFromUrl"
Cohesion: 0.27
Nodes (8): fetchAndExtractText(), FetchedPage, fetchWithTimeout(), fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

### Community 89 - "app/layout.tsx"
Cohesion: 0.07
Nodes (36): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, generateMetadata() (+28 more)

### Community 90 - "getOrgPrismaId"
Cohesion: 0.13
Nodes (20): GET(), updateCollectLeadsActionSettings(), updateCustomButtonActionSettings(), updateCustomFormActionSettings(), updateEscalationActionSettings(), updateSuggestedMessagesActionSettings(), assertAgentBelongsToOrg(), createOrgEmailAddress() (+12 more)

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
Nodes (30): ComparisonPage(), generateMetadata(), defaultLocale, Locale, locales, routing, COMPARISONS, getComparison() (+22 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.13
Nodes (20): DeployChannels(), DeployChannelsClient, ChannelStep, INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId (+12 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentDetailAdvancedTab"
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.12
Nodes (24): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+16 more)

### Community 102 - "run-question.ts"
Cohesion: 0.16
Nodes (17): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion() (+9 more)

### Community 103 - "webhooks/route.ts"
Cohesion: 0.38
Nodes (6): CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload

### Community 104 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (31): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+23 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.12
Nodes (23): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), handleHelpPageToggle() (+15 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession() (+9 more)

### Community 108 - "AgentVisibilityPill.tsx"
Cohesion: 0.47
Nodes (5): handleVisibility(), AgentVisibilityPill(), handleToggle(), AgentVisibilityPillProps, updateAgentVisibility()

### Community 109 - "storage.ts"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "package.json"
Cohesion: 0.06
Nodes (32): clsx@^2.1.1, @deepgram/sdk@^5.2.0, hazeglow@^0.6.1, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-select@^2.2.6, @radix-ui/react-separator@^1.1.8, react-dom@^18.3.1, react-markdown@^10.1.0 (+24 more)

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (23): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+15 more)

### Community 119 - "api-config.ts"
Cohesion: 0.19
Nodes (14): AgentLifecycle(), AgentLifecycleClient, AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStep (+6 more)

### Community 120 - "prisma.ts"
Cohesion: 0.08
Nodes (45): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), applyEscalation(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest() (+37 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (29): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CompleteStep(), CreativityStep() (+21 more)

### Community 123 - "uploadKnowledgeFiles"
Cohesion: 0.15
Nodes (18): onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), createFolderSchema, createKnowledgeFolder(), createKnowledgeFromUrl(), createTextSchema (+10 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (15): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+7 more)

### Community 127 - "crawl-website.ts"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 128 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

### Community 129 - "framer-motion"
Cohesion: 0.14
Nodes (18): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+10 more)

### Community 130 - "process-message.ts"
Cohesion: 0.06
Nodes (40): formSubmitSchema, POST(), executeOneTool(), executeToolCalls(), processMessage(), ProcessMessageInput, ProcessMessageResult, ProcessStreamEvent (+32 more)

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
Cohesion: 0.19
Nodes (14): AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG, LANGUAGE_ORDER, TemplateAvatar() (+6 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 141 - "AgentDetailTabs.tsx"
Cohesion: 0.19
Nodes (16): agentDetailInclude, AgentDetailTabId, AgentDetailWithRelations, AgentDetailPreviewTab(), Props, AgentDetailShell(), AgentDetailShellProps, isValidTab() (+8 more)

### Community 142 - "logServerWarning"
Cohesion: 0.07
Nodes (48): GET(), POST(), POST(), maskKeypadEntries(), maybeRedactPii(), redactPii(), clientIpFromHeaders(), consumeChatRateLimit() (+40 more)

### Community 143 - "@prisma/client"
Cohesion: 0.31
Nodes (7): POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess, WidgetSessionAgent

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 146 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 147 - "oauth-state.ts"
Cohesion: 0.24
Nodes (13): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "KnowledgeBaseClient.tsx"
Cohesion: 0.06
Nodes (59): KnowledgePage(), ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, AGENT_TONES, AGENT_TYPES, AgentDetailAdvancedTabProps (+51 more)

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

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
Cohesion: 0.08
Nodes (42): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings() (+34 more)

### Community 168 - "DeployPhoneManage.tsx"
Cohesion: 0.11
Nodes (21): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, AudioWaveform(), CallTimer(), PhoneCallPreviewPanel() (+13 more)

### Community 179 - "api-config.ts"
Cohesion: 0.50
Nodes (6): buildAgentChatApiUrl(), ApiSampleLanguage, buildApiCurlSample(), buildApiFetchSample(), buildApiPythonSample(), buildApiSample()

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1150 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `app/layout.tsx` to `shopify/callback/route.ts`, `AppIcon`, `process-message.ts`, `cn`, `sessions.ts`, `ChatWidget.tsx`, `framer-motion`, `@prisma/client`, `Button`, `AgentVariablesSheet.tsx`, `web-chat-config.ts`, `AgentDetailTabs.tsx`, `logServerWarning`, `@prisma/client`, `brand.ts`, `brand.ts`, `DeployMessengerManage.tsx`, `vitest`, `repull/connect.ts`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `gmail-connection.ts`, `prisma.ts`, `logServerError`, `shopify.ts`, `dependencies`, `ChatTimeSlotPicker.tsx`, `useChat.ts`, `shopify/verify.ts`, `loadDeployAgent`, `gmail/inbound.ts`, `billing/page.tsx`, `agent-security/constants.ts`, `zernio.ts`, `SkeletonBlock`, `WhatsAppSettingsTab.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `useRouter`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `sms-connection.ts`, `ActionCatalogIcon.tsx`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `getOrgPrismaId`, `zernio/client.ts`, `i18n/config.ts`, `server/index.ts`, `with`, `webhooks/route.ts`, `updateAgentDeployment`, `zernio/inbound.ts`, `package.json`, `robots.ts`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `uploadKnowledgeFiles`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09102564102564102 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `shopify/callback/route.ts`, `process-message.ts`, `custom-form-action.ts`, `sessions.ts`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `AppIcon`, `shopify/tools.ts`, `web-chat-config.ts`, `AgentDetailTabs.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `logServerWarning`, `brand.ts`, `pricing/page.tsx`, `calendar/service.ts`, `KnowledgeBaseClient.tsx`, `calendar/connect.ts`, `DeployWordPressManage.tsx`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `registry.ts`, `gmail-connection.ts`, `prisma.ts`, `repull/inbound.ts`, `dependencies`, `repull/context.ts`, `loadDeployAgent`, `api-config.ts`, `collect-leads-action.ts`, `gmail/inbound.ts`, `billing/page.tsx`, `WhatsAppSettingsTab.tsx`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `TemplateStackedCard.tsx`, `migrate-suggested-messages.ts`, `vitest`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `getOrgPrismaId`, `pipeline.ts`, `run-question.ts`, `updateAgentDeployment`, `zernio/inbound.ts`, `AgentVisibilityPill.tsx`, `AgentDetailSecurityTab`, `package.json`, `DeployWhatsAppManage.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `uploadKnowledgeFiles`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.05311250713877784 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `AppIcon` to `framer-motion`, `cn`, `custom-form-action.ts`, `sessions.ts`, `@prisma/client`, `Button`, `AgentVariablesSheet.tsx`, `AppIcon`, `next.config.mjs`, `web-chat-config.ts`, `AgentDetailTabs.tsx`, `stats-bold.tsx`, `pricing/page.tsx`, `KnowledgeBaseClient.tsx`, `[[...sign-in]]/page.tsx`, `DeployWordPressManage.tsx`, `brand.ts`, `DeployMessengerManage.tsx`, `DeployInstagramManage.tsx`, `AgentTestsPanel.tsx`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `VoiceCallView.tsx`, `gmail-connection.ts`, `DeployPhoneManage.tsx`, `shopify.ts`, `dependencies`, `ChatTimeSlotPicker.tsx`, `loadDeployAgent`, `zernio.ts`, `AgentDetailAnalyticsTab.tsx`, `SkeletonBlock`, `AgentDetailAgentTab.tsx`, `repull.ts`, `useRouter`, `ThreeWaysSection.tsx`, `sms-connection.ts`, `ActionCatalogIcon.tsx`, `parseWebChatConfig`, `ConversationDetailSheet.tsx`, `ResolutionChart.tsx`, `app/layout.tsx`, `getOrgPrismaId`, `i18n/config.ts`, `with`, `DashboardClient.tsx`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `AgentVisibilityPill.tsx`, `package.json`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `NewAgentWizard.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.04751557293930175 - nodes in this community are weakly interconnected._