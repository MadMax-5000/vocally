# Graph Report - Vocally  (2026-11-21)

## Corpus Check
- 728 files · ~325,816 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4123 nodes · 13172 edges · 171 communities (154 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2fb2fd64`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- KnowledgeBaseClient.tsx
- AppIcon
- cn
- BookAppointmentActionSheet.tsx
- Button
- pricing/page.tsx
- calendly/client.ts
- ChatWidgetSettingRow
- DashboardClient.tsx
- AgentDetailAgentTab.tsx
- sessions.ts
- registry.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- book-appointment-action.ts
- about/page.tsx
- AgentDetailAgentTab.tsx
- brand.ts
- getOrgPrismaId
- server/index.ts
- language-router.ts
- calendar/connect.ts
- agents.ts
- dependencies
- DeployHelpPageManage.tsx
- logServerError
- package.json
- collect-leads-action.ts
- actions/knowledge.ts
- AgentStackedCard.tsx
- useRouter
- avatars.tsx
- repull/connect.ts
- package.json
- processMessage
- shopify/tools.ts
- KnowledgeBaseClient.tsx
- wizard-types.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- dependencies
- custom-form-action.ts
- parseWebChatConfig
- tts.ts
- loadDeployAgent
- useChat.ts
- AgentMoreActionsMenu.tsx
- AgentDetailDeployTab.tsx
- updateAgentDeployment
- list-available-slots.ts
- web-chat-access.ts
- EscalationsActionSheet.tsx
- DeployChatWidgetManage.tsx
- collect-leads-action.ts
- hostaway/client.ts
- DeployEmailManage.tsx
- DeployWhatsAppManage.tsx
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- MessengerConfigTabs.tsx
- repull/client.ts
- AgentDetailAgentTab.tsx
- repull.ts
- ChatWidgetFloating.tsx
- ThreeWaysSection.tsx
- hostaway.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- web-chat-config.ts
- assemblyai/tools.ts
- NewAgentWizard.tsx
- MockCard
- repull/context.ts
- InboxClient.tsx
- retention.ts
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- BentoShowcase.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- handlers.ts
- book-appointment-action.ts
- InstagramConfigTabs.tsx
- ActionSheetShell.tsx
- logServerWarning
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- deploy-catalog.ts
- actions/knowledge.ts
- with
- whatsapp/service.ts
- judge.ts
- AgentDetailAnalyticsTab.tsx
- booking-block.ts
- sms/service.ts
- webhook-payload.ts
- DeployWhatsAppManage.tsx
- widget-session-access.ts
- zernio/inbound.ts
- CustomFormActionSheet.tsx
- booking-flow.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- AgentDetailAnalyticsTab.tsx
- signature.ts
- SuggestedMessagesActionSheet.tsx
- AgentLifecycleClient.tsx
- channels.ts
- api-config.ts
- robots.ts
- useChat.ts
- HeroVoiceSpheres.tsx
- shopify/context.ts
- CustomButtonActionSheet
- zernio/inbound.ts
- HostawayDeployPage.tsx
- webhook-config.ts
- agent-tests.ts
- ChatVisual.tsx
- ChatTimeSlotPicker.tsx
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- EmailConnectionTab.tsx
- DeployApiManage.tsx
- InstagramConfigTabs.tsx
- AgentLifecycle.tsx
- callLLM
- cn
- whatsapp-config.ts
- pipeline.ts
- oauth-state.ts
- stats-bold.tsx
- [toolName]/route.ts
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- CustomButtonsEditor
- session-title.ts
- @hugeicons/react
- @clerk/localizations
- @radix-ui/react-popover
- @radix-ui/react-select

## God Nodes (most connected - your core abstractions)
1. `cn()` - 327 edges
2. `AppIcon()` - 212 edges
3. `next-intl` - 165 edges
4. `react` - 147 edges
5. `getOrgPrismaId()` - 134 edges
6. `Button` - 129 edges
7. `next` - 106 edges
8. `Link` - 97 edges
9. `logServerWarning()` - 93 edges
10. `prisma` - 92 edges

## Surprising Connections (you probably didn't know these)
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx
- `PopoverDescription()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts
- `PopoverHeader()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts
- `PopoverTitle()` --calls--> `cn()`  [EXTRACTED]
  components/ui/popover.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`

## Communities (171 total, 17 thin omitted)

### Community 0 - "KnowledgeBaseClient.tsx"
Cohesion: 0.07
Nodes (46): LeadsPage(), LeadsPageProps, AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, formatRowDate(), OrgDocRow (+38 more)

### Community 1 - "AppIcon"
Cohesion: 0.08
Nodes (49): AgentDetailError(), AgentNotFound(), AgentVisibilityPillProps, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader(), ChatWidgetManageHeaderProps, DeployFeaturedCard() (+41 more)

### Community 2 - "cn"
Cohesion: 0.09
Nodes (45): AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems, DashboardRouteLayout(), FULLSCREEN_DASHBOARD_PATHS (+37 more)

### Community 3 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.09
Nodes (40): ActionSheetList(), ActionSheetListItem(), buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleDisconnect() (+32 more)

### Community 4 - "Button"
Cohesion: 0.05
Nodes (60): CompleteStepProps, StartStepProps, AgentsPage(), CustomButtonsEditorProps, AGENT_TONES, AGENT_TYPES, AgentDetailAdvancedTabProps, CREATIVITY_LEVELS (+52 more)

### Community 5 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (34): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+26 more)

### Community 6 - "calendly/client.ts"
Cohesion: 0.06
Nodes (64): DeployPhonePage(), refreshSettings(), PhoneConfigTabs(), PhoneConfigTabsProps, PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, CARRIER_USSD (+56 more)

### Community 7 - "ChatWidgetSettingRow"
Cohesion: 0.07
Nodes (53): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+45 more)

