# Graph Report - Vocally  (2026-11-21)

## Corpus Check
- 727 files · ~325,079 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4119 nodes · 13156 edges · 167 communities (150 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2fb2fd64`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useRouter
- AppIcon
- cn
- react
- Button
- pricing/page.tsx
- calendly/client.ts
- ChatWidgetSettingRow
- DashboardClient.tsx
- AgentDetailAgentTab.tsx
- sessions.ts
- registry.ts
- ConversationDetailSheet.tsx
- @prisma/client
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
- parseWebChatConfig
- logServerError
- package.json
- collect-leads-action.ts
- actions/knowledge.ts
- AgentStackedCard.tsx
- updateAgentDeployment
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
- AgentDetailShell.tsx
- AgentDetailDeployTab.tsx
- updateAgentDeployment
- list-available-slots.ts
- web-chat-access.ts
- devDependencies
- WordPressSetupTab.tsx
- vitest
- hostaway/client.ts
- DeployEmailManage.tsx
- DeployWhatsAppManage
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- gmail/inbound.ts
- repull/client.ts
- localizedPageMetadata
- repull.ts
- ChatWidgetFloating.tsx
- ThreeWaysSection.tsx
- hostaway.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- suggested-messages-action.ts
- assemblyai/tools.ts
- NewAgentWizard.tsx
- MockCard
- repull/context.ts
- HelpPageShell.tsx
- next
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- BentoShowcase.tsx
- DeployChatWidgetManage.tsx
- whatsapp/connect.ts
- session-handler.ts
- book-appointment-action.ts
- ThreeWaysSection.tsx
- getAppOrigin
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
- run-question.ts
- AgentDetailAnalyticsTab.tsx
- booking-block.ts
- sms/service.ts
- webhook-payload.ts
- DeployWhatsAppManage.tsx
- widget-session-access.ts
- scripts
- store-service.ts
- sessions.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- AgentDetailAnalyticsTab.tsx
- signature.ts
- tabs.tsx
- AgentLifecycleClient.tsx
- channels.ts
- api-config.ts
- robots.ts
- ui-blocks.ts
- RepullDeployPage
- middleware.ts
- assemblyai/tools.ts
- zernio/inbound.ts
- HostawayDeployPage.tsx
- webhook-config.ts
- agent-tests.ts
- ChatVisual.tsx
- ChatTimeSlotPicker.tsx
- audit-dashboard-i18n.mjs
- form-ui.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- TemplateStackedCard.tsx
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- build-wordpress-plugin.mjs
- DeployApiManage
- InstagramConfigTabs.tsx
- AgentLifecycle.tsx
- show-custom-form.ts
- callLLM
- whatsapp-config.ts
- pipeline.ts
- list-org-leads.test.ts
- stats-bold.tsx
- @radix-ui/react-checkbox
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- @radix-ui/react-label
- date-fns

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
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleEmailToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployEmailManage.tsx → lib/actions/agents.ts
- `handlePhoneToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/agents.ts
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts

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

## Communities (167 total, 17 thin omitted)

### Community 0 - "useRouter"
Cohesion: 0.04
Nodes (98): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), AttachedDocRow, DocRowActions(), FilesDialog(), formatRowDate(), ModalHeader(), OrgDocRow (+90 more)

### Community 1 - "AppIcon"
Cohesion: 0.04
Nodes (83): AgentDetailError(), AgentNotFound(), StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage(), TemplatesClient(), ApiConfigTabId (+75 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (73): ActionCatalogCard(), ActionCatalogCardProps, ActionCatalogIcon(), Bubble(), PreviewViewport, WhatsAppDmPreviewPanel(), WhatsAppDmPreviewPanelProps, ESCALATION_LOGOS (+65 more)

### Community 3 - "react"
Cohesion: 0.04
Nodes (121): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+113 more)

### Community 4 - "Button"
Cohesion: 0.05
Nodes (52): AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps (+44 more)

### Community 5 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (39): ChatCustomButtonsRow(), ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout, ChatSuggestionPillsProps (+31 more)

