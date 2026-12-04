# Graph Report - Anselio  (2026-11-28)

## Corpus Check
- 746 files · ~335,092 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4241 nodes · 13457 edges · 187 communities (161 shown, 26 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3c88b39`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- logServerWarning
- AppIcon
- cn
- useRouter
- LiveMonitorClient.tsx
- ChatWidget.tsx
- phone-connection.ts
- pricing/page.tsx
- DeployChatWidgetManage.tsx
- WidgetEmbedSnippetSection.tsx
- cn
- registry.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- next-intl
- brand.ts
- getOrgPrismaId
- logServerError
- sync-agent.ts
- calendar/connect.ts
- ResolutionChart.tsx
- dependencies
- DeployHelpPageManage.tsx
- web-chat-config.ts
- clsx
- collect-leads-action.ts
- actions/knowledge.ts
- ai-facts.ts
- CustomButtonsEditor.tsx
- Input
- repull/connect.ts
- DotMatrixHands
- ChatWidget
- shopify/tools.ts
- KnowledgeBaseClient.tsx
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- dependencies
- run-question.ts
- calendar/service.ts
- useChat.ts
- calendar/service.ts
- useChat.ts
- AgentStackedCard.tsx
- llm.ts
- updateAgentDeployment
- loadDeployAgent
- web-chat-access.ts
- vitest
- plan-features.ts
- pbxme/client.ts
- hostaway/client.ts
- DeployEmailManage.tsx
- DeployWhatsAppManage.tsx
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- DeployMessengerManage.tsx
- repull/client.ts
- AgentDetailAgentTab.tsx
- repull.ts
- react
- ThreeWaysSection.tsx
- vapi-sip.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- parseWebChatConfig
- process-message.ts
- NewAgentWizard.tsx
- MockCard
- repull/context.ts
- list-org-leads.ts
- push/route.ts
- oauth-state.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- retention.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- wizard-types.ts
- book-appointment-action.ts
- sessions.ts
- SuccessRateChart.tsx
- custom-form-action.ts
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- deploy-catalog.ts
- package.json
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- AgentDetailTabs.tsx
- save-lead.ts
- webhook-payload.ts
- DeployWhatsAppManage.tsx
- DeployInstagramManage.tsx
- zernio/inbound.ts
- KnowledgeBaseClient.tsx
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- AgentDetailAnalyticsTab.tsx
- signature.ts
- CustomFormActionSheet.tsx
- middleware.ts
- channels.ts
- api-config.ts
- prisma.ts
- InboxClient.tsx
- brand.ts
- actions/knowledge.ts
- mcp.json
- zernio/inbound.ts
- HostawayDeployPage.tsx
- webhook-config.ts
- agent-tests.ts
- ChatVisual.tsx
- shopify/callback/route.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- DeployEmailManage.tsx
- DeployEmailManage.tsx
- InstagramConfigTabs.tsx
- health-check.ts
- chart.tsx
- stats-bold.tsx
- HelpPageShell.tsx
- HeroVoiceSpheres.tsx
- oauth-state.ts
- stats-bold.tsx
- @radix-ui/react-popover
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- remark-gfm
- PhoneDiagnosticsCard.tsx
- @hugeicons/react
- AgentDetailKnowledgeTab.tsx
- loading-state.tsx
- middleware.ts
- AgentTestsPanel.tsx
- pipeline.ts
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
- StartStep.tsx
- widget-session-access.ts
- webhooks/route.ts
- ChatWidgetSuggestedMessages
- detect-currency.ts
- @hugeicons/core-free-icons
- mammoth
- @radix-ui/react-dropdown-menu
- react-markdown
- svix
- unpdf

## God Nodes (most connected - your core abstractions)
1. `cn()` - 331 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 167 edges
4. `react` - 151 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 106 edges
8. `logServerWarning()` - 102 edges
9. `Link` - 97 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `onSubmit()` --calls--> `uploadKnowledgeFiles()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailKnowledgeTab.tsx → lib/actions/knowledge.ts
- `onSubmit()` --calls--> `createKnowledgeText()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailKnowledgeTab.tsx → lib/actions/knowledge.ts
- `onSubmit()` --calls--> `uploadKnowledgeFiles()`  [EXTRACTED]
  components/dashboard/knowledge/KnowledgeBaseClient.tsx → lib/actions/knowledge.ts
- `onSubmit()` --calls--> `createKnowledgeText()`  [EXTRACTED]
  components/dashboard/knowledge/KnowledgeBaseClient.tsx → lib/actions/knowledge.ts
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`

## Communities (187 total, 26 thin omitted)

### Community 0 - "logServerWarning"
Cohesion: 0.13
Nodes (29): register(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv(), CRITICAL_VARS (+21 more)

### Community 1 - "AppIcon"
Cohesion: 0.10
Nodes (28): ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader(), ChatWidgetManageHeaderProps (+20 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (48): AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems, DashboardRouteLayout(), FULLSCREEN_DASHBOARD_PATHS (+40 more)

### Community 3 - "useRouter"
Cohesion: 0.08
Nodes (55): isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetField(), ActionSheetSection(), ActionSheetShell(), ActionSheetToggleRow(), buildBookAppointmentActionDraft() (+47 more)

### Community 4 - "LiveMonitorClient.tsx"
Cohesion: 0.11
Nodes (33): LiveMonitorPage(), ReservationsPage(), KnowledgeBaseClient(), LeadsClient(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime() (+25 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (48): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps (+40 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.14
Nodes (29): CARRIER_USSD, LastMode, PhoneNumbersTab(), PhoneNumbersTabProps, connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri() (+21 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.13
Nodes (24): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingView() (+16 more)

### Community 8 - "DeployChatWidgetManage.tsx"
Cohesion: 0.09
Nodes (31): DeployWordPressPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+23 more)

### Community 9 - "WidgetEmbedSnippetSection.tsx"
Cohesion: 0.15
Nodes (15): HelpPageEmbedSection(), WidgetEmbedFromAgentProps, WidgetEmbedSnippetSection(), WidgetEmbedSnippetSectionProps, WordPressEmbedTab(), WordPressEmbedTabProps, buildHelpEmbedUrl(), buildHelpPageUrl() (+7 more)

### Community 10 - "cn"
Cohesion: 0.06
Nodes (39): ChatWidgetLauncherPreview(), ChatWidgetLauncherPreviewProps, PreviewSiteBackdrop(), ChecklistItem(), WhatsAppTestTabProps, UserAvatarMenu(), FaqItem, FaqList() (+31 more)

### Community 11 - "registry.ts"
Cohesion: 0.09
Nodes (32): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+24 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.14
Nodes (21): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+13 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.11
Nodes (33): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+25 more)

### Community 16 - "next-intl"
Cohesion: 0.05
Nodes (63): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+55 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (40): agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, CreateAgentFromOnboardingInput (+32 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.13
Nodes (29): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+21 more)

### Community 19 - "logServerError"
Cohesion: 0.12
Nodes (20): GET(), GET(), GET(), handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection() (+12 more)

### Community 20 - "sync-agent.ts"
Cohesion: 0.12
Nodes (27): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), getToolDefinitionsForAgent(), isAssemblyAiConfigured(), listKnowledgeKeyterms(), buildAssemblyAiAgentPayload() (+19 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.14
Nodes (28): buildCalendlyAuthUrl(), CalendlyTokenResponse, exchangeCalendlyCode(), getCalendlyOAuthRedirectUri(), getClientId(), getClientSecret(), postToken(), refreshCalendlyAccessToken() (+20 more)

### Community 22 - "ResolutionChart.tsx"
Cohesion: 0.24
Nodes (10): monthLabel(), Props, ResolutionChart(), Sample, SERIES, smoothPath(), TICKS, useReducedMotion() (+2 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.24
Nodes (14): HelpPagePreviewFrame(), DeployHelpPageManage(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft, HelpPageConfigTabId (+6 more)

### Community 25 - "web-chat-config.ts"
Cohesion: 0.11
Nodes (30): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, ChatSuggestionPillsLayout, ChatSuggestionPillsProps, CollectLeadsActionConfig (+22 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "ai-facts.ts"
Cohesion: 0.11
Nodes (27): GET(), revalidate, GET(), revalidate, LocaleLayout(), Locale, locales, ANSELIO_FACT_SHEET (+19 more)

### Community 30 - "CustomButtonsEditor.tsx"
Cohesion: 0.15
Nodes (16): actionSheetInputClass, buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave() (+8 more)

### Community 31 - "Input"
Cohesion: 0.07
Nodes (48): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, emptyFormField(), newFieldId(), CustomFormFieldsEditor(), addField() (+40 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (28): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+20 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidget"
Cohesion: 0.28
Nodes (8): ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize, ChatWidgetProps, DockStage, getStoredPopupDismissed(), LAUNCHER_MAX_WIDTH, setStoredPopupDismissed()

### Community 35 - "shopify/tools.ts"
Cohesion: 0.11
Nodes (28): fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct (+20 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (26): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+18 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.11
Nodes (25): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+17 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.17
Nodes (24): parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+16 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (30): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+22 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (24): getApiKey(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage(), handleRepullInbound() (+16 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, class-variance-authority@^0.7.1, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, date-fns@^4.1.0, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0 (+29 more)

### Community 43 - "run-question.ts"
Cohesion: 0.22
Nodes (14): loadKnowledgeContext(), RunAgentTestQuestionResult, embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext() (+6 more)

### Community 44 - "calendar/service.ts"
Cohesion: 0.10
Nodes (31): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+23 more)

### Community 45 - "useChat.ts"
Cohesion: 0.08
Nodes (27): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), blobToBase64(), ChatDeployment (+19 more)

### Community 46 - "calendar/service.ts"
Cohesion: 0.10
Nodes (45): buildDateTimeContextSection(), resolvePromptTimeZone(), handleBookAppointment(), handleListAvailableSlots(), parseYmd(), handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput (+37 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "AgentStackedCard.tsx"
Cohesion: 0.14
Nodes (19): AgentsPage(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentEmptyState(), AgentActionsMenu(), AgentActionsMenuProps (+11 more)

### Community 49 - "llm.ts"
Cohesion: 0.05
Nodes (53): AgentTestsPanel(), rowFromPersisted(), statusFromRun(), addAgentTestQuestion(), AgentTestQuestionRow, deleteAgentTestQuestion(), listAgentTestQuestions(), promptSchema (+45 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.21
Nodes (17): GET(), NO_STORE_HEADERS, runtime, getAgentChannel(), fetchCustomerEmail(), markShopifyWidgetSeen(), contextSecret(), hmacBase64() (+9 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.11
Nodes (21): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), AgentDetailPage(), DashboardPage(), DeployApiManage() (+13 more)

### Community 52 - "web-chat-access.ts"
Cohesion: 0.10
Nodes (34): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, POST() (+26 more)

### Community 53 - "vitest"
Cohesion: 0.13
Nodes (22): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+14 more)

### Community 54 - "plan-features.ts"
Cohesion: 0.11
Nodes (26): BillingPlan, PAID_PLANS, CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, isPhoneAddonEligible(), monthlyCallMinuteCap(), PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS (+18 more)

### Community 55 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (24): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+16 more)

### Community 59 - "zernio.ts"
Cohesion: 0.16
Nodes (24): Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props, ZernioOAuthButton(), handleConnect() (+16 more)

### Community 60 - "health-check.ts"
Cohesion: 0.18
Nodes (21): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "DeployMessengerManage.tsx"
Cohesion: 0.14
Nodes (19): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+11 more)

### Community 63 - "repull/client.ts"
Cohesion: 0.10
Nodes (24): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+16 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.16
Nodes (24): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+16 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (30): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+22 more)

### Community 66 - "react"
Cohesion: 0.05
Nodes (55): ChatTypewriterQuestionProps, AgentDetailSecurityTabProps, ApiExamplesTabProps, LANGUAGES, ApiSetupTab(), ApiSetupTabProps, StatusPill(), ChatWidgetColorField() (+47 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.20
Nodes (17): AgentLifecycleClient(), FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar() (+9 more)

### Community 68 - "vapi-sip.ts"
Cohesion: 0.18
Nodes (15): importByocNumberToVapi(), removeByocNumberFromVapi(), createByoSipCredential(), createNativeSipPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), sipGatewayHost() (+7 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+10 more)

### Community 72 - "components.json"
Cohesion: 0.14
Nodes (16): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+8 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.12
Nodes (23): resolveSuggestedMessages(), parseCollectLeadsActionConfig(), parseFieldRequirement(), CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL (+15 more)

### Community 74 - "process-message.ts"
Cohesion: 0.11
Nodes (32): BookAppointmentActionDraft, executeOneTool(), executeToolCalls(), processMessage(), ProcessMessageInput, ProcessStreamEvent, TEMPERATURE_MAP, bookingPickerStore (+24 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (35): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CompleteStep(), CompleteStepProps (+27 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.20
Nodes (16): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+8 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.09
Nodes (26): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadsClientProps, getSidebarAgentsList() (+18 more)

### Community 79 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 80 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.17
Nodes (19): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+11 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "retention.ts"
Cohesion: 0.39
Nodes (7): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.10
Nodes (29): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload() (+21 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "wizard-types.ts"
Cohesion: 0.17
Nodes (13): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+5 more)

### Community 87 - "book-appointment-action.ts"
Cohesion: 0.19
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 88 - "sessions.ts"
Cohesion: 0.19
Nodes (11): AnalyticsPage(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, DashboardStats, getDashboardStats(), getSessionMessages(), InboxMessage (+3 more)

### Community 89 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 90 - "custom-form-action.ts"
Cohesion: 0.10
Nodes (27): CustomFormActionDraft, draftsEqual(), fieldsEqual(), CustomFormPreviewProps, buildChatFormUi(), ChatFormFieldUi, ChatFormUi, toChatFormFieldUi() (+19 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (15): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, ZernioAccount, ZernioError, ZernioErrorDetails, ZernioProfile (+7 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "compilerOptions"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "deploy-catalog.ts"
Cohesion: 0.11
Nodes (29): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+21 more)

### Community 97 - "package.json"
Cohesion: 0.07
Nodes (28): @clerk/localizations@^4.12.0, @deepgram/sdk@^5.2.0, dotenv@^17.4.2, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-radio-group@^1.4.1, @radix-ui/react-select@^2.2.6, @radix-ui/react-switch@^1.2.6 (+20 more)

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.12
Nodes (21): AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps (+13 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.15
Nodes (20): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+12 more)

### Community 102 - "AgentDetailTabs.tsx"
Cohesion: 0.13
Nodes (24): AgentDetailTabId, AgentDetailPreviewTab(), AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility() (+16 more)

### Community 103 - "save-lead.ts"
Cohesion: 0.06
Nodes (40): formSubmitSchema, POST(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+32 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "DeployInstagramManage.tsx"
Cohesion: 0.16
Nodes (15): DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+7 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.18
Nodes (18): POST(), deliverAlert(), recordDelivery(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch() (+10 more)

### Community 108 - "KnowledgeBaseClient.tsx"
Cohesion: 0.10
Nodes (15): ActionCard(), FilesDialog(), onSubmit(), FolderDialog(), onSubmit(), FolderSelect(), formatRowDate(), ModalHeader() (+7 more)

### Community 109 - "storage.ts"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "seed.ts"
Cohesion: 0.33
Nodes (7): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, SectionPlaceholder(), SectionPlaceholderProps, StackSpread, StackSpreadSection()

### Community 113 - "verify-ai-visibility.mjs"
Cohesion: 0.18
Nodes (15): EASE_OUT, DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient() (+7 more)

### Community 114 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.19
Nodes (16): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+8 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "CustomFormActionSheet.tsx"
Cohesion: 0.14
Nodes (22): ActionSheetEnableRowProps, ActionSheetFieldProps, ActionSheetList(), ActionSheetListItem(), ActionSheetListProps, ActionSheetSectionProps, ActionSheetSettingsGroup(), ActionSheetSettingsGroupProps (+14 more)

### Community 117 - "middleware.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "channels.ts"
Cohesion: 0.21
Nodes (13): WhatsAppSettingsTab(), load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema (+5 more)

### Community 119 - "api-config.ts"
Cohesion: 0.25
Nodes (10): BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props, StepVisual() (+2 more)

### Community 120 - "prisma.ts"
Cohesion: 0.08
Nodes (47): applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), EscalationDecision (+39 more)

### Community 121 - "InboxClient.tsx"
Cohesion: 0.12
Nodes (13): InboxPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, formatDurationDisplay(), formatSessionDate(), InboxClient() (+5 more)

### Community 122 - "brand.ts"
Cohesion: 0.16
Nodes (13): companySizeSchema, POST(), salesContactSchema, formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt(), BRAND_DOMAIN, BRAND_EMAILS (+5 more)

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.10
Nodes (32): KnowledgePage(), UrlDialog(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings(), createFolderSchema, createKnowledgeFromUrl(), createKnowledgeText() (+24 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.37
Nodes (10): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), BRAND_URL (+2 more)

### Community 127 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 128 - "agent-tests.ts"
Cohesion: 0.21
Nodes (14): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+6 more)

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.31
Nodes (6): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform(), framer-motion

### Community 130 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (23): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+15 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.20
Nodes (10): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+2 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.17
Nodes (16): AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG, LANGUAGE_ORDER, TemplateAvatar() (+8 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.13
Nodes (21): EmailConfigTabId, EmailConfigTabs(), EmailConfigTabsProps, resolveLabelNames(), EmailConnectionTab(), handleDisconnect(), handleTestEmail(), EmailConnectionTabProps (+13 more)

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.24
Nodes (16): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+8 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 142 - "health-check.ts"
Cohesion: 0.20
Nodes (15): maskKeypadEntries(), maybeRedactPii(), redactPii(), FAILURE_WINDOW_DAYS, findLineForAgent(), isFailureReason(), loadLineContext(), notifyLineState() (+7 more)

### Community 143 - "chart.tsx"
Cohesion: 0.17
Nodes (15): DetailArea(), useGradId(), ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent (+7 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "HelpPageShell.tsx"
Cohesion: 0.23
Nodes (7): HelpPageFrameProps, HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), HelpPageNavLink, WebChatHelpPageTheme

### Community 146 - "HeroVoiceSpheres.tsx"
Cohesion: 0.19
Nodes (7): BASE_SPHERES, HeroVoiceSpheres(), SlotValues, slotValues(), buttonVariants, Calendar(), CalendarProps

### Community 147 - "oauth-state.ts"
Cohesion: 0.24
Nodes (13): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 160 - "PhoneDiagnosticsCard.tsx"
Cohesion: 0.21
Nodes (9): PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem (+1 more)

### Community 161 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 162 - "AgentDetailKnowledgeTab.tsx"
Cohesion: 0.11
Nodes (32): NewAgentPage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), ensureOrgDocsLoaded(), onSelectOrgDoc(), AttachedDocRow, DocRowActions() (+24 more)

### Community 163 - "loading-state.tsx"
Cohesion: 0.17
Nodes (11): CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant, orbit (+3 more)

### Community 164 - "middleware.ts"
Cohesion: 0.17
Nodes (11): defaultLocale, routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute (+3 more)

### Community 165 - "AgentTestsPanel.tsx"
Cohesion: 0.12
Nodes (17): ApiResponse, ApiTryPanel(), ApiTryPanelProps, ChatTurn, FailedMark(), InProgressMark(), PanelRow, PassedMark() (+9 more)

### Community 166 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 176 - "StartStep.tsx"
Cohesion: 0.22
Nodes (5): StartStepProps, AgentCard(), AgentCardProps, formatRelativeDate(), EnterprisePlanCardProps

### Community 177 - "widget-session-access.ts"
Cohesion: 0.31
Nodes (7): POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess, WidgetSessionAgent

### Community 178 - "webhooks/route.ts"
Cohesion: 0.38
Nodes (6): CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1134 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `wizard-types.ts` to `AppIcon`, `shopify/callback/route.ts`, `useRouter`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `DeployChatWidgetManage.tsx`, `pricing/page.tsx`, `DeployEmailManage.tsx`, `registry.ts`, `model-registry.ts`, `create-reservation-request.ts`, `DeployEmailManage.tsx`, `health-check.ts`, `brand.ts`, `getOrgPrismaId`, `calendar/connect.ts`, `web-chat-config.ts`, `Input`, `repull/connect.ts`, `PhoneDiagnosticsCard.tsx`, `AgentDetailKnowledgeTab.tsx`, `shopify/tools.ts`, `AgentTestsPanel.tsx`, `pipeline.ts`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `dependencies`, `run-question.ts`, `calendar/service.ts`, `useChat.ts`, `AgentStackedCard.tsx`, `llm.ts`, `web-chat-access.ts`, `vitest`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `AgentDetailAgentTab.tsx`, `react`, `inbound/route.ts`, `parseWebChatConfig`, `process-message.ts`, `NewAgentWizard.tsx`, `repull/context.ts`, `list-org-leads.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `book-appointment-action.ts`, `sessions.ts`, `custom-form-action.ts`, `deploy-catalog.ts`, `package.json`, `AgentVariablesSheet.tsx`, `AgentDetailTabs.tsx`, `save-lead.ts`, `DeployInstagramManage.tsx`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `prisma.ts`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `logServerWarning` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `AppIcon`, `cn`, `useRouter`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `DeployChatWidgetManage.tsx`, `WidgetEmbedSnippetSection.tsx`, `ConversationDetailSheet.tsx`, `chart.tsx`, `next-intl`, `HelpPageShell.tsx`, `HeroVoiceSpheres.tsx`, `stats-bold.tsx`, `web-chat-config.ts`, `CustomButtonsEditor.tsx`, `Input`, `ChatWidget`, `AgentDetailKnowledgeTab.tsx`, `loading-state.tsx`, `AgentTestsPanel.tsx`, `PhoneCallPreviewPanel.tsx`, `useChat.ts`, `StartStep.tsx`, `ChatWidgetSuggestedMessages`, `DeployWhatsAppManage.tsx`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `react`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `components.json`, `NewAgentWizard.tsx`, `list-org-leads.ts`, `compilerOptions`, `deploy-catalog.ts`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentDetailTabs.tsx`, `DeployInstagramManage.tsx`, `KnowledgeBaseClient.tsx`, `verify-ai-visibility.mjs`, `CustomFormActionSheet.tsx`, `channels.ts`, `api-config.ts`, `InboxClient.tsx`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.1036077705827937 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `agent-tests.ts`, `AppIcon`, `cn`, `useRouter`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `phone-connection.ts`, `pricing/page.tsx`, `@prisma/client`, `DeployChatWidgetManage.tsx`, `WidgetEmbedSnippetSection.tsx`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `cn`, `seed-product-assistant.ts`, `next-intl`, `HelpPageShell.tsx`, `HeroVoiceSpheres.tsx`, `ChatVisual.tsx`, `chart.tsx`, `ResolutionChart.tsx`, `DeployHelpPageManage.tsx`, `collect-leads-action.ts`, `CustomButtonsEditor.tsx`, `Input`, `DotMatrixHands`, `ChatWidget`, `AgentDetailKnowledgeTab.tsx`, `KnowledgeBaseClient.tsx`, `AgentTestsPanel.tsx`, `loading-state.tsx`, `PhoneCallPreviewPanel.tsx`, `dependencies`, `useChat.ts`, `loadDeployAgent`, `plan-features.ts`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `NewAgentWizard.tsx`, `list-org-leads.ts`, `shopify/callback/route.ts`, `deploy-catalog.ts`, `package.json`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentDetailTabs.tsx`, `DeployInstagramManage.tsx`, `KnowledgeBaseClient.tsx`, `verify-ai-visibility.mjs`, `CustomFormActionSheet.tsx`, `InboxClient.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08033362598770852 - nodes in this community are weakly interconnected._