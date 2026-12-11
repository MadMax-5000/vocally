# Graph Report - Anselio  (2026-12-11)

## Corpus Check
- 772 files · ~367,553 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4348 nodes · 13886 edges · 174 communities (156 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01eb3e23`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- AppIcon
- cn
- custom-form-action.ts
- InboxClient
- ChatWidget.tsx
- vapi-sip.ts
- getOrgPrismaId
- ApiSetupTab.tsx
- AgentDetailKnowledgeTab
- KnowledgeBaseClient.tsx
- useRouter
- ChatWidgetFloating.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- pbxme/client.ts
- brand.ts
- pricing/page.tsx
- registry.ts
- gmail/oauth.ts
- calendar/connect.ts
- calendar/service.ts
- dependencies
- prisma.ts
- updateAgentDeployment
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- package.json
- DeployInstagramManage.tsx
- repull/connect.ts
- DotMatrixHands
- shopify/tools.ts
- @clerk/nextjs
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- logServerError
- shopify.ts
- process-message.ts
- dependencies
- organization.ts
- booking-block.ts
- ChatTimeSlotPicker
- AgentVariablesSheet.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- useChat.ts
- loadDeployAgent
- actions/knowledge.ts
- PhoneNumbersTab.tsx
- language-router.ts
- inbound/route.ts
- hostaway/client.ts
- billing/page.tsx
- WhatsAppChatMock.tsx
- zernio.ts
- ChatFloating.tsx
- SkeletonBlock
- list-org-leads.ts
- webhook-payload.ts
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
- tool-dispatch.ts
- app-url.ts
- migrate-suggested-messages.ts
- vector-store.ts
- tabs.tsx
- vitest
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- chat/transcribe/route.ts
- ReservationsClient.tsx
- app/layout.tsx
- run-question.ts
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
- health-check.ts
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- list-available-slots.ts
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- date-fns
- WhatsAppFlowSheet.tsx
- loading-state.tsx
- signature.ts
- calendly/oauth.ts
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- AgentLifecycle.tsx
- NewAgentWizard.tsx
- PhoneCallPreviewPanel.tsx
- mcp.json
- zernio/inbound.ts
- generate-suggested-messages.ts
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
- MessengerConfigTabs.tsx
- DeployApiManage
- AgentDetailTabs.tsx
- summarize-session.ts
- widget-embed-snippets.ts
- stats-bold.tsx
- session-title.ts
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- resend
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- shopify/context.ts
- tailwind-merge
- AgentTestsPanel.tsx
- oauth-state.ts
- VoiceCallView.tsx
- assemblyai/tools.ts
- DeployPhoneManage.tsx
- api-config.ts
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 340 edges
2. `AppIcon()` - 220 edges
3. `next-intl` - 175 edges
4. `react` - 159 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 113 edges
8. `Link` - 107 edges
9. `logServerWarning()` - 102 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts
- `refreshSettings()` --calls--> `getPhoneConnectionSettings()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/phone-connection.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardFooter` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`

## Communities (174 total, 18 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (27): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+19 more)

### Community 1 - "AppIcon"
Cohesion: 0.04
Nodes (81): AgentDetailError(), AgentNotFound(), CompleteStep(), CompleteStepProps, KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps (+73 more)

### Community 2 - "cn"
Cohesion: 0.04
Nodes (97): HelpPageFrameProps, HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry (+89 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.09
Nodes (28): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CUSTOM_FORM_FIELD_TYPES (+20 more)

### Community 4 - "InboxClient"
Cohesion: 0.21
Nodes (8): InboxPage(), formatDurationDisplay(), formatSessionDate(), InboxClient(), scheduleRefetch(), parseLocalYMD(), uniqSorted(), getInboxSessions()

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.12
Nodes (27): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+19 more)

### Community 6 - "vapi-sip.ts"
Cohesion: 0.14
Nodes (27): moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), isMoroccanE164(), normalizeE164(), normalizeMoroccanPhone(), toMoroccanUssdDestination(), ensureVapiNativeSipNumber() (+19 more)

### Community 7 - "getOrgPrismaId"
Cohesion: 0.08
Nodes (46): DeployPhonePage(), handleDetach(), PhoneNumbersTab(), load(), detachKnowledgeDocFromAgent(), assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema (+38 more)

