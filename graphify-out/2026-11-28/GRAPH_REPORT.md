# Graph Report - Vocally  (2026-11-28)

## Corpus Check
- 747 files · ~334,983 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4246 nodes · 13462 edges · 174 communities (154 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc1d4f77`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- logServerWarning
- next-intl
- cn
- getOrgPrismaId
- Button
- ChatWidget.tsx
- phone-connection.ts
- ChatWidgetSettingRow
- DeployChatWidgetManage.tsx
- AgentDetailAgentTab.tsx
- email-inbound-addresses.ts
- vitest
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- AgentDetailAgentTab.tsx
- brand.ts
- getOrgPrismaId
- server/index.ts
- sync-agent.ts
- calendar/connect.ts
- agents.ts
- dependencies
- DeployHelpPageManage.tsx
- web-chat-config.ts
- clsx
- collect-leads-action.ts
- actions/knowledge.ts
- ai-facts.ts
- agent-detail-types.ts
- CollectLeadsActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- ChatWidget
- shopify/tools.ts
- KnowledgeBaseClient.tsx
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- inbound.test.ts
- package.json
- run-question.ts
- process-message.ts
- tts.ts
- calendar/service.ts
- useChat.ts
- useRouter
- AgentDetailTabs.tsx
- updateAgentDeployment
- loadDeployAgent
- chat/transcribe/route.ts
- collect-leads-action.ts
- DeployChatWidgetManage.tsx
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
- AppIcon
- ThreeWaysSection.tsx
- vapi-sip.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- parseWebChatConfig
- assemblyai/tools.ts
- NewAgentWizard.tsx
- MockCard
- repull/inbound.ts
- list-org-leads.ts
- logServerError
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- retention.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- wizard-types.ts
- book-appointment-action.ts
- sessions.ts
- SuccessRateChart.tsx
- save-lead.ts
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- deploy-catalog.ts
- chunkText
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- stt.ts
- processMessage
- webhook-payload.ts
- DeployWhatsAppManage.tsx
- InstagramConfigTabs.tsx
- zernio/inbound.ts
- summarize-session.ts
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- AgentDetailAnalyticsTab.tsx
- signature.ts
- useRouter
- middleware.ts
- channels.ts
- api-config.ts
- prisma.ts
- denyIfOriginNotAllowed
- ChatTimeSlotPicker.tsx
- phone-connection.ts
- mcp.json
- zernio/inbound.ts
- HostawayDeployPage.tsx
- repull/client.ts
- agent-tests.ts
- ChatVisual.tsx
- HelpPageShell.tsx
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- DeployEmailManage.tsx
- zod
- InstagramConfigTabs.tsx
- AgentLifecycle.tsx
- DocActionsSelect
- stats-bold.tsx
- @radix-ui/react-dialog
- pipeline.ts
- oauth-state.ts
- stats-bold.tsx
- @radix-ui/react-popover
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- remark-gfm
- @hugeicons/react
- cmdk
- geist
- DeployApiManage
- pipeline.ts
- remark-gfm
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
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardFooter` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardTitle` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`

## Communities (174 total, 20 thin omitted)

### Community 0 - "logServerWarning"
Cohesion: 0.12
Nodes (33): register(), importByocNumberToVapi(), removeByocNumberFromVapi(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl() (+25 more)

### Community 1 - "next-intl"
Cohesion: 0.06
Nodes (57): AgentDetailError(), AgentNotFound(), AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility() (+49 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (65): Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+57 more)

### Community 3 - "getOrgPrismaId"
Cohesion: 0.12
Nodes (30): buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleDisconnect(), handleSave(), BookAppointmentActionSheetProps (+22 more)

### Community 4 - "Button"
Cohesion: 0.04
Nodes (82): CompleteStep(), KnowledgePage(), ReservationsPage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow (+74 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (40): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+32 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.10
Nodes (37): PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, CARRIER_USSD, LastMode, PhoneNumbersTab(), PhoneNumbersTabProps, connectCarrierByoc() (+29 more)

### Community 7 - "ChatWidgetSettingRow"
Cohesion: 0.07
Nodes (53): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), PAID_PLANS (+45 more)

### Community 8 - "DeployChatWidgetManage.tsx"
Cohesion: 0.13
Nodes (21): DeployChatWidgetPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+13 more)

### Community 9 - "AgentDetailAgentTab.tsx"
Cohesion: 0.07
Nodes (27): ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiSetupTab(), ApiSetupTabProps, StatusPill() (+19 more)

### Community 10 - "email-inbound-addresses.ts"
Cohesion: 0.22
Nodes (10): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+2 more)

