# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 788 files · ~374,058 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4421 nodes · 14159 edges · 167 communities (150 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ae0d98e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- next-intl
- cn
- custom-form-action.ts
- InboxClient
- ChatWidget.tsx
- vapi-sip.ts
- phone-connection.ts
- ApiSetupTab.tsx
- AgentDetailKnowledgeTab
- KnowledgeBaseClient.tsx
- Button
- web-chat-config.ts
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- pbxme/client.ts
- brand.ts
- pricing/page.tsx
- registry.ts
- refunds/service.ts
- calendar/connect.ts
- calendar/service.ts
- dependencies
- prisma.ts
- updateAgentDeployment
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- clsx
- InstagramConfigTabs.tsx
- repull/client.ts
- DotMatrixHands
- shopify/tools.ts
- [[...sign-in]]/page.tsx
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- ActionCatalogIcon.tsx
- shopify.ts
- handlers.ts
- package.json
- getOrgPrismaId
- booking-block.ts
- ChatTimeSlotPicker
- AgentVariablesSheet.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- useChat.ts
- loadDeployAgent
- actions/knowledge.ts
- Input
- next
- inbound/route.ts
- hostaway/client.ts
- billing/page.tsx
- WhatsAppChatMock.tsx
- zernio.ts
- ChatFloating.tsx
- SkeletonBlock
- list-org-leads.ts
- shopify/client.ts
- AgentDetailAgentTab.tsx
- repull.ts
- BookAppointmentActionSheet.tsx
- [locale]/page.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- session-handler.ts
- web-chat-config.ts
- book-appointment-action.ts
- ThreeWaysSection.tsx
- MockCard
- ConversationDetailSheet.tsx
- process-message.ts
- app-url.ts
- load-help-page-settings.ts
- vector-store.ts
- RefundsClient.tsx
- vitest
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- chat/transcribe/route.ts
- ReservationsClient.tsx
- app/layout.tsx
- wizard-types.ts
- zernio/client.ts
- run-question.ts
- pipeline.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- middleware.ts
- server/index.ts
- with
- whatsapp/service.ts
- LeadsClient.tsx
- DashboardClient.tsx
- health-check.ts
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- whatsapp-settings.ts
- AgentDetailKnowledgeTab
- AgentDetailSecurityTab
- llm.ts
- refund-action.ts
- ChatWidgetFloating.tsx
- loading-state.tsx
- signature.ts
- retention.ts
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- AgentLifecycle.tsx
- NewAgentWizard.tsx
- PhoneNumbersTab.tsx
- mcp.json
- zernio/inbound.ts
- diagnostics.ts
- VoiceVisual.tsx
- extractTextFromBuffer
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
- @radix-ui/react-popover
- summarize-session.ts
- WordPressConfigTabs.tsx
- stats-bold.tsx
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- AgentDetailTabs.tsx
- oauth-state.ts
- VoiceCallView.tsx
- assemblyai/tools.ts
- api-config.ts
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 344 edges
2. `AppIcon()` - 220 edges
3. `next-intl` - 178 edges
4. `react` - 162 edges
5. `getOrgPrismaId()` - 142 edges
6. `Button` - 133 edges
7. `next` - 114 edges
8. `Link` - 109 edges
9. `logServerWarning()` - 105 edges
10. `prisma` - 97 edges