### Community 6 - "calendly/client.ts"
Cohesion: 0.07
Nodes (63): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+55 more)

### Community 7 - "ChatWidgetSettingRow"
Cohesion: 0.07
Nodes (53): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+45 more)

### Community 8 - "DashboardClient.tsx"
Cohesion: 0.11
Nodes (26): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+18 more)

### Community 9 - "AgentDetailAgentTab.tsx"
Cohesion: 0.06
Nodes (59): AgentDetailAgentTab(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur() (+51 more)

### Community 10 - "sessions.ts"
Cohesion: 0.15
Nodes (16): AnalyticsPage(), InboxPage(), LiveMonitorPage(), scheduleRefetch(), scheduleRefetch(), AgentAnalytics, ConversationTicketSummary, getDashboardStats() (+8 more)

### Community 11 - "registry.ts"
Cohesion: 0.09
Nodes (31): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT, REQUEST_SECURE_INPUT (+23 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (25): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+17 more)

### Community 13 - "@prisma/client"
Cohesion: 0.05
Nodes (58): chatRequestSchema, POST(), saveLlm(), updateAgentLlmSettings(), maybeRedactPii(), redactPii(), DEFAULT_LLM_MODEL, isKnownLlmModelId() (+50 more)

### Community 14 - "book-appointment-action.ts"
Cohesion: 0.21
Nodes (14): BookAppointmentActionDraft, BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE, DEFAULT_DURATION_MINUTES, DEFAULT_MAX_DAYS_AHEAD, DEFAULT_SLOT_INTERVAL_MINUTES (+6 more)

### Community 15 - "about/page.tsx"
Cohesion: 0.09
Nodes (40): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings (+32 more)

### Community 16 - "AgentDetailAgentTab.tsx"
Cohesion: 0.11
Nodes (32): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+24 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (47): NewAgentPage(), agentDetailInclude, ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow (+39 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.08
Nodes (48): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+40 more)

### Community 19 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 20 - "language-router.ts"
Cohesion: 0.14
Nodes (23): executeOneTool(), executeToolCalls(), getToolDefinitionsForAgent(), getToolHandler(), dispatchAssemblyAiTool(), loadCalendarConnection(), resolveBookAppointmentAction(), vapiDialedIdentities() (+15 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.12
Nodes (33): calendlyFetch(), getCalendlyUserMe(), buildCalendlyAuthUrl(), CalendlyTokenResponse, encryptCalendlyToken(), exchangeCalendlyCode(), getCalendlyOAuthRedirectUri(), getClientId() (+25 more)

### Community 22 - "agents.ts"
Cohesion: 0.10
Nodes (22): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), FaqItem, FaqList() (+14 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "parseWebChatConfig"
Cohesion: 0.16
Nodes (21): DeployHelpPagePage(), DeployHelpPageManage(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft, HelpPageConfigTabId (+13 more)

### Community 25 - "logServerError"
Cohesion: 0.14
Nodes (25): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, ChatCustomButtonsRowProps, loadPublicWidgetPageData(), PublicWidgetPageData (+17 more)

### Community 26 - "package.json"
Cohesion: 0.06
Nodes (32): @clerk/localizations@^4.12.0, clsx@^2.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, geist@^1.7.2, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-separator@^1.1.8, react-markdown@^10.1.0 (+24 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.10
Nodes (31): decryptCalendlyToken(), decryptToken(), applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh() (+23 more)

### Community 29 - "AgentStackedCard.tsx"
Cohesion: 0.09
Nodes (38): GET(), revalidate, GET(), revalidate, LocaleLayout(), Locale, locales, formatToolDefinitions() (+30 more)

### Community 30 - "updateAgentDeployment"
Cohesion: 0.20
Nodes (16): AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), handleHelpPageToggle(), ChatWidgetHeroPreview() (+8 more)

### Community 31 - "avatars.tsx"
Cohesion: 0.10
Nodes (38): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload() (+30 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.12
Nodes (27): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+19 more)

### Community 33 - "package.json"
Cohesion: 0.11
Nodes (32): register(), bindPhoneNumberAgent(), importPhoneNumber(), ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy, getAssemblyAiSipStrategy() (+24 more)

### Community 34 - "processMessage"
Cohesion: 0.08
Nodes (41): applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), EscalationDecision (+33 more)

### Community 35 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (29): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder (+21 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (25): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+17 more)

### Community 37 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.16
Nodes (25): parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+17 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.18
Nodes (10): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES (+2 more)

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (31): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+23 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.13
Nodes (26): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound() (+18 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, framer-motion@^12.38.0, googleapis@^172.0.0, lucide-react@^1.43.0, next@^14.2.32, next-intl@^4.13.1 (+31 more)

### Community 43 - "custom-form-action.ts"
Cohesion: 0.14
Nodes (17): CUSTOM_FORM_FIELD_TYPES, CustomFormActionConfig, MAX_FORM_DESCRIPTION, MAX_FORM_FIELD_LABEL, MAX_FORM_FIELD_PLACEHOLDER, MAX_FORM_FIELD_VALUE, MAX_FORM_SUBMIT_LABEL, MAX_FORM_TITLE (+9 more)

### Community 44 - "parseWebChatConfig"
Cohesion: 0.13
Nodes (24): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+16 more)

### Community 45 - "tts.ts"
Cohesion: 0.10
Nodes (24): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+16 more)

### Community 46 - "loadDeployAgent"
Cohesion: 0.11
Nodes (29): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+21 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "AgentDetailShell.tsx"
Cohesion: 0.33
Nodes (9): AgentDetailPage(), AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl(), tabFromSearch(), AGENT_DETAIL_TAB_IDS, AgentDetailTabs() (+1 more)

### Community 49 - "AgentDetailDeployTab.tsx"
Cohesion: 0.25
Nodes (12): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge(), RetrievalResult (+4 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "list-available-slots.ts"
Cohesion: 0.31
Nodes (9): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots() (+1 more)

### Community 52 - "web-chat-access.ts"
Cohesion: 0.11
Nodes (30): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, CONVERSATION_RETENTION_DAYS (+22 more)

### Community 53 - "devDependencies"
Cohesion: 0.18
Nodes (12): DeployApiPage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), redirect, ensureAgentApiToken(), getAIAgentById(), loadDeployAgent() (+4 more)

### Community 54 - "WordPressSetupTab.tsx"
Cohesion: 0.10
Nodes (25): HelpPageEmbedSectionProps, messagesByLocale, useDeploySitesMessages(), WidgetEmbedFromAgentProps, WidgetEmbedSnippetSection(), WidgetEmbedSnippetSectionProps, WordPressConfigTabs(), WordPressConfigTabsProps (+17 more)

### Community 55 - "vitest"
Cohesion: 0.10
Nodes (30): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+22 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "DeployWhatsAppManage"
Cohesion: 0.39
Nodes (8): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), emptyAgentWhatsAppSettings(), getAgentWhatsAppSettings(), isZernioConfigured()

