# Graph Report - Vocally  (2026-11-28)

## Corpus Check
- 746 files · ~335,431 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4242 nodes · 13463 edges · 169 communities (153 shown, 16 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `70c52951`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- logServerWarning
- next-intl
- cn
- collect-leads-action.ts
- LiveMonitorClient.tsx
- ChatWidget.tsx
- phone-connection.ts
- pricing/page.tsx
- DeployWordPressManage.tsx
- utils.ts
- cn
- registry.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- about/page.tsx
- brand.ts
- getOrgPrismaId
- logServerError
- sync-agent.ts
- calendar/connect.ts
- [locale]/page.tsx
- dependencies
- DeployHelpPageManage.tsx
- web-chat-config.ts
- ChatFloating.tsx
- collect-leads-action.ts
- shopify/callback/route.ts
- ai-facts.ts
- vitest
- KnowledgeBaseClient.tsx
- repull/connect.ts
- DotMatrixHands
- ChatWidget
- useChat.ts
- KnowledgeBaseClient.tsx
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- package.json
- run-question.ts
- processMessage
- ChatTimeSlotPicker.tsx
- calendar/service.ts
- useChat.ts
- AgentStackedCard.tsx
- process-message.ts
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
- AppIcon
- ThreeWaysSection.tsx
- vapi-sip.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- parseWebChatConfig
- book-appointment-action.ts
- NewAgentWizard.tsx
- MockCard
- repull/context.ts
- list-org-leads.ts
- push/route.ts
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- fetch-url.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- wizard-types.ts
- load-help-page-settings.ts
- sessions.ts
- SuccessRateChart.tsx
- custom-form-action.ts
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- deploy-catalog.ts
- server/index.ts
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
- ChatMessageComposer.tsx
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- vapi/route.ts
- signature.ts
- widget-embed-snippets.ts
- middleware.ts
- channels.ts
- api-config.ts
- prisma.ts
- chunkText
- brand.ts
- actions/knowledge.ts
- mcp.json
- zernio/inbound.ts
- HostawayDeployPage.tsx
- webhook-config.ts
- ChatVisual.tsx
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
- oauth-state.ts
- stats-bold.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- @hugeicons/react
- uploadKnowledgeFiles
- loading-state.tsx
- DeployApiManage.tsx
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
- detect-currency.ts
- extract-text.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 331 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 167 edges
4. `react` - 152 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 106 edges
8. `logServerWarning()` - 102 edges
9. `Link` - 97 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `PopoverDescription()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts
- `PopoverHeader()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts
- `PopoverTitle()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardFooter` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`

## Communities (169 total, 16 thin omitted)

### Community 0 - "logServerWarning"
Cohesion: 0.11
Nodes (34): register(), bindPhoneNumberAgent(), importPhoneNumber(), isAssemblyAiConfigured(), ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy (+26 more)

### Community 1 - "next-intl"
Cohesion: 0.07
Nodes (45): AgentDetailError(), AgentNotFound(), AgentTemplatesPage(), TemplatesClient(), AgentVisibilityPillProps, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader() (+37 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (52): AgentDetailTopbar(), AgentDetailTopbarProps, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems (+44 more)

### Community 3 - "collect-leads-action.ts"
Cohesion: 0.17
Nodes (14): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, handleSave(), updateCollectLeadsActionSettings(), CollectLeadsActionConfig, CollectLeadsFieldsConfig, CollectLeadsWhenToAsk, DEFAULT_FIELDS (+6 more)

### Community 4 - "LiveMonitorClient.tsx"
Cohesion: 0.22
Nodes (13): LiveMonitorPage(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime(), LiveMonitorClient(), scheduleRefetch(), RadioIcon() (+5 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.14
Nodes (22): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatMessageComposer(), formatDuration(), ChatTypewriterQuestion(), ChatHistoryLabels, ChatWidget(), renderTranscript() (+14 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.10
Nodes (37): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+29 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.16
Nodes (21): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, EnterprisePlanCard(), EnterprisePlanCardProps (+13 more)

### Community 8 - "DeployWordPressManage.tsx"
Cohesion: 0.16
Nodes (19): buildChatWidgetDraft(), ChatWidgetPreviewPanel(), DeployWordPressManage(), Props, WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab() (+11 more)

### Community 9 - "utils.ts"
Cohesion: 0.05
Nodes (46): ChatTypewriterQuestionProps, MockSiteFrameProps, AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility() (+38 more)

### Community 10 - "cn"
Cohesion: 0.04
Nodes (93): KnowledgePage(), ReservationsPage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, DocRowActions() (+85 more)

### Community 11 - "registry.ts"
Cohesion: 0.06
Nodes (54): ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT, REQUEST_SECURE_INPUT (+46 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.14
Nodes (21): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+13 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.09
Nodes (28): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS (+20 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.13
Nodes (26): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiHttpTool (+18 more)

### Community 16 - "about/page.tsx"
Cohesion: 0.08
Nodes (39): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+31 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (46): NewAgentPage(), agentDetailInclude, ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow (+38 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.09
Nodes (42): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+34 more)

### Community 19 - "logServerError"
Cohesion: 0.11
Nodes (26): GET(), GET(), GET(), GET(), handleCalendarIdChange(), handleDisconnect(), updateAgentSecuritySettings(), AgentCalendarConnectionView (+18 more)

### Community 20 - "sync-agent.ts"
Cohesion: 0.15
Nodes (17): AgentGuardrailSettings, buildGuardrailPromptSection(), getToolDefinitionsForAgent(), listKnowledgeKeyterms(), hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline() (+9 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.12
Nodes (32): getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken(), exchangeCalendlyCode(), getCalendlyOAuthRedirectUri() (+24 more)

### Community 22 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (25): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+17 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.12
Nodes (23): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), Props (+15 more)

### Community 25 - "web-chat-config.ts"
Cohesion: 0.09
Nodes (36): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, MockSiteFrame(), ChatWidgetDraft (+28 more)

### Community 26 - "ChatFloating.tsx"
Cohesion: 0.17
Nodes (16): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+8 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "shopify/callback/route.ts"
Cohesion: 0.06
Nodes (57): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+49 more)

### Community 29 - "ai-facts.ts"
Cohesion: 0.14
Nodes (20): GET(), revalidate, GET(), revalidate, ANSELIO_FACT_SHEET, ANSELIO_FACTS, ANSELIO_PAGES, ANSELIO_PLANS (+12 more)

### Community 30 - "vitest"
Cohesion: 0.20
Nodes (8): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail(), vitest

### Community 31 - "KnowledgeBaseClient.tsx"
Cohesion: 0.04
Nodes (118): CompleteStep(), CompleteStepProps, ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty() (+110 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.18
Nodes (18): dynamic, POST(), runtime, getRepullConnectionStatus(), listRepullConnections(), normalizeRepullProvider(), AccountInput, completeRepullConnectSession() (+10 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidget"
Cohesion: 0.17
Nodes (14): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+6 more)

### Community 35 - "useChat.ts"
Cohesion: 0.24
Nodes (9): blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat() (+1 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.07
Nodes (36): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, sitemap() (+28 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.17
Nodes (24): parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+16 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 40 - "shopify.ts"
Cohesion: 0.11
Nodes (35): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+27 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (23): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES (+15 more)

### Community 42 - "package.json"
Cohesion: 0.04
Nodes (78): dependencies, class-variance-authority@^0.7.1, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0 (+70 more)

### Community 43 - "run-question.ts"
Cohesion: 0.16
Nodes (20): buildTestChatContext(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion(), RunAgentTestQuestionResult, generateEmbedding() (+12 more)

### Community 44 - "processMessage"
Cohesion: 0.15
Nodes (25): processMessage(), handleBookAppointment(), handleShowBookingPicker(), ChatMessagePayload, HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload (+17 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "calendar/service.ts"
Cohesion: 0.07
Nodes (56): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate (+48 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (24): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+16 more)

### Community 48 - "AgentStackedCard.tsx"
Cohesion: 0.18
Nodes (16): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+8 more)

### Community 49 - "process-message.ts"
Cohesion: 0.11
Nodes (27): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+19 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.18
Nodes (12): DeployChatWidgetPage(), DeployHelpPagePage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), redirect, getAIAgentById(), loadDeployAgent() (+4 more)

### Community 52 - "web-chat-access.ts"
Cohesion: 0.07
Nodes (44): formSubmitSchema, POST(), chatRequestSchema, POST(), GET(), querySchema, GET(), paramsSchema (+36 more)

### Community 53 - "vitest"
Cohesion: 0.15
Nodes (18): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+10 more)

### Community 54 - "plan-features.ts"
Cohesion: 0.09
Nodes (32): PlanCtaInlineButton(), BillingPlan, BillingView(), PAID_PLANS, LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan (+24 more)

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
Cohesion: 0.12
Nodes (27): InstagramSetupTab(), InstagramSetupTabProps, Props, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts() (+19 more)

### Community 60 - "health-check.ts"
Cohesion: 0.18
Nodes (21): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "DeployMessengerManage.tsx"
Cohesion: 0.15
Nodes (18): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+10 more)

### Community 63 - "repull/client.ts"
Cohesion: 0.09
Nodes (26): disconnectRepullAccount(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData (+18 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.13
Nodes (29): LanguagesStepProps, OPTIONS, AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow() (+21 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "AppIcon"
Cohesion: 0.06
Nodes (46): AgentsPage(), AgentPublishButton(), ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), ChatWidgetLauncherPreview(), chatWidgetFieldInputClass, ChatWidgetSettingRow() (+38 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "vapi-sip.ts"
Cohesion: 0.14
Nodes (27): moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), isMoroccanE164(), normalizeE164(), normalizeMoroccanPhone(), toMoroccanUssdDestination(), ensureVapiNativeSipNumber() (+19 more)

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
Cohesion: 0.12
Nodes (18): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+10 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.09
Nodes (39): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), handleSave(), draftsEqual(), draftToSavePayload() (+31 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.18
Nodes (17): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE (+9 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (27): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+19 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.22
Nodes (15): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+7 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 79 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.38
Nodes (8): channelConfigToJson(), collectLegacyStaticStarters(), dedupeStarters(), ensureSuggestedMessagesMigrated(), migrateLegacySuggestedMessagesConfig(), parseLegacyStringArray(), readLegacyKeepShowing(), WebChatChannelConfig

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.10
Nodes (32): POST(), prependRecordingConsent(), recordingConsentLine(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact (+24 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "fetch-url.ts"
Cohesion: 0.27
Nodes (8): fetchAndExtractText(), FetchedPage, fetchWithTimeout(), fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.08
Nodes (31): ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle(), AgentForApiAccess, ApiAccessError, buildEscalationPayload() (+23 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 87 - "load-help-page-settings.ts"
Cohesion: 0.36
Nodes (7): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, ResolvedWebChatHelpPageSettings

### Community 88 - "sessions.ts"
Cohesion: 0.16
Nodes (14): AnalyticsPage(), InboxPage(), scheduleRefetch(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, getDashboardStats(), getInboxSessions() (+6 more)

### Community 89 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 90 - "custom-form-action.ts"
Cohesion: 0.06
Nodes (51): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreview() (+43 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (15): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, ZernioAccount, ZernioError, ZernioErrorDetails, ZernioProfile (+7 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "compilerOptions"
Cohesion: 0.15
Nodes (12): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView() (+4 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "deploy-catalog.ts"
Cohesion: 0.11
Nodes (28): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+20 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.15
Nodes (16): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+8 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.13
Nodes (24): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+16 more)

### Community 102 - "AgentDetailTabs.tsx"
Cohesion: 0.07
Nodes (50): AgentDetailPage(), AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone() (+42 more)

### Community 103 - "save-lead.ts"
Cohesion: 0.14
Nodes (20): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+12 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "DeployInstagramManage.tsx"
Cohesion: 0.18
Nodes (13): DeployInstagramPage(), DeployInstagramManage(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+5 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (18): POST(), deliverAlert(), formatHandoffAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch() (+10 more)

### Community 108 - "ChatMessageComposer.tsx"
Cohesion: 0.25
Nodes (5): ChatComposerVoiceSlot, ChatMessageComposerProps, ChatSuggestionPills(), ChatSuggestionPillsLayout, ChatSuggestionPillsProps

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

### Community 114 - "vapi/route.ts"
Cohesion: 0.46
Nodes (5): POST(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests()

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "widget-embed-snippets.ts"
Cohesion: 0.60
Nodes (4): buildWidgetEmbedSnippet(), buildWidgetFloatingSnippet(), buildWidgetIframeSnippet(), WidgetEmbedSnippetKind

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
Cohesion: 0.07
Nodes (55): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), updateEscalationActionSettings(), maskKeypadEntries(), applyEscalation(), buildTriggerLabels() (+47 more)

### Community 121 - "chunkText"
Cohesion: 0.60
Nodes (4): chunkText(), estimateTokens(), splitIntoParagraphs(), TextChunk

### Community 122 - "brand.ts"
Cohesion: 0.17
Nodes (15): LocaleLayout(), BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt(), BRAND_DOMAIN, BRAND_EMAILS, BRAND_LEGAL_ADDRESS (+7 more)

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.13
Nodes (20): onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), createFolderSchema, createKnowledgeFolder(), createKnowledgeFromUrl(), createTextSchema (+12 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.26
Nodes (13): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, getAppOrigin(), getRequestOrigin(), isLocalhostUrl() (+5 more)

### Community 127 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.31
Nodes (6): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform(), framer-motion

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.22
Nodes (9): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+1 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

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

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.13
Nodes (21): EmailConfigTabId, EmailConfigTabs(), EmailConfigTabsProps, resolveLabelNames(), EmailConnectionTab(), handleDisconnect(), handleTestEmail(), EmailConnectionTabProps (+13 more)

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.24
Nodes (16): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+8 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 142 - "health-check.ts"
Cohesion: 0.13
Nodes (20): maybeRedactPii(), redactPii(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult (+12 more)

### Community 143 - "chart.tsx"
Cohesion: 0.19
Nodes (12): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent, ChartStyle(), ChartTooltipContent (+4 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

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

### Community 162 - "uploadKnowledgeFiles"
Cohesion: 0.17
Nodes (14): FilesDialog(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), chunkInsertRowsWithValidEmbeddings(), createKnowledgeText(), processFetchedPage() (+6 more)

### Community 163 - "loading-state.tsx"
Cohesion: 0.17
Nodes (12): CELL_SIZES, chevron, Elapsed(), LoadingState(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant (+4 more)

### Community 165 - "DeployApiManage.tsx"
Cohesion: 0.16
Nodes (17): DeployApiPage(), ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props (+9 more)

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.38
Nodes (9): assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME, toJsonSchema() (+1 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 182 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1134 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getOrgPrismaId` to `next-intl`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `utils.ts`, `cn`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `assemblyai/client.ts`, `about/page.tsx`, `brand.ts`, `logServerError`, `[locale]/page.tsx`, `web-chat-config.ts`, `shopify/callback/route.ts`, `vitest`, `KnowledgeBaseClient.tsx`, `repull/connect.ts`, `KnowledgeBaseClient.tsx`, `shopify.ts`, `package.json`, `useChat.ts`, `updateAgentDeployment`, `loadDeployAgent`, `web-chat-access.ts`, `detect-currency.ts`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `components.json`, `NewAgentWizard.tsx`, `push/route.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `load-help-page-settings.ts`, `sessions.ts`, `compilerOptions`, `deploy-catalog.ts`, `server/index.ts`, `with`, `AgentDetailTabs.tsx`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `vapi/route.ts`, `middleware.ts`, `channels.ts`, `api-config.ts`, `brand.ts`, `actions/knowledge.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `logServerWarning` be split into smaller, more focused modules?**
  _Cohesion score 0.10741971207087486 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `next-intl`, `collect-leads-action.ts`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `pricing/page.tsx`, `DeployWordPressManage.tsx`, `utils.ts`, `cn`, `DeployEmailManage.tsx`, `registry.ts`, `model-registry.ts`, `create-reservation-request.ts`, `DeployEmailManage.tsx`, `health-check.ts`, `brand.ts`, `getOrgPrismaId`, `sync-agent.ts`, `calendar/connect.ts`, `web-chat-config.ts`, `shopify/callback/route.ts`, `KnowledgeBaseClient.tsx`, `repull/connect.ts`, `DeployApiManage.tsx`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `package.json`, `run-question.ts`, `processMessage`, `calendar/service.ts`, `AgentStackedCard.tsx`, `process-message.ts`, `web-chat-access.ts`, `vitest`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `NewAgentWizard.tsx`, `repull/context.ts`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `wizard-types.ts`, `sessions.ts`, `custom-form-action.ts`, `deploy-catalog.ts`, `AgentDetailTabs.tsx`, `save-lead.ts`, `DeployInstagramManage.tsx`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `prisma.ts`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.07106293285155074 - nodes in this community are weakly interconnected._
- **Why does `react` connect `next-intl` to `ChatVisual.tsx`, `cn`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `phone-connection.ts`, `pricing/page.tsx`, `@prisma/client`, `utils.ts`, `cn`, `DeployWordPressManage.tsx`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `seed-product-assistant.ts`, `about/page.tsx`, `chart.tsx`, `[locale]/page.tsx`, `DeployHelpPageManage.tsx`, `web-chat-config.ts`, `ChatFloating.tsx`, `collect-leads-action.ts`, `KnowledgeBaseClient.tsx`, `DotMatrixHands`, `ChatWidget`, `loading-state.tsx`, `KnowledgeBaseClient.tsx`, `DeployApiManage.tsx`, `useChat.ts`, `PhoneCallPreviewPanel.tsx`, `package.json`, `ChatTimeSlotPicker.tsx`, `plan-features.ts`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `AppIcon`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `parseWebChatConfig`, `NewAgentWizard.tsx`, `list-org-leads.ts`, `compilerOptions`, `shopify/callback/route.ts`, `deploy-catalog.ts`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentDetailTabs.tsx`, `DeployInstagramManage.tsx`, `ChatMessageComposer.tsx`, `verify-ai-visibility.mjs`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0712280701754386 - nodes in this community are weakly interconnected._