### Community 11 - "vitest"
Cohesion: 0.07
Nodes (48): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+40 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (20): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+12 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.14
Nodes (28): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), bindPhoneNumberAgent(), createAgent() (+20 more)

### Community 16 - "AgentDetailAgentTab.tsx"
Cohesion: 0.07
Nodes (49): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, generateMetadata(), STEP_ITEMS, ComparePage(), CRITERIA (+41 more)

### Community 17 - "brand.ts"
Cohesion: 0.06
Nodes (40): NewAgentPage(), ensureOrgDocsLoaded(), agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, CreateAgentFromOnboardingInput, createAgentFromOnboardingSchema (+32 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.18
Nodes (17): actionsRedirect(), GET(), actionsRedirect(), GET(), GET(), GET(), GET(), absoluteUrl() (+9 more)

### Community 19 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 20 - "sync-agent.ts"
Cohesion: 0.11
Nodes (29): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), buildDateTimeContextSection(), resolvePromptTimeZone(), getToolDefinitionsForAgent(), listKnowledgeKeyterms() (+21 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (34): GET(), calendlyFetch(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken() (+26 more)

### Community 22 - "agents.ts"
Cohesion: 0.10
Nodes (26): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+18 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (28): DeployHelpPagePage(), HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage() (+20 more)

### Community 25 - "web-chat-config.ts"
Cohesion: 0.17
Nodes (21): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, loadPublicWidgetPageData(), PublicWidgetPageData, getWebChatWidgetConfig() (+13 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "ai-facts.ts"
Cohesion: 0.08
Nodes (38): GET(), revalidate, GET(), revalidate, defaultLocale, Locale, locales, routing (+30 more)

### Community 30 - "agent-detail-types.ts"
Cohesion: 0.14
Nodes (22): ActionSheetEmpty(), ActionSheetShell(), buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet() (+14 more)

### Community 31 - "CollectLeadsActionSheet.tsx"
Cohesion: 0.11
Nodes (36): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, buildEscalationsActionDraft(), draftsEqual(), EscalationsActionDraft, TRIGGER_FIELD_MAP (+28 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.14
Nodes (22): dynamic, POST(), runtime, listRepullConnections(), normalizeRepullProvider(), AccountInput, completeRepullConnectSession(), handleRepullAccountDisconnectedEvent() (+14 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidget"
Cohesion: 0.17
Nodes (14): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+6 more)

### Community 35 - "shopify/tools.ts"
Cohesion: 0.11
Nodes (28): fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct (+20 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (25): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+17 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.16
Nodes (25): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+17 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (30): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+22 more)

### Community 41 - "inbound.test.ts"
Cohesion: 0.15
Nodes (12): companySizeSchema, POST(), salesContactSchema, getResendClient(), sendEmail(), resetRepullSendRateLimitForTests(), sendsByAccount, tryConsumeRepullSendSlot() (+4 more)

### Community 42 - "package.json"
Cohesion: 0.04
Nodes (73): dependencies, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, framer-motion@^12.38.0, geist@^1.7.2 (+65 more)

### Community 43 - "run-question.ts"
Cohesion: 0.22
Nodes (14): loadKnowledgeContext(), RunAgentTestQuestionResult, embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext() (+6 more)

### Community 44 - "process-message.ts"
Cohesion: 0.12
Nodes (25): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+17 more)

### Community 45 - "tts.ts"
Cohesion: 0.09
Nodes (31): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+23 more)

### Community 46 - "calendar/service.ts"
Cohesion: 0.07
Nodes (68): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), baseAction, mockAgentFindFirst, mockBookExternalSlot (+60 more)

### Community 47 - "useChat.ts"
Cohesion: 0.19
Nodes (15): POST(), requestSchema, getApiKey(), resolveAgentVoice(), splitText(), synthesizeSpeech(), synthesizeSpeechLong(), DEFAULT_VOICE_CONFIG (+7 more)

### Community 48 - "useRouter"
Cohesion: 0.09
Nodes (31): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+23 more)