### Community 59 - "zernio.ts"
Cohesion: 0.05
Nodes (65): POST(), InstagramSetupTab(), InstagramSetupTabProps, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts() (+57 more)

### Community 60 - "health-check.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "gmail/inbound.ts"
Cohesion: 0.15
Nodes (18): DeployMessengerManage(), handleSave(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab() (+10 more)

### Community 63 - "repull/client.ts"
Cohesion: 0.11
Nodes (23): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+15 more)

### Community 64 - "localizedPageMetadata"
Cohesion: 0.24
Nodes (11): LanguagesStepProps, OPTIONS, AgentCardMetaFooterProps, LANGUAGE_FLAG, LANGUAGE_ORDER, CHANNEL_META, @prisma/client, ArabicFlag() (+3 more)

### Community 65 - "repull.ts"
Cohesion: 0.16
Nodes (23): DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings(), statusTone(), disconnectRepullAccount() (+15 more)

### Community 66 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (19): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+11 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "hostaway.ts"
Cohesion: 0.17
Nodes (20): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+12 more)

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
Cohesion: 0.11
Nodes (16): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogIconProps (+8 more)

### Community 73 - "suggested-messages-action.ts"
Cohesion: 0.16
Nodes (16): CustomButtonActionConfig, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem(), parseCustomButtonActionConfig() (+8 more)

