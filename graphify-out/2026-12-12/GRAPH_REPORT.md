# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 790 files · ~376,362 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4445 nodes · 14239 edges · 186 communities (164 shown, 22 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ae0d98e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- next-intl
- sidebar.tsx
- custom-form-action-draft.ts
- cn
- ChatWidget.tsx
- vapi-sip.ts
- phone-connection.ts
- AgentDetailSecurityTab.tsx
- AgentDetailKnowledgeTab
- Button
- gmail/oauth.ts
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
- DeployChatWidgetManage.tsx
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- repull/client.ts
- DeployInstagramManage.tsx
- repull/connect.ts
- DotMatrixHands
- shopify/tools.ts
- [[...sign-in]]/page.tsx
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- ActionCatalogIcon.tsx
- shopify.ts
- process-message.ts
- dependencies
- prisma.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- AgentVariablesSheet.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- useChat.ts
- loadDeployAgent
- actions/knowledge.ts
- AppIcon
- next
- inbound/route.ts
- hostaway/client.ts
- billing/page.tsx
- BookAppointmentActionSheet.tsx
- zernio.ts
- ChatFloating.tsx
- SkeletonBlock
- list-org-leads.ts
- getOrgPrismaId
- AgentDetailAgentTab.tsx
- repull.ts
- useRouter
- [locale]/page.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- session-handler.ts
- web-chat-config.ts
- book-appointment-action.ts
- AnselioLogo
- MockCard
- ConversationDetailSheet.tsx
- language-router.ts
- app-url.ts
- migrate-suggested-messages.ts
- vector-store.ts
- RefundsClient.tsx
- vitest
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- chat/transcribe/route.ts
- InboxClient
- app/layout.tsx
- wizard-types.ts
- zernio/client.ts
- run-question.ts
- sync-agent.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- chat-bot-v1.ts
- server/index.ts
- with
- whatsapp/service.ts
- repull/context.ts
- DashboardClient.tsx
- logServerError
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- web-chat-config.ts
- zernio/inbound.ts
- whatsapp-settings.ts
- AgentDetailKnowledgeTab
- AgentDetailSecurityTab
- llm.ts
- agent-detail-types.ts
- sessions.ts
- AgentDetailTabs.tsx
- signature.ts
- calendly/client.ts
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- AgentLifecycle.tsx
- NewAgentWizard.tsx
- PhoneNumbersTab.tsx
- mcp.json
- zernio/inbound.ts
- ToneStep.tsx
- VoiceVisual.tsx
- extract-text.ts
- framer-motion
- custom-form-action.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- package.json
- AgentDetailAnalyticsTab.tsx
- DocActionsSelect
- summarize-session.ts
- DeployWordPressManage.tsx
- stats-bold.tsx
- checkout/route.ts
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- AgentDetailAdvancedTab
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- webhook-payload.ts
- stt.ts
- CustomButtonActionSheet.tsx
- AgentTestsPanel.tsx
- oauth-state.ts
- SuccessRateChart.tsx
- VoiceCallView.tsx
- sendEmail
- assemblyai/tools.ts
- fetch-url.ts
- webhook-config.ts
- SuggestedMessagesActionSheet.tsx
- crawl-website.ts
- cmdk
- sonner
- geist
- @radix-ui/react-avatar
- @radix-ui/react-checkbox
- @radix-ui/react-separator
- react-markdown
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 344 edges
2. `AppIcon()` - 220 edges
3. `next-intl` - 178 edges
4. `react` - 162 edges
5. `getOrgPrismaId()` - 144 edges
6. `Button` - 133 edges
7. `next` - 114 edges
8. `Link` - 109 edges
9. `logServerWarning()` - 105 edges
10. `prisma` - 97 edges

## Surprising Connections (you probably didn't know these)
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts
- `handleInstagramToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployInstagramManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`

## Communities (186 total, 22 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.09
Nodes (30): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+22 more)