### Community 49 - "AgentDetailTabs.tsx"
Cohesion: 0.07
Nodes (45): AgentDetailPage(), AgentDetailTabId, AgentDetailPreviewTab(), Props, AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl() (+37 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.18
Nodes (12): DeployApiPage(), DeployInstagramPage(), DeployMessengerPage(), DashboardPage(), redirect, ensureAgentApiToken(), getAIAgentById(), loadDeployAgent() (+4 more)

### Community 52 - "chat/transcribe/route.ts"
Cohesion: 0.24
Nodes (13): POST(), transcribeRequestSchema, ConversationRetentionDays, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, ORIGIN_NOT_ALLOWED_ERROR, RATE_LIMIT_EXCEEDED_ERROR, isWidgetTokenRequired() (+5 more)

### Community 53 - "collect-leads-action.ts"
Cohesion: 0.14
Nodes (23): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, draftsEqual(), CollectLeadsActionSheet(), handleSave(), CollectLeadsActionSheetProps, formatLeadLabel(), formatRelativeTime() (+15 more)

### Community 54 - "DeployChatWidgetManage.tsx"
Cohesion: 0.10
Nodes (28): DeployWordPressPage(), DeployWordPressManage(), handleWordPressToggle(), Props, HelpPageEmbedSection(), messagesByLocale, useDeploySitesMessages(), WordPressConfigTabId (+20 more)

### Community 55 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (18): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+10 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.09
Nodes (24): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+16 more)

### Community 58 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (23): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+15 more)

### Community 59 - "zernio.ts"
Cohesion: 0.12
Nodes (28): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab(), Props, Props, ZernioConnectButton(), handleDisconnect() (+20 more)

### Community 60 - "health-check.ts"
Cohesion: 0.18
Nodes (21): InboundEmailPayload, ResolvedEmailSession, emailService, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "DeployMessengerManage.tsx"
Cohesion: 0.20
Nodes (14): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerManageHeader(), Props (+6 more)

### Community 63 - "repull/client.ts"
Cohesion: 0.11
Nodes (18): REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData, RepullConnectionAction, RepullConnectionHost, RepullConnectionListResponse (+10 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.16
Nodes (25): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+17 more)

### Community 65 - "repull.ts"
Cohesion: 0.10
Nodes (33): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+25 more)