### Community 74 - "assemblyai/tools.ts"
Cohesion: 0.38
Nodes (9): assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME, toJsonSchema() (+1 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (29): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CompleteStep(), CompleteStepProps (+21 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.24
Nodes (14): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+6 more)

### Community 78 - "HelpPageShell.tsx"
Cohesion: 0.19
Nodes (10): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), HelpPagePreviewPanel(), HelpPagePreviewPanelProps (+2 more)

### Community 79 - "next"
Cohesion: 0.10
Nodes (25): GET(), GET(), GET(), GET(), handleCalendarIdChange(), handleDisconnect(), updateAgentSecuritySettings(), AgentCalendarConnectionView (+17 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (17): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), encryptToken(), getKey(), newShopifyOAuthNonce() (+9 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (24): POST(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase() (+16 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "BentoShowcase.tsx"
Cohesion: 0.17
Nodes (10): BentoShowcase(), logos, clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries() (+2 more)

### Community 84 - "DeployChatWidgetManage.tsx"
Cohesion: 0.13
Nodes (25): DeployChatWidgetPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+17 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "session-handler.ts"
Cohesion: 0.15
Nodes (18): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+10 more)

### Community 87 - "book-appointment-action.ts"
Cohesion: 0.20
Nodes (14): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+6 more)

### Community 88 - "ThreeWaysSection.tsx"
Cohesion: 0.18
Nodes (13): DeployInstagramPage(), DeployInstagramManage(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+5 more)

### Community 89 - "getAppOrigin"
Cohesion: 0.21
Nodes (13): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, AgentFormConfig, extractFormContact(), formatCollectLeadLabel() (+5 more)

### Community 90 - "logServerWarning"
Cohesion: 0.10
Nodes (31): companySizeSchema, POST(), salesContactSchema, POST(), maskKeypadEntries(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey (+23 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.18
Nodes (18): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+10 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "compilerOptions"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "deploy-catalog.ts"
Cohesion: 0.21
Nodes (11): DeployStubPage(), DeployComingSoonPanel(), DeployComingSoonPanelProps, DeployStubManage(), DeployCatalogEntry, FEATURED_DEPLOYMENTS, getDeployCatalogEntry(), IMPLEMENTED_DEPLOYMENT_IDS (+3 more)

### Community 97 - "actions/knowledge.ts"
Cohesion: 0.11
Nodes (34): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit() (+26 more)

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "run-question.ts"
Cohesion: 0.23
Nodes (11): JUDGE_MODEL, AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext() (+3 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.23
Nodes (12): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, StatCard(), Card, CardContent, CardDescription (+4 more)

### Community 102 - "booking-block.ts"
Cohesion: 0.16
Nodes (32): handleBookAppointment(), handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), isExternalCalendarActive(), addMinutes() (+24 more)

### Community 103 - "sms/service.ts"
Cohesion: 0.14
Nodes (14): ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput, HandleFormSubmitResult, HandleFormSubmitSuccess, mockAgentFindFirst, mockFormSubmissionCreate (+6 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "widget-session-access.ts"
Cohesion: 0.24
Nodes (9): formSubmitSchema, POST(), POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess (+1 more)

### Community 107 - "scripts"
Cohesion: 0.15
Nodes (10): ShopifyStoreAuthFields, ShopifyTokenSet, __testing, policyBodyToPlainText(), ShopifyShopPolicy, buildShopifyPolicyContext(), hasUsableToken(), ShopifyInstallInput (+2 more)

### Community 108 - "store-service.ts"
Cohesion: 0.29
Nodes (7): CustomFormActionDraft, draftsEqual(), fieldsEqual(), newFieldId(), DEFAULT_FORM_TITLE, DEFAULT_SUBMIT_LABEL, MAX_FORM_FIELDS

### Community 109 - "sessions.ts"
Cohesion: 0.27
Nodes (8): fetchAndExtractText(), FetchedPage, fetchWithTimeout(), fetchSitemapUrls(), matchPattern(), parseSitemap(), cheerio@^1.2.0, cheerio

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "seed.ts"
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 113 - "verify-ai-visibility.mjs"
Cohesion: 0.22
Nodes (12): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+4 more)

### Community 114 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "tabs.tsx"
Cohesion: 0.22
Nodes (9): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), class-variance-authority@^0.7.1, @radix-ui/react-tabs@^1.1.13, class-variance-authority (+1 more)

### Community 117 - "AgentLifecycleClient.tsx"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "channels.ts"
Cohesion: 0.24
Nodes (10): load(), getWhatsappSettings(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG, defaultDay, parseWhatsappChannelConfig() (+2 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "robots.ts"
Cohesion: 0.17
Nodes (11): defaultLocale, routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute (+3 more)

### Community 121 - "ui-blocks.ts"
Cohesion: 0.22
Nodes (7): ChatMessagePayload, HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload, ChatTimeSlotDay, ChatUi

### Community 122 - "RepullDeployPage"
Cohesion: 0.60
Nodes (3): DeployAirbnbPage(), DeployBookingPage(), RepullDeployPage()

### Community 123 - "middleware.ts"
Cohesion: 0.24
Nodes (9): PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem (+1 more)

### Community 124 - "assemblyai/tools.ts"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.23
Nodes (14): POST(), PubSubEnvelope, getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri() (+6 more)

### Community 127 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 128 - "agent-tests.ts"
Cohesion: 0.24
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

### Community 132 - "form-ui.ts"
Cohesion: 0.33
Nodes (7): CustomFormPreviewProps, buildChatFormUi(), ChatFormFieldUi, ChatFormUi, toChatFormFieldUi(), CustomFormField, CustomFormFieldType

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "TemplateStackedCard.tsx"
Cohesion: 0.36
Nodes (7): AgentCardMetaFooter(), CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), TemplateAvatar(), TemplateStackedCard(), TemplateStackedCardProps

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "build-wordpress-plugin.mjs"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 140 - "DeployApiManage"
Cohesion: 0.20
Nodes (12): ApiTryPanel(), DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage (+4 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 142 - "AgentLifecycle.tsx"
Cohesion: 0.17
Nodes (7): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 143 - "show-custom-form.ts"
Cohesion: 0.36
Nodes (6): customFormRequestStore, handleShowCustomForm(), resolveFormUi(), buildFormUiPayload(), isCustomFormConfigured(), validateFormValues()

### Community 144 - "callLLM"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "whatsapp-config.ts"
Cohesion: 0.38
Nodes (4): e164PhoneSchema, formatWhatsappDisplay(), maskPhoneForDisplay(), WhatsAppReadinessInput

### Community 146 - "pipeline.ts"
Cohesion: 0.40
Nodes (4): build, env, crons, NODE_OPTIONS

### Community 147 - "list-org-leads.test.ts"
Cohesion: 0.33
Nodes (5): mockAgentFindMany, mockAgentLeadCount, mockAgentLeadFindMany, mockFormSubmissionCount, mockFormSubmissionFindMany

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

## Knowledge Gaps
- **6 isolated node(s):** `next/core-web-vitals`, `NODE_OPTIONS`, `USER_REQUESTED`, `AI_FAILURE`, `UNSUPPORTED_REQUEST` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1090 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `localizedPageMetadata` to `useRouter`, `AppIcon`, `react`, `[[...sign-in]]/page.tsx`, `ChatWidgetSettingRow`, `AgentDetailAgentTab.tsx`, `sessions.ts`, `registry.ts`, `build-wordpress-plugin.mjs`, `@prisma/client`, `DeployApiManage`, `book-appointment-action.ts`, `brand.ts`, `getOrgPrismaId`, `calendar/connect.ts`, `logServerError`, `package.json`, `avatars.tsx`, `repull/connect.ts`, `processMessage`, `shopify/tools.ts`, `wizard-types.ts`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `dependencies`, `custom-form-action.ts`, `parseWebChatConfig`, `loadDeployAgent`, `AgentDetailShell.tsx`, `AgentDetailDeployTab.tsx`, `web-chat-access.ts`, `vitest`, `DeployEmailManage.tsx`, `zernio.ts`, `hostaway.ts`, `inbound/route.ts`, `suggested-messages-action.ts`, `NewAgentWizard.tsx`, `repull/context.ts`, `gmail-connection.ts`, `DeployChatWidgetManage.tsx`, `session-handler.ts`, `book-appointment-action.ts`, `ThreeWaysSection.tsx`, `getAppOrigin`, `logServerWarning`, `deploy-catalog.ts`, `actions/knowledge.ts`, `sms/service.ts`, `scripts`, `AgentDetailSecurityTab`, `channels.ts`, `ui-blocks.ts`, `middleware.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals`, `NODE_OPTIONS`, `USER_REQUESTED` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `useRouter` be split into smaller, more focused modules?**
  _Cohesion score 0.03795824592947757 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `useRouter`, `AppIcon`, `cn`, `react`, `pricing/page.tsx`, `AgentDetailAgentTab.tsx`, `sessions.ts`, `ConversationDetailSheet.tsx`, `@prisma/client`, `about/page.tsx`, `brand.ts`, `getOrgPrismaId`, `server/index.ts`, `agents.ts`, `logServerError`, `package.json`, `AgentStackedCard.tsx`, `avatars.tsx`, `repull/connect.ts`, `KnowledgeBaseClient.tsx`, `AnselioLogo.tsx`, `shopify.ts`, `dependencies`, `useChat.ts`, `AgentDetailShell.tsx`, `updateAgentDeployment`, `web-chat-access.ts`, `devDependencies`, `zernio.ts`, `gmail/inbound.ts`, `localizedPageMetadata`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `components.json`, `NewAgentWizard.tsx`, `migrate-suggested-messages.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `BentoShowcase.tsx`, `book-appointment-action.ts`, `logServerWarning`, `deploy-catalog.ts`, `actions/knowledge.ts`, `with`, `widget-session-access.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `AgentLifecycleClient.tsx`, `channels.ts`, `api-config.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.04175720358998583 - nodes in this community are weakly interconnected._
- **Why does `react` connect `AppIcon` to `useRouter`, `agent-tests.ts`, `ChatTimeSlotPicker.tsx`, `react`, `Button`, `pricing/page.tsx`, `calendly/client.ts`, `ChatWidgetSettingRow`, `cn`, `AgentDetailAgentTab.tsx`, `DashboardClient.tsx`, `seed-product-assistant.ts`, `ConversationDetailSheet.tsx`, `AgentDetailAgentTab.tsx`, `agents.ts`, `parseWebChatConfig`, `package.json`, `collect-leads-action.ts`, `updateAgentDeployment`, `avatars.tsx`, `KnowledgeBaseClient.tsx`, `shopify.ts`, `dependencies`, `tts.ts`, `AgentDetailShell.tsx`, `WordPressSetupTab.tsx`, `zernio.ts`, `gmail/inbound.ts`, `localizedPageMetadata`, `ChatWidgetFloating.tsx`, `ThreeWaysSection.tsx`, `hostaway.ts`, `twilio/client.ts`, `NewAgentWizard.tsx`, `HelpPageShell.tsx`, `DeployChatWidgetManage.tsx`, `ThreeWaysSection.tsx`, `getAppOrigin`, `shopify/callback/route.ts`, `with`, `AgentDetailAnalyticsTab.tsx`, `verify-ai-visibility.mjs`, `tabs.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05765271105010295 - nodes in this community are weakly interconnected._