### Community 8 - "ApiSetupTab.tsx"
Cohesion: 0.04
Nodes (68): MockSiteFrameProps, AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save() (+60 more)

### Community 9 - "AgentDetailKnowledgeTab"
Cohesion: 0.14
Nodes (26): LiveMonitorPage(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), formatRowDate(), LeadsClient(), CHANNEL_META, ChannelBadge() (+18 more)

### Community 10 - "KnowledgeBaseClient.tsx"
Cohesion: 0.06
Nodes (30): KnowledgePage(), AttachedDocRow, ModalHeader(), OrgDocRow, sourceIcon(), TextDialog(), TypeFilter, UrlDialog() (+22 more)

### Community 11 - "useRouter"
Cohesion: 0.08
Nodes (38): AddDocumentMenuContent(), DocRowActions(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps (+30 more)

### Community 12 - "ChatWidgetFloating.tsx"
Cohesion: 0.12
Nodes (22): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps (+14 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.14
Nodes (22): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+14 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.09
Nodes (30): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), deliverAlert(), recordDelivery(), buildVerticalPromptSection(), CLINIC, GENERIC (+22 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.12
Nodes (31): AgentGuardrailSettings, buildGuardrailPromptSection(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders() (+23 more)

### Community 16 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (50): GET(), handleSave(), agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow (+42 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (51): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingView() (+43 more)

### Community 19 - "registry.ts"
Cohesion: 0.09
Nodes (29): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+21 more)

### Community 20 - "gmail/oauth.ts"
Cohesion: 0.17
Nodes (23): parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+15 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.10
Nodes (36): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+28 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.11
Nodes (27): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+19 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "prisma.ts"
Cohesion: 0.09
Nodes (28): GET(), querySchema, GET(), paramsSchema, querySchema, companySizeSchema, POST(), salesContactSchema (+20 more)

### Community 25 - "updateAgentDeployment"
Cohesion: 0.12
Nodes (24): DeployWordPressPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+16 more)

### Community 26 - "brand.ts"
Cohesion: 0.09
Nodes (36): GET(), revalidate, GET(), revalidate, LocaleLayout(), formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt() (+28 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.24
Nodes (9): Props, MessengerConfigTabId, MessengerManageHeader(), Props, Bubble(), MessengerPreviewPanel(), nowTime(), Props (+1 more)

### Community 30 - "package.json"
Cohesion: 0.06
Nodes (32): @clerk/localizations@^4.12.0, clsx@^2.1.1, geist@^1.7.2, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-label@^2.1.8, @radix-ui/react-select@^2.2.6, @radix-ui/react-separator@^1.1.8 (+24 more)

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.18
Nodes (13): DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+5 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (30): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+22 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.12
Nodes (25): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct, toShopifyCustomerGid() (+17 more)

### Community 35 - "@clerk/nextjs"
Cohesion: 0.12
Nodes (18): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+10 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.12
Nodes (33): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+25 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.09
Nodes (43): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload() (+35 more)

### Community 39 - "logServerError"
Cohesion: 0.17
Nodes (17): GET(), POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken(), logServerError() (+9 more)

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (30): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+22 more)

### Community 41 - "process-message.ts"
Cohesion: 0.10
Nodes (25): ProcessMessageInput, ProcessStreamEvent, TEMPERATURE_MAP, DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus() (+17 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, @deepgram/sdk@^5.2.0, googleapis@^172.0.0, hazeglow@^0.6.1, @hugeicons/core-free-icons@^4.1.2, mammoth@^1.12.0 (+33 more)

### Community 43 - "organization.ts"
Cohesion: 0.18
Nodes (17): GET(), actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET() (+9 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.15
Nodes (33): handleBookAppointment(), handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), connectionMatchesAction(), isExternalCalendarActive() (+25 more)

### Community 45 - "ChatTimeSlotPicker"
Cohesion: 0.33
Nodes (5): ChatTimeSlotPicker(), formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "AgentVariablesSheet.tsx"
Cohesion: 0.14
Nodes (22): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+14 more)

### Community 47 - "useChat.ts"
Cohesion: 0.06
Nodes (41): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, load(), getWhatsappSettings() (+33 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.06
Nodes (60): repullChannelLabel(), getApiKey(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), RepullRequestInit (+52 more)

### Community 49 - "llm.ts"
Cohesion: 0.22
Nodes (13): buildChatBody(), callLLM(), CallLLMOptions, CallLLMResult, consumeOpenRouterSseBuffer(), getApiKey(), LLMMessage, OpenRouterStreamAssembler (+5 more)

### Community 50 - "useChat.ts"
Cohesion: 0.13
Nodes (21): blobToBase64(), ChatDeployment, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat(), UseChatOptions (+13 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.12
Nodes (19): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), AgentDetailPage(), DeployMessengerManage(), handleSave() (+11 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (35): FilesDialog(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit() (+27 more)

### Community 53 - "PhoneNumbersTab.tsx"
Cohesion: 0.07
Nodes (22): ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), ChatWidgetSettingRow(), AppearanceSegment(), ChatWidgetStyleTab(), ChatWidgetStyleTabProps, UploadStubField() (+14 more)

### Community 54 - "language-router.ts"
Cohesion: 0.15
Nodes (20): prependRecordingConsent(), recordingConsentLine(), getToolDefinitionsForAgent(), monthlyCallMinuteCap(), getHandoffPhoneNumber(), vapiDialedIdentities(), buildMinutesExhaustedMessage(), buildMinutesNudge() (+12 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.10
Nodes (23): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+15 more)

### Community 58 - "WhatsAppChatMock.tsx"
Cohesion: 0.11
Nodes (17): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), renderTranscript(), Bubble() (+9 more)

### Community 59 - "zernio.ts"
Cohesion: 0.14
Nodes (26): InstagramSetupTab(), InstagramSetupTabProps, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props (+18 more)

### Community 60 - "ChatFloating.tsx"
Cohesion: 0.16
Nodes (17): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+9 more)

### Community 61 - "SkeletonBlock"
Cohesion: 0.16
Nodes (18): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+10 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.13
Nodes (19): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, AgentFormConfig, buildAgentFormConfigMap(), extractFormContact() (+11 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.18
Nodes (22): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+14 more)

### Community 65 - "repull.ts"
Cohesion: 0.10
Nodes (34): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+26 more)