### Community 66 - "AppIcon"
Cohesion: 0.04
Nodes (62): CompleteStepProps, AgentsPage(), ApiResponse, ApiTryPanelProps, ChatTurn, ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex() (+54 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "vapi-sip.ts"
Cohesion: 0.21
Nodes (13): createNativeSipPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), isVapiNativeSipUri(), parseVapiNativeSipAgentId(), sipGatewayHost(), VAPI_SIP_HOST (+5 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.17
Nodes (16): generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata(), LegalNoticePage() (+8 more)

### Community 72 - "components.json"
Cohesion: 0.13
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+11 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.14
Nodes (23): CustomButtonActionConfig, CustomButtonItem, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem() (+15 more)

### Community 74 - "assemblyai/tools.ts"
Cohesion: 0.21
Nodes (14): BookAppointmentActionDraft, BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE, DEFAULT_DURATION_MINUTES, DEFAULT_MAX_DAYS_AHEAD, DEFAULT_SLOT_INTERVAL_MINUTES (+6 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (28): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+20 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/inbound.ts"
Cohesion: 0.16
Nodes (22): repullChannelLabel(), buildPropertyContext(), buildRepullAiContext(), buildReservationContext(), formatDate(), guestName(), line(), truncate() (+14 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.15
Nodes (17): listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig, buildAgentFormConfigMap(), extractFormContact(), formatCollectLeadLabel(), LeadCaptureType (+9 more)

### Community 79 - "logServerError"
Cohesion: 0.24
Nodes (11): GET(), deployPath(), dynamic, GET(), redirectToDeploy(), runtime, POST(), PubSubEnvelope (+3 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.20
Nodes (15): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState() (+7 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (24): POST(), extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getAssemblyAiToolSecret(), getAssemblyAiWebhookSecret() (+16 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.18
Nodes (15): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+7 more)

### Community 83 - "retention.ts"
Cohesion: 0.39
Nodes (7): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.08
Nodes (36): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle() (+28 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 87 - "book-appointment-action.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 88 - "sessions.ts"
Cohesion: 0.14
Nodes (16): InboxPage(), LiveMonitorPage(), scheduleRefetch(), scheduleRefetch(), checkAnalyticsEnabled(), ConversationDetail, ConversationTicketSummary, DashboardStats (+8 more)

### Community 89 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 90 - "save-lead.ts"
Cohesion: 0.09
Nodes (32): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+24 more)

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
Cohesion: 0.10
Nodes (32): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+24 more)

### Community 97 - "chunkText"
Cohesion: 0.60
Nodes (4): chunkText(), estimateTokens(), splitIntoParagraphs(), TextChunk

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStageClient, IndustryConversation() (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.08
Nodes (35): LeadsPage(), LeadsPageProps, AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete() (+27 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.09
Nodes (37): AnalyticsPage(), AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey (+29 more)

### Community 102 - "stt.ts"
Cohesion: 0.36
Nodes (7): POST(), requestSchema, getApiKey(), normalizeFormat(), parseSttFailure(), SttError, transcribeAudio()

### Community 103 - "processMessage"
Cohesion: 0.04
Nodes (59): formSubmitSchema, POST(), POST(), uiBlockSchema, POST(), requestSchema, processMessage(), customFormRequestStore (+51 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "InstagramConfigTabs.tsx"
Cohesion: 0.33
Nodes (6): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.18
Nodes (18): POST(), deliverAlert(), recordDelivery(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch() (+10 more)

### Community 108 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 109 - "storage.ts"
Cohesion: 0.50
Nodes (6): removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, getKnowledgeBucketName(), getSupabaseAdmin()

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
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "useRouter"
Cohesion: 0.07
Nodes (44): ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, actionSheetInputClass, ActionSheetList(), ActionSheetListItem(), ActionSheetListProps (+36 more)

### Community 117 - "middleware.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "channels.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.05
Nodes (70): GET(), maskKeypadEntries(), maybeRedactPii(), redactPii(), applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment() (+62 more)

### Community 121 - "denyIfOriginNotAllowed"
Cohesion: 0.50
Nodes (6): MAX_ALLOWED_HOSTNAMES, hostnameFromRequest(), isHostnameAllowed(), normalizeHostname(), parseHostnameList(), denyIfOriginNotAllowed()

### Community 122 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 123 - "phone-connection.ts"
Cohesion: 0.14
Nodes (23): onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings(), createFolderSchema (+15 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.30
Nodes (11): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), BRAND_URL (+3 more)

### Community 127 - "repull/client.ts"
Cohesion: 0.15
Nodes (23): createRepullConnectSession(), createRepullWebhook(), disconnectRepullAccount(), getApiKey(), getRepullConnectionStatus(), getRepullConversation(), getRepullProperty(), getRepullReservation() (+15 more)

### Community 128 - "agent-tests.ts"
Cohesion: 0.13
Nodes (17): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, AudioWaveform(), CallTimer(), PhoneCallPreviewPanel() (+9 more)

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.31
Nodes (6): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform(), framer-motion

### Community 130 - "HelpPageShell.tsx"
Cohesion: 0.16
Nodes (9): ShopifyStoreAuthFields, ShopifyTokenSet, __testing, policyBodyToPlainText(), ShopifyShopPolicy, buildShopifyPolicyContext(), ShopifyInstallInput, ShopifyStoreSettings (+1 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.18
Nodes (10): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+2 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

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

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.10
Nodes (37): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+29 more)

### Community 140 - "zod"
Cohesion: 0.20
Nodes (11): GET(), querySchema, GET(), paramsSchema, querySchema, authorizeWebChatRequest(), ShopifyChatAccess, WebChatAccessResult (+3 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 142 - "AgentLifecycle.tsx"
Cohesion: 0.25
Nodes (3): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES

### Community 143 - "DocActionsSelect"
Cohesion: 0.40
Nodes (4): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), deleteChunksByDocId()

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 146 - "pipeline.ts"
Cohesion: 0.40
Nodes (4): build, env, crons, NODE_OPTIONS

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

### Community 161 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 162 - "cmdk"
Cohesion: 0.27
Nodes (9): onSubmit(), onSubmit(), createKnowledgeFromUrl(), isValidHttpUrl(), processFetchedPage(), processPagesConcurrently(), fetchAndExtractText(), FetchedPage (+1 more)

### Community 163 - "geist"
Cohesion: 0.42
Nodes (6): POST(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests(), denyIfChatRateLimited()

### Community 165 - "DeployApiManage"
Cohesion: 0.26
Nodes (11): DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage, buildApiCurlSample() (+3 more)

### Community 166 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 178 - "remark-gfm"
Cohesion: 0.47
Nodes (5): fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

## Knowledge Gaps
- **8 isolated node(s):** `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1136 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `prisma.ts` to `next-intl`, `HelpPageShell.tsx`, `Button`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `@prisma/client`, `ChatWidgetSettingRow`, `email-inbound-addresses.ts`, `DeployEmailManage.tsx`, `zod`, `model-registry.ts`, `vitest`, `create-reservation-request.ts`, `brand.ts`, `calendar/connect.ts`, `web-chat-config.ts`, `agent-detail-types.ts`, `CollectLeadsActionSheet.tsx`, `repull/connect.ts`, `shopify/tools.ts`, `DeployApiManage`, `pipeline.ts`, `AgentDetailTabs.tsx`, `inbound.test.ts`, `package.json`, `run-question.ts`, `process-message.ts`, `tts.ts`, `calendar/service.ts`, `useRouter`, `AgentDetailTabs.tsx`, `collect-leads-action.ts`, `DeployChatWidgetManage.tsx`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `inbound/route.ts`, `parseWebChatConfig`, `assemblyai/tools.ts`, `NewAgentWizard.tsx`, `repull/inbound.ts`, `list-org-leads.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `wizard-types.ts`, `book-appointment-action.ts`, `sessions.ts`, `save-lead.ts`, `deploy-catalog.ts`, `processMessage`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `phone-connection.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `NODE_OPTIONS` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `logServerWarning` be split into smaller, more focused modules?**
  _Cohesion score 0.11829268292682926 - nodes in this community are weakly interconnected._
- **Why does `next` connect `getOrgPrismaId` to `next-intl`, `getOrgPrismaId`, `Button`, `ChatWidget.tsx`, `@prisma/client`, `email-inbound-addresses.ts`, `DeployEmailManage.tsx`, `zod`, `ConversationDetailSheet.tsx`, `AgentDetailAgentTab.tsx`, `brand.ts`, `server/index.ts`, `calendar/connect.ts`, `agents.ts`, `web-chat-config.ts`, `repull/connect.ts`, `geist`, `KnowledgeBaseClient.tsx`, `AgentDetailTabs.tsx`, `shopify.ts`, `inbound.test.ts`, `package.json`, `useChat.ts`, `AgentDetailTabs.tsx`, `updateAgentDeployment`, `loadDeployAgent`, `chat/transcribe/route.ts`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `AppIcon`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `components.json`, `NewAgentWizard.tsx`, `logServerError`, `migrate-suggested-messages.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `retention.ts`, `agent-chat-handler.ts`, `book-appointment-action.ts`, `sessions.ts`, `deploy-catalog.ts`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `stt.ts`, `processMessage`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `middleware.ts`, `channels.ts`, `api-config.ts`, `prisma.ts`, `phone-connection.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.06497849976110846 - nodes in this community are weakly interconnected._
- **Why does `react` connect `next-intl` to `agent-tests.ts`, `ChatVisual.tsx`, `cn`, `getOrgPrismaId`, `Button`, `ChatWidget.tsx`, `phone-connection.ts`, `ChatWidgetSettingRow`, `@prisma/client`, `AgentDetailAgentTab.tsx`, `DeployChatWidgetManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `seed-product-assistant.ts`, `agents.ts`, `DeployHelpPageManage.tsx`, `collect-leads-action.ts`, `agent-detail-types.ts`, `CollectLeadsActionSheet.tsx`, `DotMatrixHands`, `ChatWidget`, `KnowledgeBaseClient.tsx`, `package.json`, `tts.ts`, `useRouter`, `AgentDetailTabs.tsx`, `collect-leads-action.ts`, `DeployChatWidgetManage.tsx`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `AppIcon`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `components.json`, `NewAgentWizard.tsx`, `shopify/callback/route.ts`, `deploy-catalog.ts`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `verify-ai-visibility.mjs`, `useRouter`, `ChatTimeSlotPicker.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06744956338452274 - nodes in this community are weakly interconnected._