### Community 1 - "next-intl"
Cohesion: 0.06
Nodes (52): AgentDetailError(), AgentNotFound(), StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage(), templateHref(), TemplatesClient() (+44 more)

### Community 2 - "sidebar.tsx"
Cohesion: 0.05
Nodes (70): DocRowActions(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentPublishButton() (+62 more)

### Community 3 - "custom-form-action-draft.ts"
Cohesion: 0.22
Nodes (10): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), DEFAULT_FORM_TITLE (+2 more)

### Community 4 - "cn"
Cohesion: 0.05
Nodes (48): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar(), ChecklistItem(), WhatsAppTestTabProps, AVATAR_PALETTE (+40 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.03
Nodes (87): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant() (+79 more)

### Community 6 - "vapi-sip.ts"
Cohesion: 0.20
Nodes (15): ensureVapiNativeSipNumber(), createNativeSipPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), parseVapiNativeSipAgentId(), sipGatewayHost(), VAPI_SIP_HOST (+7 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.10
Nodes (40): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs(), PhoneConfigTabsProps (+32 more)

### Community 8 - "AgentDetailSecurityTab.tsx"
Cohesion: 0.06
Nodes (43): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save(), AgentDetailSecurityTabProps (+35 more)

### Community 9 - "AgentDetailKnowledgeTab"
Cohesion: 0.22
Nodes (13): LiveMonitorPage(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime(), LiveMonitorClient(), scheduleRefetch(), RadioIcon() (+5 more)

### Community 10 - "Button"
Cohesion: 0.04
Nodes (79): CompleteStep(), CompleteStepProps, KnowledgeDocRow, KnowledgeStepProps, KnowledgePage(), ChatInlineForm(), handleSubmit(), validate() (+71 more)

### Community 11 - "gmail/oauth.ts"
Cohesion: 0.15
Nodes (26): GET(), GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent() (+18 more)

### Community 12 - "web-chat-config.ts"
Cohesion: 0.24
Nodes (14): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, loadPublicWidgetPageData(), PublicWidgetPageData (+6 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.16
Nodes (19): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+11 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.16
Nodes (22): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), bindPhoneNumberAgent(), createAgent() (+14 more)

### Community 16 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (18): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+10 more)

### Community 17 - "brand.ts"
Cohesion: 0.06
Nodes (43): GET(), agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema, customButtonItemSchema, customFormFieldSchema (+35 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (50): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingView() (+42 more)

### Community 19 - "registry.ts"
Cohesion: 0.07
Nodes (43): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+35 more)

### Community 20 - "refunds/service.ts"
Cohesion: 0.13
Nodes (22): handleRequestRefund(), ResolvedRefundAction, evaluateRefund(), RefundDecision, RefundOrderSnapshot, toCents(), executeRefundRequest(), fail() (+14 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (31): AgentCalendarConnectionView, connectCalcomSchema, getAgentCalendarConnection(), listConnectedCalcomEventTypes(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), updateCalendarIdSchema, encryptCalcomApiKey() (+23 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.12
Nodes (26): calcomApiBase(), CalcomEnvelope, CalcomEventType, calcomFetch(), CalcomRawEventType, CalcomRequestInit, createCalcomClient(), errorMessage() (+18 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "prisma.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.22
Nodes (14): DeployChatWidgetPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+6 more)

### Community 26 - "brand.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), revalidate, LocaleLayout(), defaultLocale, Locale, locales (+29 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (28): canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken(), requireCredentials() (+20 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.13
Nodes (20): DeployMessengerPage(), DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs() (+12 more)

### Community 30 - "repull/client.ts"
Cohesion: 0.10
Nodes (24): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+16 more)

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.17
Nodes (14): DeployInstagramPage(), DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps (+6 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (28): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+20 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.12
Nodes (27): fetchProductByHandle(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, toShopifyCustomerGid(), store, formatOrder() (+19 more)

### Community 35 - "[[...sign-in]]/page.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 36 - "compare/page.tsx"
Cohesion: 0.09
Nodes (42): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+34 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.11
Nodes (26): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+18 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.10
Nodes (37): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+29 more)

### Community 39 - "ActionCatalogIcon.tsx"
Cohesion: 0.12
Nodes (22): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+14 more)

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (29): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+21 more)

### Community 41 - "process-message.ts"
Cohesion: 0.19
Nodes (23): applyEscalation(), createEscalationTicket(), EscalationDecision, extractEmailFromText(), executeOneTool(), executeToolCalls(), invokeLlm(), processMessage() (+15 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, class-variance-authority@^0.7.1, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, clsx@^2.1.1, googleapis@^172.0.0, hazeglow@^0.6.1, @hugeicons/core-free-icons@^4.1.2 (+30 more)

### Community 43 - "prisma.ts"
Cohesion: 0.13
Nodes (25): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), absoluteUrl() (+17 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.12
Nodes (39): handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals() (+31 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.15
Nodes (13): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), BASE_SPHERES, HeroVoiceSpheres() (+5 more)

### Community 46 - "AgentVariablesSheet.tsx"
Cohesion: 0.11
Nodes (28): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+20 more)

### Community 47 - "useChat.ts"
Cohesion: 0.17
Nodes (18): POST(), requestSchema, POST(), requestSchema, getApiKey(), resolveAgentVoice(), splitText(), synthesizeSpeech() (+10 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (24): getApiKey(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage(), handleRepullInbound() (+16 more)

### Community 49 - "llm.ts"
Cohesion: 0.12
Nodes (23): judgeAgentTestReply(), JudgeResult, parseJudgeJson(), buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent() (+15 more)

### Community 50 - "useChat.ts"
Cohesion: 0.11
Nodes (20): blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, UseChatOptions (+12 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.19
Nodes (11): DeployHelpPagePage(), AgentDetailPage(), DashboardPage(), redirect, getAIAgentById(), getViewerPlan(), loadDeployAgent(), mockGetAIAgentById (+3 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (35): FilesDialog(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit() (+27 more)

### Community 53 - "AppIcon"
Cohesion: 0.07
Nodes (30): sourceIcon(), ApiResponse, ApiTryPanel(), ApiTryPanelProps, ChatTurn, ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex() (+22 more)

### Community 54 - "next"
Cohesion: 0.24
Nodes (9): formSubmitSchema, POST(), POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess (+1 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.20
Nodes (13): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), BillingPage() (+5 more)

### Community 58 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.16
Nodes (21): buildBookAppointmentActionDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleConnectCalcom(), handleDisconnect(), handleSave(), BookAppointmentActionSheetProps, formatAppointmentLabel() (+13 more)

### Community 59 - "zernio.ts"
Cohesion: 0.14
Nodes (25): InstagramSetupTab(), InstagramSetupTabProps, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props (+17 more)

### Community 60 - "ChatFloating.tsx"
Cohesion: 0.09
Nodes (27): ChatFloating(), ChatFloatingProps, formatDuration(), CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize (+19 more)

### Community 61 - "SkeletonBlock"
Cohesion: 0.15
Nodes (19): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+11 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.13
Nodes (19): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, AgentFormConfig, buildAgentFormConfigMap(), extractFormContact() (+11 more)

### Community 63 - "getOrgPrismaId"
Cohesion: 0.14
Nodes (20): handleDetach(), load(), detachKnowledgeDocFromAgent(), assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption (+12 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.17
Nodes (22): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+14 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (30): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+22 more)

### Community 66 - "useRouter"
Cohesion: 0.11
Nodes (46): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, actionSheetInputClass, ActionSheetList(), ActionSheetListItem() (+38 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (37): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+29 more)

### Community 68 - "provision.ts"
Cohesion: 0.12
Nodes (33): register(), importByocNumberToVapi(), removeByocNumberFromVapi(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl() (+25 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata(), generateMetadata() (+10 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.21
Nodes (15): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+7 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.14
Nodes (18): parseCollectLeadsActionConfig(), parseFieldRequirement(), CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE (+10 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.16
Nodes (17): BookAppointmentActionDraft, draftsEqual(), validateBookAppointmentDraft(), buildDateTimeContextSection(), resolvePromptTimeZone(), BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE (+9 more)

### Community 75 - "AnselioLogo"
Cohesion: 0.16
Nodes (13): metadata, OnboardingPage(), AnselioLogo(), AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES, SIZE_CLASS (+5 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 78 - "language-router.ts"
Cohesion: 0.16
Nodes (20): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), getToolDefinitionsForAgent(), MAX_CALL_MINUTES, buildMinutesExhaustedMessage(), buildMinutesNudge() (+12 more)

### Community 79 - "app-url.ts"
Cohesion: 0.22
Nodes (14): POST(), PubSubEnvelope, getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri() (+6 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "vector-store.ts"
Cohesion: 0.18
Nodes (18): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), loadKnowledgeContext(), runAgentTestQuestion(), RunAgentTestQuestionResult, embed(), generateEmbedding() (+10 more)

### Community 82 - "RefundsClient.tsx"
Cohesion: 0.27
Nodes (12): RefundsPage(), formatDate(), RefundsClient(), STATUS_ORDER, STATUS_PILLS, approveRefundRequest(), listRefundRequests(), listSchema (+4 more)

### Community 83 - "vitest"
Cohesion: 0.11
Nodes (27): CollectLeadsActionDraft, computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema (+19 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.09
Nodes (34): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle() (+26 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.09
Nodes (35): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, POST() (+27 more)

### Community 88 - "InboxClient"
Cohesion: 0.12
Nodes (25): ReservationsPage(), formatDurationDisplay(), formatSessionDate(), InboxClient(), parseLocalYMD(), uniqSorted(), LeadsClient(), formatDate() (+17 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.05
Nodes (43): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, DashboardLayout() (+35 more)

### Community 90 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (17): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+9 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "sync-agent.ts"
Cohesion: 0.13
Nodes (23): listWebhookSubscriptions(), getAssemblyAiToolSecret(), getAssemblyAiWebhookSecret(), isAssemblyAiConfigured(), listKnowledgeKeyterms(), hasArabic(), normalizePhoneLanguage(), PipelineInput (+15 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "chat-bot-v1.ts"
Cohesion: 0.19
Nodes (16): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+8 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "repull/context.ts"
Cohesion: 0.20
Nodes (16): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+8 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.12
Nodes (23): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+15 more)

### Community 102 - "logServerError"
Cohesion: 0.08
Nodes (40): GET(), GET(), extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), maskKeypadEntries() (+32 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.07
Nodes (33): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), BlogCard, BlogLayout(), BlogShare(), BlogTableOfContents() (+25 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (29): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+21 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "web-chat-config.ts"
Cohesion: 0.12
Nodes (26): DeployHelpPageManage(), handleHelpPageToggle(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft, HelpPageConfigTabId (+18 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.21
Nodes (15): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation(), handleFlowSubmission() (+7 more)

### Community 108 - "whatsapp-settings.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 109 - "AgentDetailKnowledgeTab"
Cohesion: 0.60
Nodes (5): AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), formatRowDate(), attachKnowledgeDocToAgent()

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "agent-detail-types.ts"
Cohesion: 0.15
Nodes (19): buildRefundActionDraft(), RefundActionDraft, refundDraftsEqual(), MODES, RefundActionSheet(), handleSave(), RefundActionSheetProps, agentDetailInclude (+11 more)

### Community 113 - "sessions.ts"
Cohesion: 0.15
Nodes (14): AnalyticsPage(), InboxPage(), scheduleRefetch(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, DashboardStats, getDashboardStats() (+6 more)

### Community 114 - "AgentDetailTabs.tsx"
Cohesion: 0.21
Nodes (14): AgentDetailTabId, AgentDetailPreviewTab(), Props, AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl(), tabFromSearch() (+6 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "calendly/client.ts"
Cohesion: 0.16
Nodes (14): CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse, calendlyFetch(), CalendlyInviteeResponse, CalendlyUserMe, getCalendlyUserMe() (+6 more)

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.14
Nodes (21): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+13 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.11
Nodes (27): EscalationsActionDraft, TRIGGER_FIELD_MAP, buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), EscalationTrigger (+19 more)

### Community 121 - "AgentLifecycle.tsx"
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.13
Nodes (19): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+11 more)

### Community 123 - "PhoneNumbersTab.tsx"
Cohesion: 0.18
Nodes (8): PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, CARRIER_USSD, LastMode, PhoneNumbersTabProps, PhoneDeployDiagnostics, PhoneDiagnosticStatus

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 127 - "VoiceVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 128 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

### Community 129 - "framer-motion"
Cohesion: 0.16
Nodes (14): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+6 more)

### Community 130 - "custom-form-action.ts"
Cohesion: 0.07
Nodes (37): resolveFormUi(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput, HandleFormSubmitResult, HandleFormSubmitSuccess, mockAgentFindFirst (+29 more)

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
Cohesion: 0.15
Nodes (19): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+11 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "package.json"
Cohesion: 0.06
Nodes (30): date-fns@^4.1.0, @deepgram/sdk@^5.2.0, @radix-ui/react-label@^2.1.8, @radix-ui/react-popover@^1.1.15, @radix-ui/react-radio-group@^1.4.1, @radix-ui/react-tooltip@^1.2.8, react-day-picker@^10.0.0, react-dom@^18.3.1 (+22 more)

### Community 140 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.23
Nodes (12): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, StatCard(), Card, CardContent, CardDescription (+4 more)

### Community 141 - "DocActionsSelect"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 142 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 143 - "DeployWordPressManage.tsx"
Cohesion: 0.14
Nodes (20): DeployWordPressPage(), DeployWordPressManage(), handleWordPressToggle(), Props, WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab() (+12 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "checkout/route.ts"
Cohesion: 0.21
Nodes (10): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+2 more)

### Community 146 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 147 - "oauth-state.ts"
Cohesion: 0.23
Nodes (14): sendZernioWhatsAppFlowMessage(), ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString() (+6 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "AgentDetailAdvancedTab"
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 160 - "stt.ts"
Cohesion: 0.31
Nodes (8): POST(), requestSchema, getApiKey(), normalizeFormat(), parseSttFailure(), SttError, transcribeAudio(), TranscriptionResult

### Community 161 - "CustomButtonActionSheet.tsx"
Cohesion: 0.40
Nodes (9): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+1 more)

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 164 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 165 - "VoiceCallView.tsx"
Cohesion: 0.29
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 166 - "sendEmail"
Cohesion: 0.29
Nodes (5): companySizeSchema, POST(), salesContactSchema, getResendClient(), sendEmail()

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "fetch-url.ts"
Cohesion: 0.27
Nodes (8): fetchAndExtractText(), FetchedPage, fetchWithTimeout(), fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

### Community 175 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 176 - "SuggestedMessagesActionSheet.tsx"
Cohesion: 0.44
Nodes (7): buildSuggestedMessagesActionDraft(), draftsEqual(), SuggestedMessagesActionDraft, SuggestedMessagesActionSheet(), handleSave(), SuggestedMessagesActionSheetProps, updateSuggestedMessagesActionSettings()

### Community 177 - "crawl-website.ts"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 179 - "sonner"
Cohesion: 0.15
Nodes (18): DeployApiPage(), ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props (+10 more)

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1188 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `app/layout.tsx` to `shopify/callback/route.ts`, `next-intl`, `framer-motion`, `cn`, `ChatWidget.tsx`, `@prisma/client`, `AgentDetailKnowledgeTab`, `gmail/oauth.ts`, `web-chat-config.ts`, `package.json`, `brand.ts`, `calendar/connect.ts`, `brand.ts`, `DeployMessengerManage.tsx`, `repull/connect.ts`, `stt.ts`, `compare/page.tsx`, `sendEmail`, `ActionCatalogIcon.tsx`, `gmail-connection.ts`, `shopify.ts`, `dependencies`, `prisma.ts`, `ChatTimeSlotPicker.tsx`, `AgentVariablesSheet.tsx`, `useChat.ts`, `loadDeployAgent`, `actions/knowledge.ts`, `next`, `inbound/route.ts`, `billing/page.tsx`, `zernio.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `repull.ts`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `AnselioLogo`, `ConversationDetailSheet.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `RefundsClient.tsx`, `agent-chat-handler.ts`, `web-chat-access.ts`, `chat/transcribe/route.ts`, `InboxClient`, `server/index.ts`, `with`, `logServerError`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `sessions.ts`, `AgentDetailTabs.tsx`, `robots.ts`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `AgentLifecycle.tsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09102564102564102 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `shopify/callback/route.ts`, `next-intl`, `sidebar.tsx`, `custom-form-action.ts`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `AgentDetailSecurityTab.tsx`, `Button`, `gmail/oauth.ts`, `package.json`, `model-registry.ts`, `create-reservation-request.ts`, `DeployWordPressManage.tsx`, `brand.ts`, `pricing/page.tsx`, `registry.ts`, `refunds/service.ts`, `calendar/connect.ts`, `calendar/service.ts`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `process-message.ts`, `dependencies`, `prisma.ts`, `repull/inbound.ts`, `useChat.ts`, `sonner`, `actions/knowledge.ts`, `loadDeployAgent`, `inbound/route.ts`, `billing/page.tsx`, `list-org-leads.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `web-chat-config.ts`, `book-appointment-action.ts`, `migrate-suggested-messages.ts`, `vector-store.ts`, `vitest`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `wizard-types.ts`, `sync-agent.ts`, `chat-bot-v1.ts`, `repull/context.ts`, `logServerError`, `updateAgentDeployment`, `web-chat-config.ts`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `AgentDetailSecurityTab`, `agent-detail-types.ts`, `sessions.ts`, `AgentDetailTabs.tsx`, `DeployWhatsAppManage.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `ToneStep.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.05898989898989899 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next-intl` to `framer-motion`, `sidebar.tsx`, `cn`, `ChatWidget.tsx`, `@prisma/client`, `AgentDetailSecurityTab.tsx`, `AgentDetailKnowledgeTab`, `Button`, `phone-connection.ts`, `AgentDetailAnalyticsTab.tsx`, `next.config.mjs`, `package.json`, `DeployWordPressManage.tsx`, `stats-bold.tsx`, `pricing/page.tsx`, `DeployChatWidgetManage.tsx`, `brand.ts`, `DeployMessengerManage.tsx`, `DeployInstagramManage.tsx`, `CustomButtonActionSheet.tsx`, `AgentTestsPanel.tsx`, `[[...sign-in]]/page.tsx`, `compare/page.tsx`, `VoiceCallView.tsx`, `gmail-connection.ts`, `ActionCatalogIcon.tsx`, `shopify.ts`, `dependencies`, `ChatTimeSlotPicker.tsx`, `AgentVariablesSheet.tsx`, `SuggestedMessagesActionSheet.tsx`, `loadDeployAgent`, `sonner`, `AppIcon`, `BookAppointmentActionSheet.tsx`, `zernio.ts`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `useRouter`, `[locale]/page.tsx`, `sms-connection.ts`, `AnselioLogo`, `ConversationDetailSheet.tsx`, `RefundsClient.tsx`, `InboxClient`, `app/layout.tsx`, `with`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `web-chat-config.ts`, `agent-detail-types.ts`, `sessions.ts`, `AgentDetailTabs.tsx`, `DeployWhatsAppManage.tsx`, `AgentLifecycle.tsx`, `NewAgentWizard.tsx`, `PhoneNumbersTab.tsx`, `ToneStep.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05350877192982456 - nodes in this community are weakly interconnected._