### Community 66 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.05
Nodes (105): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+97 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (25): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+17 more)

### Community 68 - "provision.ts"
Cohesion: 0.12
Nodes (32): register(), bindPhoneNumberAgent(), importPhoneNumber(), ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy, getAssemblyAiSipStrategy() (+24 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.14
Nodes (19): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+11 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.20
Nodes (17): POST(), getSession(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn (+9 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.10
Nodes (41): buildCustomFormActionDraft(), handleSave(), updateCustomFormActionSettings(), resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL (+33 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.17
Nodes (18): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE (+10 more)

### Community 75 - "ThreeWaysSection.tsx"
Cohesion: 0.20
Nodes (17): AgentLifecycleClient(), FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar() (+9 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.09
Nodes (33): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+25 more)

### Community 78 - "tool-dispatch.ts"
Cohesion: 0.19
Nodes (17): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), executeOneTool(), executeToolCalls(), getToolHandler() (+9 more)

### Community 79 - "app-url.ts"
Cohesion: 0.47
Nodes (8): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "vector-store.ts"
Cohesion: 0.28
Nodes (11): embed(), generateEmbedding(), generateEmbeddings(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge(), RetrievalResult, RetrievedChunk (+3 more)

### Community 82 - "tabs.tsx"
Cohesion: 0.22
Nodes (9): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), class-variance-authority@^0.7.1, @radix-ui/react-tabs@^1.1.13, class-variance-authority (+1 more)

### Community 83 - "vitest"
Cohesion: 0.09
Nodes (33): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField() (+25 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.13
Nodes (21): chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload(), ChatDeployment, ChatReplySideEffects (+13 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.12
Nodes (27): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+19 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.17
Nodes (21): POST(), transcribeRequestSchema, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, ORIGIN_NOT_ALLOWED_ERROR, RATE_LIMIT_EXCEEDED_ERROR (+13 more)

### Community 88 - "ReservationsClient.tsx"
Cohesion: 0.27
Nodes (11): ReservationsPage(), formatDate(), ReservationsClient(), STATUS_ORDER, STATUS_PILLS, listReservations(), listSchema, ReservationRow (+3 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.08
Nodes (26): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, CONTENT_PATHS (+18 more)

### Community 90 - "run-question.ts"
Cohesion: 0.25
Nodes (10): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion() (+2 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (17): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, sendZernioWhatsAppFlowMessage(), ZernioAccount, ZernioError, ZernioErrorDetails (+9 more)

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
Nodes (30): generateMetadata(), defaultLocale, Locale, locales, routing, COMPARISONS, COMPARE_HUB, SOLUTIONS_HUB (+22 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentDetailAdvancedTab"
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.07
Nodes (46): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+38 more)

### Community 102 - "health-check.ts"
Cohesion: 0.12
Nodes (24): GET(), POST(), maskKeypadEntries(), maybeRedactPii(), redactPii(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey (+16 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), generateMetadata(), BlogCard, BlogLayout(), BlogShare() (+16 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.13
Nodes (25): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployComingSoonPanel(), DeployComingSoonPanelProps (+17 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.16
Nodes (19): HelpPagePreviewFrame(), DeployHelpPageManage(), handleHelpPageToggle(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft (+11 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.22
Nodes (14): POST(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation(), handleFlowSubmission(), handleZernioInbound() (+6 more)

### Community 108 - "list-available-slots.ts"
Cohesion: 0.31
Nodes (9): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots() (+1 more)

### Community 109 - "storage.ts"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 113 - "WhatsAppFlowSheet.tsx"
Cohesion: 0.24
Nodes (6): formatTimeLabel(), formatWeekday(), SheetShell(), utcDate(), WhatsAppFormSheet(), WhatsAppTimeSheet()

### Community 114 - "loading-state.tsx"
Cohesion: 0.17
Nodes (11): CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant, orbit (+3 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "calendly/oauth.ts"
Cohesion: 0.33
Nodes (11): getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), exchangeCalendlyCode(), getCalendlyOAuthRedirectUri(), getClientId(), getClientSecret() (+3 more)

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.20
Nodes (17): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+9 more)

### Community 119 - "api-config.ts"
Cohesion: 0.25
Nodes (10): BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props, StepVisual() (+2 more)

### Community 120 - "prisma.ts"
Cohesion: 0.08
Nodes (46): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), updateEscalationActionSettings(), applyEscalation(), buildTriggerLabels(), checkAiFailure() (+38 more)

### Community 121 - "AgentLifecycle.tsx"
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (34): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+26 more)

### Community 123 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.22
Nodes (4): AudioWaveform(), CallTimer(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "generate-suggested-messages.ts"
Cohesion: 0.39
Nodes (6): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema

### Community 127 - "crawl-website.ts"
Cohesion: 0.16
Nodes (15): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchAndExtractText() (+7 more)

### Community 128 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, unpdf@^1.6.2, unpdf

### Community 129 - "framer-motion"
Cohesion: 0.13
Nodes (19): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+11 more)

### Community 130 - "form-submit-handler.ts"
Cohesion: 0.08
Nodes (30): formSubmitSchema, POST(), POST(), uiBlockSchema, ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+22 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.20
Nodes (10): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+2 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.25
Nodes (8): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES, WIDGET_CONFIG

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.15
Nodes (18): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+10 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "MessengerConfigTabs.tsx"
Cohesion: 0.38
Nodes (5): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab(), Props

### Community 140 - "DeployApiManage"
Cohesion: 0.50
Nodes (5): DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), isApiDeploymentEnabled()

### Community 141 - "AgentDetailTabs.tsx"
Cohesion: 0.22
Nodes (13): AgentDetailPreviewTab(), Props, AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl(), tabFromSearch(), AGENT_DETAIL_TAB_IDS (+5 more)

### Community 142 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 143 - "widget-embed-snippets.ts"
Cohesion: 0.60
Nodes (4): buildWidgetEmbedSnippet(), buildWidgetFloatingSnippet(), buildWidgetIframeSnippet(), WidgetEmbedSnippetKind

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

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "shopify/context.ts"
Cohesion: 0.29
Nodes (8): chatRequestSchema, POST(), createAgentChatSseStream(), ShopifyChatBinding, buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 165 - "VoiceCallView.tsx"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "DeployPhoneManage.tsx"
Cohesion: 0.26
Nodes (10): DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneCallPreviewPanel(), PhoneConfigTabId, PhoneConfigTabs() (+2 more)

### Community 179 - "api-config.ts"
Cohesion: 0.50
Nodes (6): buildAgentChatApiUrl(), ApiSampleLanguage, buildApiCurlSample(), buildApiFetchSample(), buildApiPythonSample(), buildApiSample()

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1160 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `prisma.ts` to `shopify/callback/route.ts`, `form-submit-handler.ts`, `custom-form-action.ts`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `ApiSetupTab.tsx`, `getOrgPrismaId`, `KnowledgeBaseClient.tsx`, `useRouter`, `AgentDetailTabs.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `brand.ts`, `pricing/page.tsx`, `registry.ts`, `gmail/oauth.ts`, `calendar/connect.ts`, `calendar/service.ts`, `prisma.ts`, `updateAgentDeployment`, `shopify/context.ts`, `package.json`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `process-message.ts`, `dependencies`, `useChat.ts`, `repull/inbound.ts`, `useChat.ts`, `loadDeployAgent`, `actions/knowledge.ts`, `api-config.ts`, `inbound/route.ts`, `billing/page.tsx`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `BookAppointmentActionSheet.tsx`, `inbound/route.ts`, `web-chat-config.ts`, `book-appointment-action.ts`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `vector-store.ts`, `vitest`, `agent-chat-handler.ts`, `web-chat-access.ts`, `pipeline.ts`, `health-check.ts`, `updateAgentDeployment`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `DeployWhatsAppManage.tsx`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1021021021021021 - nodes in this community are weakly interconnected._
- **Why does `next` connect `app/layout.tsx` to `shopify/callback/route.ts`, `AppIcon`, `form-submit-handler.ts`, `cn`, `framer-motion`, `ChatWidget.tsx`, `@prisma/client`, `ApiSetupTab.tsx`, `AgentDetailKnowledgeTab`, `getOrgPrismaId`, `useRouter`, `ChatWidgetFloating.tsx`, `AgentDetailTabs.tsx`, `brand.ts`, `calendar/connect.ts`, `prisma.ts`, `brand.ts`, `shopify/context.ts`, `DeployMessengerManage.tsx`, `package.json`, `repull/connect.ts`, `@clerk/nextjs`, `compare/page.tsx`, `gmail-connection.ts`, `logServerError`, `shopify.ts`, `dependencies`, `organization.ts`, `useChat.ts`, `loadDeployAgent`, `actions/knowledge.ts`, `inbound/route.ts`, `billing/page.tsx`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `BookAppointmentActionSheet.tsx`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ThreeWaysSection.tsx`, `ConversationDetailSheet.tsx`, `tool-dispatch.ts`, `migrate-suggested-messages.ts`, `agent-chat-handler.ts`, `web-chat-access.ts`, `chat/transcribe/route.ts`, `ReservationsClient.tsx`, `i18n/config.ts`, `server/index.ts`, `with`, `health-check.ts`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `robots.ts`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `AgentLifecycle.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.04215502807052103 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `AppIcon` to `framer-motion`, `cn`, `InboxClient`, `@prisma/client`, `ApiSetupTab.tsx`, `AgentDetailKnowledgeTab`, `KnowledgeBaseClient.tsx`, `useRouter`, `ChatWidgetFloating.tsx`, `AgentDetailTabs.tsx`, `next.config.mjs`, `stats-bold.tsx`, `pricing/page.tsx`, `updateAgentDeployment`, `brand.ts`, `DeployMessengerManage.tsx`, `package.json`, `DeployInstagramManage.tsx`, `AgentTestsPanel.tsx`, `@clerk/nextjs`, `compare/page.tsx`, `VoiceCallView.tsx`, `gmail-connection.ts`, `DeployPhoneManage.tsx`, `dependencies`, `AgentVariablesSheet.tsx`, `loadDeployAgent`, `PhoneNumbersTab.tsx`, `WhatsAppChatMock.tsx`, `zernio.ts`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `BookAppointmentActionSheet.tsx`, `[locale]/page.tsx`, `sms-connection.ts`, `ThreeWaysSection.tsx`, `ConversationDetailSheet.tsx`, `ReservationsClient.tsx`, `app/layout.tsx`, `i18n/config.ts`, `with`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `WhatsAppFlowSheet.tsx`, `DeployWhatsAppManage.tsx`, `AgentLifecycle.tsx`, `NewAgentWizard.tsx`, `PhoneCallPreviewPanel.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.03501533904580557 - nodes in this community are weakly interconnected._