## Surprising Connections (you probably didn't know these)
- `handleEmailToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployEmailManage.tsx → lib/actions/agents.ts
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts
- `handlePhoneToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/agents.ts
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`

## Communities (167 total, 17 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.09
Nodes (29): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+21 more)

### Community 1 - "next-intl"
Cohesion: 0.06
Nodes (57): AgentDetailError(), AgentNotFound(), AnalyticsPage(), AgentVisibilityPillProps, ApiConfigTabId, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader() (+49 more)

### Community 2 - "cn"
Cohesion: 0.05
Nodes (81): Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+73 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.09
Nodes (31): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreviewProps (+23 more)

### Community 4 - "InboxClient"
Cohesion: 0.14
Nodes (13): InboxPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, formatDurationDisplay(), formatSessionDate(), InboxClient() (+5 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.10
Nodes (26): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+18 more)

### Community 6 - "vapi-sip.ts"
Cohesion: 0.18
Nodes (17): importByocNumberToVapi(), removeByocNumberFromVapi(), createByoSipCredential(), createNativeSipPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), importByoPhoneNumber() (+9 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.15
Nodes (30): PhoneNumbersTab(), connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri(), getMoroccanNumber(), getPhoneConnectionSettings(), importCarrierNumber() (+22 more)

### Community 8 - "ApiSetupTab.tsx"
Cohesion: 0.04
Nodes (66): StartStepProps, MockSiteFrameProps, AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), save() (+58 more)

### Community 9 - "AgentDetailKnowledgeTab"
Cohesion: 0.14
Nodes (22): LiveMonitorPage(), ActionCard(), formatRowDate(), KnowledgeBaseClient(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime() (+14 more)

### Community 10 - "KnowledgeBaseClient.tsx"
Cohesion: 0.06
Nodes (44): AgentDetailActionsTabProps, AttachedDocRow, FilesDialog(), onSubmit(), ModalHeader(), OrgDocRow, TextDialog(), onSubmit() (+36 more)

### Community 11 - "Button"
Cohesion: 0.09
Nodes (34): AgentsPage(), handleVisibility(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard() (+26 more)

### Community 12 - "web-chat-config.ts"
Cohesion: 0.13
Nodes (27): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, MockSiteFrame(), EscalationActionConfig (+19 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (20): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+12 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.14
Nodes (24): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent(), createWebhookSubscription() (+16 more)

### Community 16 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (19): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+11 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (45): NewAgentPage(), agentDetailInclude, ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow (+37 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (52): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+44 more)

### Community 19 - "registry.ts"
Cohesion: 0.08
Nodes (33): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, ChatBotPromptInput, chatBotSystemPromptV1(), buildCustomFormPromptSection(), baseInput (+25 more)

### Community 20 - "refunds/service.ts"
Cohesion: 0.13
Nodes (22): handleRequestRefund(), ResolvedRefundAction, evaluateRefund(), RefundDecision, RefundOrderSnapshot, toCents(), executeRefundRequest(), fail() (+14 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.08
Nodes (48): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+40 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.11
Nodes (28): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+20 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "prisma.ts"
Cohesion: 0.15
Nodes (21): companySizeSchema, POST(), salesContactSchema, processMessage(), InboundEmailPayload, ResolvedEmailSession, getResendClient(), sendEmail() (+13 more)

### Community 25 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (32): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetEmbedSection() (+24 more)

### Community 26 - "brand.ts"
Cohesion: 0.07
Nodes (42): GET(), revalidate, GET(), revalidate, LocaleLayout(), PRIVATE_PATHS, PRIVATE_SEGMENTS, defaultLocale (+34 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.19
Nodes (15): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+7 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.26
Nodes (10): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Bubble(), MessengerPreviewPanel(), nowTime(), Props (+2 more)

### Community 31 - "InstagramConfigTabs.tsx"
Cohesion: 0.33
Nodes (6): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps

### Community 32 - "repull/client.ts"
Cohesion: 0.06
Nodes (58): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider() (+50 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.14
Nodes (24): ToolContext, listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, toShopifyCustomerGid(), store, formatOrder() (+16 more)

### Community 35 - "[[...sign-in]]/page.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 36 - "compare/page.tsx"
Cohesion: 0.10
Nodes (39): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+31 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.11
Nodes (26): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+18 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.06
Nodes (69): GET(), DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual() (+61 more)

### Community 39 - "ActionCatalogIcon.tsx"
Cohesion: 0.12
Nodes (18): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+10 more)

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (29): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+21 more)

### Community 41 - "handlers.ts"
Cohesion: 0.19
Nodes (12): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+4 more)

### Community 42 - "package.json"
Cohesion: 0.04
Nodes (77): dependencies, class-variance-authority@^0.7.1, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, geist@^1.7.2 (+69 more)

### Community 43 - "getOrgPrismaId"
Cohesion: 0.16
Nodes (24): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+16 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.12
Nodes (39): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult (+31 more)

### Community 45 - "ChatTimeSlotPicker"
Cohesion: 0.31
Nodes (7): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), renderTranscript()

### Community 46 - "AgentVariablesSheet.tsx"
Cohesion: 0.14
Nodes (23): ActionSheetShell(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText() (+15 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.07
Nodes (52): dynamic, POST(), runtime, logServerWarning(), repullChannelLabel(), RepullOtaChannel, getRepullConversation(), getRepullProperty() (+44 more)

### Community 49 - "llm.ts"
Cohesion: 0.12
Nodes (24): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+16 more)

### Community 50 - "useChat.ts"
Cohesion: 0.18
Nodes (14): blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat() (+6 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.12
Nodes (20): DeployApiPage(), DeployChatWidgetPage(), DeployInstagramPage(), DeployMessengerPage(), DeployPhonePage(), DeployWordPressPage(), DashboardPage(), DeployPhoneManage() (+12 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.05
Nodes (43): KnowledgePage(), handleDelete(), createFolderSchema, createTextSchema, createUrlSchema, deleteKnowledgeDoc(), formatCreator(), getCreatorEmailsByClerkUserId() (+35 more)

### Community 53 - "Input"
Cohesion: 0.08
Nodes (31): CompleteStep(), CompleteStepProps, AGENT_TONES, AGENT_TYPES, AgentDetailAdvancedTabProps, CREATIVITY_LEVELS, ChatWidgetColorField(), ChatWidgetColorFieldProps (+23 more)

### Community 54 - "next"
Cohesion: 0.14
Nodes (11): formSubmitSchema, POST(), POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess (+3 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (25): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+17 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.11
Nodes (22): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+14 more)

### Community 58 - "WhatsAppChatMock.tsx"
Cohesion: 0.11
Nodes (19): Bubble(), DARK_MARKDOWN_VARS, formatClock(), SheetAction(), SheetState, StatusBar(), SystemChip(), WhatsAppChatMock() (+11 more)

### Community 59 - "zernio.ts"
Cohesion: 0.12
Nodes (29): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab(), Props, Props, ZernioConnectButton(), handleDisconnect() (+21 more)

### Community 60 - "ChatFloating.tsx"
Cohesion: 0.17
Nodes (16): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+8 more)

### Community 61 - "SkeletonBlock"
Cohesion: 0.15
Nodes (19): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+11 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.15
Nodes (17): listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig, buildAgentFormConfigMap(), extractFormContact(), formatCollectLeadLabel(), LeadCaptureType (+9 more)

### Community 63 - "shopify/client.ts"
Cohesion: 0.21
Nodes (14): isThrottled(), retryAfterMs(), ShopifyCostStatus, shopifyGraphql(), ShopifyGraphqlEnvelope, ShopifyGraphqlError, throttleWaitMs(), getShopifyApiVersion() (+6 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.16
Nodes (24): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+16 more)

### Community 65 - "repull.ts"
Cohesion: 0.10
Nodes (36): GET(), POST(), PubSubEnvelope, DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect() (+28 more)

### Community 66 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.05
Nodes (108): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+100 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (25): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+17 more)

### Community 68 - "provision.ts"
Cohesion: 0.16
Nodes (27): register(), bindPhoneNumberAgent(), importPhoneNumber(), isAssemblyAiConfigured(), syncAssemblyAiAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv() (+19 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+10 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.15
Nodes (21): POST(), getSession(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn (+13 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.10
Nodes (30): resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem() (+22 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.15
Nodes (18): BookAppointmentActionDraft, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), baseAction, BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE (+10 more)

### Community 75 - "ThreeWaysSection.tsx"
Cohesion: 0.15
Nodes (21): AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES, SIZE_CLASS, FrostedPanel(), HeroCopyReveal(), ScrollReveal() (+13 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.09
Nodes (33): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+25 more)

### Community 78 - "process-message.ts"
Cohesion: 0.07
Nodes (51): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings (+43 more)

### Community 79 - "app-url.ts"
Cohesion: 0.31
Nodes (10): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin() (+2 more)

### Community 80 - "load-help-page-settings.ts"
Cohesion: 0.36
Nodes (7): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, ResolvedWebChatHelpPageSettings

### Community 81 - "vector-store.ts"
Cohesion: 0.17
Nodes (17): buildTestChatContext(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion(), RunAgentTestQuestionResult, embed() (+9 more)

### Community 82 - "RefundsClient.tsx"
Cohesion: 0.25
Nodes (13): RefundsPage(), formatDate(), RefundsClient(), STATUS_ORDER, STATUS_PILLS, TableCell, approveRefundRequest(), listRefundRequests() (+5 more)

### Community 83 - "vitest"
Cohesion: 0.09
Nodes (32): CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+24 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.09
Nodes (33): chatRequestSchema, POST(), chatRequestSchema, POST(), maybeRedactPii(), ProcessMessageResult, AgentForApiAccess, ApiAccessError (+25 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.10
Nodes (33): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, ConversationRetentionDays (+25 more)

### Community 88 - "ReservationsClient.tsx"
Cohesion: 0.27
Nodes (11): ReservationsPage(), formatDate(), ReservationsClient(), STATUS_ORDER, STATUS_PILLS, listReservations(), listSchema, ReservationRow (+3 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.08
Nodes (29): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, generateMetadata() (+21 more)

### Community 90 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (15): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, ZernioAccount, ZernioError, ZernioErrorDetails, ZernioProfile (+7 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "middleware.ts"
Cohesion: 0.18
Nodes (10): routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute, isOnboardingRoute (+2 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.17
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.13
Nodes (7): vitest@^4.1.6, vitest, files, locales, missing, root, walk()

### Community 100 - "LeadsClient.tsx"
Cohesion: 0.21
Nodes (11): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadsClient(), LeadsClientProps (+3 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.07
Nodes (46): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+38 more)

### Community 102 - "health-check.ts"
Cohesion: 0.09
Nodes (28): GET(), POST(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings(), ChatMessagePayload, HandleUiBlockFailure, HandleUiBlockResult (+20 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.07
Nodes (33): BlogIndexPage(), BlogPostPage(), generateMetadata(), BlogCard, BlogLayout(), BlogShare(), BlogTableOfContents(), TocSection (+25 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.10
Nodes (33): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployApiManage(), handleApiToggle() (+25 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.07
Nodes (34): DeployHelpPagePage(), HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage() (+26 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession() (+9 more)

### Community 108 - "whatsapp-settings.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 109 - "AgentDetailKnowledgeTab"
Cohesion: 0.19
Nodes (15): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), DocRowActions(), handleDetach(), formatRowDate(), sourceIcon() (+7 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "refund-action.ts"
Cohesion: 0.26
Nodes (10): RefundActionDraft, DEFAULT_REFUND_DAILY_CAP, DEFAULT_REFUND_MAX_AMOUNT, DEFAULT_REFUND_WINDOW_DAYS, parsePositiveNumber(), parseReasons(), parseRefundActionConfig(), REFUND_REASONS (+2 more)

### Community 113 - "ChatWidgetFloating.tsx"
Cohesion: 0.17
Nodes (14): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+6 more)

### Community 114 - "loading-state.tsx"
Cohesion: 0.17
Nodes (12): CELL_SIZES, chevron, Elapsed(), LoadingState(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "retention.ts"
Cohesion: 0.39
Nodes (7): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 117 - "robots.ts"
Cohesion: 0.32
Nodes (7): AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents(), trainingAgents()

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.14
Nodes (21): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+13 more)

### Community 119 - "api-config.ts"
Cohesion: 0.25
Nodes (10): BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props, StepVisual() (+2 more)

### Community 120 - "prisma.ts"
Cohesion: 0.07
Nodes (45): EscalationsActionDraft, TRIGGER_FIELD_MAP, maskKeypadEntries(), redactPii(), applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment() (+37 more)

### Community 121 - "AgentLifecycle.tsx"
Cohesion: 0.33
Nodes (7): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, SectionPlaceholder(), SectionPlaceholderProps, StackSpread, StackSpreadSection()

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.07
Nodes (26): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+18 more)

### Community 123 - "PhoneNumbersTab.tsx"
Cohesion: 0.10
Nodes (16): Props, AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar(), PhoneConfigTabId, PhoneConfigTabs() (+8 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "diagnostics.ts"
Cohesion: 0.33
Nodes (6): APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem, PhoneDiagnosticStatus

### Community 127 - "VoiceVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 128 - "extractTextFromBuffer"
Cohesion: 0.40
Nodes (5): extractTextFromBuffer(), mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 129 - "framer-motion"
Cohesion: 0.18
Nodes (15): EASE_OUT, DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient() (+7 more)

### Community 130 - "form-submit-handler.ts"
Cohesion: 0.12
Nodes (18): handleShowCustomForm(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput, HandleFormSubmitResult, HandleFormSubmitSuccess, mockAgentFindFirst (+10 more)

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
Nodes (19): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+11 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.21
Nodes (9): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp(), framer-motion@^12.38.0 (+1 more)

### Community 142 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 143 - "WordPressConfigTabs.tsx"
Cohesion: 0.15
Nodes (12): WidgetEmbedSnippetSection(), WordPressConfigTabId, WordPressConfigTabsProps, WordPressEmbedTab(), WordPressEmbedTabProps, WordPressInstallTab(), WORDPRESS_PLUGIN_DOWNLOAD_PATH, buildWidgetEmbedSnippet() (+4 more)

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

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 162 - "AgentDetailTabs.tsx"
Cohesion: 0.06
Nodes (52): AgentDetailPage(), AgentDetailTabId, AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur() (+44 more)

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 165 - "VoiceCallView.tsx"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 179 - "api-config.ts"
Cohesion: 0.50
Nodes (6): buildAgentChatApiUrl(), ApiSampleLanguage, buildApiCurlSample(), buildApiFetchSample(), buildApiPythonSample(), buildApiSample()

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1179 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `next-intl` to `framer-motion`, `cn`, `InboxClient`, `ChatWidget.tsx`, `@prisma/client`, `ApiSetupTab.tsx`, `AgentDetailKnowledgeTab`, `KnowledgeBaseClient.tsx`, `Button`, `web-chat-config.ts`, `seed-product-assistant.ts`, `pricing/page.tsx`, `updateAgentDeployment`, `collect-leads-action.ts`, `DeployMessengerManage.tsx`, `DotMatrixHands`, `AgentDetailTabs.tsx`, `gmail-connection.ts`, `package.json`, `ChatTimeSlotPicker`, `AgentVariablesSheet.tsx`, `useChat.ts`, `Input`, `WhatsAppChatMock.tsx`, `zernio.ts`, `ChatFloating.tsx`, `AgentDetailAgentTab.tsx`, `BookAppointmentActionSheet.tsx`, `[locale]/page.tsx`, `twilio/client.ts`, `ThreeWaysSection.tsx`, `ConversationDetailSheet.tsx`, `app-url.ts`, `RefundsClient.tsx`, `ReservationsClient.tsx`, `app/layout.tsx`, `shopify/callback/route.ts`, `with`, `LeadsClient.tsx`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `ChatWidgetFloating.tsx`, `loading-state.tsx`, `DeployWhatsAppManage.tsx`, `NewAgentWizard.tsx`, `PhoneNumbersTab.tsx`, `zernio/inbound.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09446693657219973 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `health-check.ts` to `shopify/callback/route.ts`, `next-intl`, `form-submit-handler.ts`, `custom-form-action.ts`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `ApiSetupTab.tsx`, `KnowledgeBaseClient.tsx`, `Button`, `web-chat-config.ts`, `model-registry.ts`, `create-reservation-request.ts`, `brand.ts`, `pricing/page.tsx`, `registry.ts`, `refunds/service.ts`, `calendar/connect.ts`, `calendar/service.ts`, `updateAgentDeployment`, `repull/client.ts`, `AgentDetailTabs.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `package.json`, `getOrgPrismaId`, `repull/inbound.ts`, `useChat.ts`, `api-config.ts`, `actions/knowledge.ts`, `Input`, `inbound/route.ts`, `billing/page.tsx`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `BookAppointmentActionSheet.tsx`, `inbound/route.ts`, `web-chat-config.ts`, `book-appointment-action.ts`, `ConversationDetailSheet.tsx`, `process-message.ts`, `vector-store.ts`, `vitest`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `wizard-types.ts`, `pipeline.ts`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `AgentDetailSecurityTab`, `DeployWhatsAppManage.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `diagnostics.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.060087719298245613 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `shopify/callback/route.ts`, `next-intl`, `framer-motion`, `cn`, `InboxClient`, `ChatWidget.tsx`, `@prisma/client`, `ApiSetupTab.tsx`, `AgentDetailKnowledgeTab`, `KnowledgeBaseClient.tsx`, `Button`, `web-chat-config.ts`, `brand.ts`, `calendar/connect.ts`, `prisma.ts`, `brand.ts`, `repull/client.ts`, `AgentDetailTabs.tsx`, `compare/page.tsx`, `gmail-connection.ts`, `ActionCatalogIcon.tsx`, `shopify.ts`, `package.json`, `getOrgPrismaId`, `useChat.ts`, `repull/inbound.ts`, `loadDeployAgent`, `actions/knowledge.ts`, `inbound/route.ts`, `billing/page.tsx`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ThreeWaysSection.tsx`, `ConversationDetailSheet.tsx`, `process-message.ts`, `load-help-page-settings.ts`, `RefundsClient.tsx`, `agent-chat-handler.ts`, `web-chat-access.ts`, `chat/transcribe/route.ts`, `ReservationsClient.tsx`, `app/layout.tsx`, `middleware.ts`, `server/index.ts`, `with`, `LeadsClient.tsx`, `health-check.ts`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `retention.ts`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `AgentLifecycle.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.045670037926675094 - nodes in this community are weakly interconnected._