### Community 8 - "DashboardClient.tsx"
Cohesion: 0.17
Nodes (15): DetailArea(), useGradId(), ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent (+7 more)

### Community 9 - "AgentDetailAgentTab.tsx"
Cohesion: 0.11
Nodes (27): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save(), AgentDetailSecurityTabProps (+19 more)

### Community 10 - "sessions.ts"
Cohesion: 0.16
Nodes (14): InboxPage(), LiveMonitorPage(), scheduleRefetch(), scheduleRefetch(), AgentAnalytics, ConversationTicketSummary, getInboxSessions(), getLiveSessions() (+6 more)

### Community 11 - "registry.ts"
Cohesion: 0.08
Nodes (34): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+26 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (25): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+17 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (21): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+13 more)

### Community 14 - "book-appointment-action.ts"
Cohesion: 0.21
Nodes (14): BookAppointmentActionDraft, BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE, DEFAULT_DURATION_MINUTES, DEFAULT_MAX_DAYS_AHEAD, DEFAULT_SLOT_INTERVAL_MINUTES (+6 more)

### Community 15 - "about/page.tsx"
Cohesion: 0.07
Nodes (49): DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings(), getToolDefinitionsForAgent(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord (+41 more)

### Community 16 - "AgentDetailAgentTab.tsx"
Cohesion: 0.10
Nodes (35): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+27 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (41): agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema (+33 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.12
Nodes (27): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+19 more)

### Community 19 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 20 - "language-router.ts"
Cohesion: 0.14
Nodes (22): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), buildDateTimeContextSection(), resolvePromptTimeZone(), voiceBotSystemPromptV1(), monthlyCallMinuteCap() (+14 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (34): calendlyFetch(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken(), exchangeCalendlyCode() (+26 more)

### Community 22 - "agents.ts"
Cohesion: 0.09
Nodes (25): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+17 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.10
Nodes (25): ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), DeployHelpPageManage(), handleHelpPageToggle(), Props, buildHelpPageDraft(), draftsEqual() (+17 more)

### Community 25 - "logServerError"
Cohesion: 0.25
Nodes (13): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, loadPublicWidgetPageData(), PublicWidgetPageData, getWebChatWidgetConfig() (+5 more)

### Community 26 - "package.json"
Cohesion: 0.06
Nodes (32): class-variance-authority@^0.7.1, clsx@^2.1.1, @deepgram/sdk@^5.2.0, @hugeicons/core-free-icons@^4.1.2, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-radio-group@^1.4.1, @radix-ui/react-switch@^1.2.6, @radix-ui/react-tabs@^1.1.13 (+24 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (31): applyTokenSet(), canRefresh(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken(), requireCredentials() (+23 more)

### Community 29 - "AgentStackedCard.tsx"
Cohesion: 0.08
Nodes (39): GET(), revalidate, GET(), revalidate, LocaleLayout(), BookDemoLinkProps, Locale, locales (+31 more)

### Community 30 - "useRouter"
Cohesion: 0.05
Nodes (64): DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployWordPressPage(), AgentDetailPage(), AnalyticsPage(), DashboardPage() (+56 more)

### Community 31 - "avatars.tsx"
Cohesion: 0.09
Nodes (37): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+29 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.18
Nodes (17): dynamic, POST(), runtime, listRepullConnections(), normalizeRepullProvider(), AccountInput, completeRepullConnectSession(), handleRepullAccountDisconnectedEvent() (+9 more)

### Community 33 - "package.json"
Cohesion: 0.08
Nodes (46): register(), bindPhoneNumberAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv() (+38 more)

### Community 34 - "processMessage"
Cohesion: 0.06
Nodes (65): maskKeypadEntries(), applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket() (+57 more)

### Community 35 - "shopify/tools.ts"
Cohesion: 0.11
Nodes (27): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder (+19 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (25): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+17 more)

### Community 37 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.15
Nodes (24): GET(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+16 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 40 - "shopify.ts"
Cohesion: 0.13
Nodes (29): DeployShopifyPage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify(), emptyShopifySettings() (+21 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.10
Nodes (31): companySizeSchema, POST(), salesContactSchema, getResendClient(), sendEmail(), getRepullConversation(), getRepullProperty(), getRepullReservation() (+23 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, date-fns@^4.1.0, geist@^1.7.2, googleapis@^172.0.0, next@^14.2.32, next-intl@^4.13.1 (+33 more)

### Community 43 - "custom-form-action.ts"
Cohesion: 0.07
Nodes (37): CustomFormPreviewProps, listOrgLeadsSchema, buildChatFormUi(), ChatFormFieldUi, ChatFormUi, toChatFormFieldUi(), CustomFormActionConfig, CustomFormField (+29 more)

### Community 44 - "parseWebChatConfig"
Cohesion: 0.22
Nodes (12): buildChatBody(), CallLLMOptions, CallLLMResult, consumeOpenRouterSseBuffer(), getApiKey(), LLMMessage, OpenRouterStreamAssembler, parseOpenRouterSseLine() (+4 more)

### Community 45 - "tts.ts"
Cohesion: 0.09
Nodes (28): ChatFloating(), ChatFloatingProps, formatDuration(), CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize (+20 more)

### Community 46 - "loadDeployAgent"
Cohesion: 0.11
Nodes (28): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+20 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (24): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+16 more)

### Community 48 - "AgentMoreActionsMenu.tsx"
Cohesion: 0.10
Nodes (26): AddDocumentMenuContent(), DocRowActions(), handleDetach(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu() (+18 more)

### Community 49 - "AgentDetailDeployTab.tsx"
Cohesion: 0.21
Nodes (15): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), loadKnowledgeContext(), runAgentTestQuestion(), RunAgentTestQuestionResult, generateEmbedding(), retrieveKnowledgeContext() (+7 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "list-available-slots.ts"
Cohesion: 0.19
Nodes (13): handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots(), formatInTimeZone(), buildExternalDays() (+5 more)

### Community 52 - "web-chat-access.ts"
Cohesion: 0.11
Nodes (30): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, CONVERSATION_RETENTION_DAYS (+22 more)

### Community 53 - "EscalationsActionSheet.tsx"
Cohesion: 0.13
Nodes (28): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, buildEscalationsActionDraft(), draftsEqual(), EscalationsActionDraft, TRIGGER_FIELD_MAP (+20 more)

### Community 54 - "DeployChatWidgetManage.tsx"
Cohesion: 0.06
Nodes (50): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetContentTab() (+42 more)

### Community 55 - "collect-leads-action.ts"
Cohesion: 0.09
Nodes (32): CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+24 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "DeployWhatsAppManage.tsx"
Cohesion: 0.18
Nodes (19): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+11 more)

### Community 59 - "zernio.ts"
Cohesion: 0.15
Nodes (24): Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props, ZernioOAuthButton(), handleConnect() (+16 more)

### Community 60 - "health-check.ts"
Cohesion: 0.15
Nodes (23): GET(), POST(), PubSubEnvelope, isEmailChannelEnabled(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody() (+15 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "MessengerConfigTabs.tsx"
Cohesion: 0.50
Nodes (4): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab()

### Community 63 - "repull/client.ts"
Cohesion: 0.10
Nodes (24): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+16 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.14
Nodes (27): LanguagesStepProps, OPTIONS, AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow() (+19 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (27): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+19 more)

### Community 66 - "ChatWidgetFloating.tsx"
Cohesion: 0.18
Nodes (14): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+6 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "hostaway.ts"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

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
Cohesion: 0.13
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+11 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.09
Nodes (43): ChatWidgetPreviewPanelProps, PreviewMode, PreviewViewport, CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL (+35 more)

### Community 74 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.05
Nodes (33): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CompleteStep() (+25 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.22
Nodes (15): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+7 more)

### Community 78 - "InboxClient.tsx"
Cohesion: 0.10
Nodes (19): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, DateFilterChip(), formatDurationDisplay(), formatSessionDate(), InboxClient() (+11 more)

### Community 79 - "retention.ts"
Cohesion: 0.46
Nodes (6): GET(), updateAgentSecuritySettings(), deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.14
Nodes (20): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+12 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.20
Nodes (15): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+7 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (17): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+9 more)

### Community 83 - "BentoShowcase.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.13
Nodes (22): chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload(), ChatDeployment, ChatReplySideEffects (+14 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "handlers.ts"
Cohesion: 0.17
Nodes (15): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleBookAppointment(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount() (+7 more)

### Community 87 - "book-appointment-action.ts"
Cohesion: 0.17
Nodes (16): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), getAIAgentById(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson() (+8 more)

### Community 88 - "InstagramConfigTabs.tsx"
Cohesion: 0.33
Nodes (6): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps

### Community 89 - "ActionSheetShell.tsx"
Cohesion: 0.17
Nodes (18): ActionSheetEnableRowProps, ActionSheetFieldProps, ActionSheetListProps, ActionSheetSectionProps, ActionSheetSettingsGroupProps, ActionSheetShell(), ActionSheetShellProps, ActionSheetToggleRowProps (+10 more)

### Community 90 - "logServerWarning"
Cohesion: 0.10
Nodes (29): GET(), POST(), maybeRedactPii(), redactPii(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests() (+21 more)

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
Cohesion: 0.20
Nodes (13): DeployStubPage(), DeployComingSoonPanel(), DeployComingSoonPanelProps, DeployStubManage(), DeployStubManageProps, COMING_SOON_DEPLOYMENT_IDS, DeployCatalogEntry, FEATURED_DEPLOYMENTS (+5 more)

### Community 97 - "actions/knowledge.ts"
Cohesion: 0.06
Nodes (55): KnowledgePage(), FilesDialog(), onSubmit(), ModalHeader(), TextDialog(), onSubmit(), UrlDialog(), onSubmit() (+47 more)

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "judge.ts"
Cohesion: 0.53
Nodes (4): judgeAgentTestReply(), JudgeResult, parseJudgeJson(), agentTestJudgePromptV1()

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.14
Nodes (21): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+13 more)

### Community 102 - "booking-block.ts"
Cohesion: 0.15
Nodes (31): bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), connectionMatchesAction(), isExternalCalendarActive() (+23 more)

### Community 103 - "sms/service.ts"
Cohesion: 0.11
Nodes (21): formSubmitSchema, POST(), handleShowCustomForm(), resolveFormUi(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+13 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "widget-session-access.ts"
Cohesion: 0.31
Nodes (7): POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess, WidgetSessionAgent

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.25
Nodes (11): POST(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession(), handleFlowSubmission(), handleZernioInbound() (+3 more)

### Community 108 - "CustomFormActionSheet.tsx"
Cohesion: 0.12
Nodes (27): ActionSheetField(), actionSheetInputClass, ActionSheetSettingsGroup(), actionSheetTextareaClass, buildCustomFormActionDraft(), CustomFormActionDraft, draftsEqual(), emptyFormField() (+19 more)

### Community 109 - "booking-flow.ts"
Cohesion: 0.24
Nodes (13): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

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
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "SuggestedMessagesActionSheet.tsx"
Cohesion: 0.32
Nodes (11): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetSection(), ActionSheetToggleRow(), buildSuggestedMessagesActionDraft(), draftsEqual(), SuggestedMessagesActionDraft, SuggestedMessagesActionSheet() (+3 more)

### Community 117 - "AgentLifecycleClient.tsx"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "channels.ts"
Cohesion: 0.24
Nodes (10): load(), getWhatsappSettings(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG, defaultDay, parseWhatsappChannelConfig() (+2 more)

### Community 119 - "api-config.ts"
Cohesion: 0.17
Nodes (13): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+5 more)

### Community 120 - "robots.ts"
Cohesion: 0.17
Nodes (11): defaultLocale, routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute (+3 more)

### Community 121 - "useChat.ts"
Cohesion: 0.16
Nodes (16): blobToBase64(), ChatDeployment, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat(), UseChatOptions (+8 more)

### Community 122 - "HeroVoiceSpheres.tsx"
Cohesion: 0.19
Nodes (7): BASE_SPHERES, HeroVoiceSpheres(), SlotValues, slotValues(), buttonVariants, Calendar(), CalendarProps

### Community 123 - "shopify/context.ts"
Cohesion: 0.25
Nodes (9): chatRequestSchema, POST(), createAgentChatSseStream(), ShopifyChatBinding, buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput (+1 more)

### Community 124 - "CustomButtonActionSheet"
Cohesion: 0.33
Nodes (9): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), updateCustomButtonActionSettings() (+1 more)

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.27
Nodes (13): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, getAppOrigin(), getRequestOrigin(), isLocalhostUrl() (+5 more)

### Community 127 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 128 - "agent-tests.ts"
Cohesion: 0.27
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 130 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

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
Cohesion: 0.12
Nodes (24): AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG, LANGUAGE_ORDER, AgentActionsMenuProps (+16 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "EmailConnectionTab.tsx"
Cohesion: 0.28
Nodes (6): EmailConfigTabId, EmailConfigTabs(), EmailConfigTabsProps, resolveLabelNames(), EmailConnectionTabProps, AgentGmailSettings

### Community 140 - "DeployApiManage.tsx"
Cohesion: 0.11
Nodes (24): DeployApiPage(), ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiResponse (+16 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 142 - "AgentLifecycle.tsx"
Cohesion: 0.17
Nodes (7): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 143 - "callLLM"
Cohesion: 0.39
Nodes (7): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, callLLM()

### Community 144 - "cn"
Cohesion: 0.09
Nodes (28): Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport, Bubble(), PreviewViewport, WhatsAppDmPreviewPanel(), WhatsAppDmPreviewPanelProps (+20 more)

### Community 145 - "whatsapp-config.ts"
Cohesion: 0.38
Nodes (4): e164PhoneSchema, formatWhatsappDisplay(), maskPhoneForDisplay(), WhatsAppReadinessInput

### Community 146 - "pipeline.ts"
Cohesion: 0.40
Nodes (4): build, env, crons, NODE_OPTIONS

### Community 147 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "[toolName]/route.ts"
Cohesion: 0.60
Nodes (5): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString()

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "CustomButtonsEditor"
Cohesion: 0.40
Nodes (4): CustomButtonsEditor(), addButton(), updateButton(), emptyButton()

### Community 160 - "session-title.ts"
Cohesion: 0.60
Nodes (4): sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle()

### Community 161 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

## Knowledge Gaps
- **6 isolated node(s):** `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1092 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `KnowledgeBaseClient.tsx`, `AppIcon`, `Button`, `[[...sign-in]]/page.tsx`, `calendly/client.ts`, `ChatWidgetSettingRow`, `AgentDetailAgentTab.tsx`, `sessions.ts`, `registry.ts`, `DeployApiManage.tsx`, `model-registry.ts`, `book-appointment-action.ts`, `about/page.tsx`, `brand.ts`, `getOrgPrismaId`, `calendar/connect.ts`, `package.json`, `useRouter`, `avatars.tsx`, `repull/connect.ts`, `processMessage`, `shopify/tools.ts`, `wizard-types.ts`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `dependencies`, `custom-form-action.ts`, `loadDeployAgent`, `AgentMoreActionsMenu.tsx`, `AgentDetailDeployTab.tsx`, `web-chat-access.ts`, `DeployChatWidgetManage.tsx`, `collect-leads-action.ts`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `AgentDetailAgentTab.tsx`, `hostaway.ts`, `inbound/route.ts`, `web-chat-config.ts`, `NewAgentWizard.tsx`, `repull/context.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `book-appointment-action.ts`, `logServerWarning`, `deploy-catalog.ts`, `actions/knowledge.ts`, `sms/service.ts`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `useChat.ts`, `shopify/context.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `KnowledgeBaseClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07132867132867132 - nodes in this community are weakly interconnected._
- **Why does `next` connect `getOrgPrismaId` to `KnowledgeBaseClient.tsx`, `AppIcon`, `BookAppointmentActionSheet.tsx`, `Button`, `pricing/page.tsx`, `@prisma/client`, `EmailConnectionTab.tsx`, `ConversationDetailSheet.tsx`, `AgentDetailAgentTab.tsx`, `brand.ts`, `server/index.ts`, `[toolName]/route.ts`, `agents.ts`, `logServerError`, `package.json`, `AgentStackedCard.tsx`, `useRouter`, `avatars.tsx`, `repull/connect.ts`, `processMessage`, `KnowledgeBaseClient.tsx`, `AgentDetailTabs.tsx`, `shopify.ts`, `repull/inbound.ts`, `dependencies`, `useChat.ts`, `updateAgentDeployment`, `web-chat-access.ts`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `health-check.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `components.json`, `NewAgentWizard.tsx`, `InboxClient.tsx`, `retention.ts`, `migrate-suggested-messages.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `agent-chat-handler.ts`, `book-appointment-action.ts`, `logServerWarning`, `deploy-catalog.ts`, `actions/knowledge.ts`, `with`, `sms/service.ts`, `widget-session-access.ts`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `AgentLifecycleClient.tsx`, `channels.ts`, `api-config.ts`, `HeroVoiceSpheres.tsx`, `shopify/context.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.07507002801120448 - nodes in this community are weakly interconnected._
- **Why does `react` connect `AppIcon` to `KnowledgeBaseClient.tsx`, `agent-tests.ts`, `ChatTimeSlotPicker.tsx`, `BookAppointmentActionSheet.tsx`, `Button`, `pricing/page.tsx`, `calendly/client.ts`, `ChatWidgetSettingRow`, `@prisma/client`, `AgentDetailAgentTab.tsx`, `cn`, `EmailConnectionTab.tsx`, `DeployApiManage.tsx`, `ConversationDetailSheet.tsx`, `seed-product-assistant.ts`, `DashboardClient.tsx`, `cn`, `agents.ts`, `DeployHelpPageManage.tsx`, `package.json`, `collect-leads-action.ts`, `useRouter`, `avatars.tsx`, `KnowledgeBaseClient.tsx`, `dependencies`, `tts.ts`, `AgentMoreActionsMenu.tsx`, `EscalationsActionSheet.tsx`, `DeployChatWidgetManage.tsx`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `ChatWidgetFloating.tsx`, `ThreeWaysSection.tsx`, `hostaway.ts`, `twilio/client.ts`, `components.json`, `web-chat-config.ts`, `NewAgentWizard.tsx`, `InboxClient.tsx`, `ActionSheetShell.tsx`, `shopify/callback/route.ts`, `with`, `AgentDetailAnalyticsTab.tsx`, `CustomFormActionSheet.tsx`, `verify-ai-visibility.mjs`, `SuggestedMessagesActionSheet.tsx`, `api-config.ts`, `useChat.ts`, `HeroVoiceSpheres.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.09117475160724722 - nodes in this community are weakly interconnected._