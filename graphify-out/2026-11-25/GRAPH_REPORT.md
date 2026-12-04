# Graph Report - Anselio  (2026-11-25)

## Corpus Check
- 744 files · ~332,749 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4217 nodes · 13415 edges · 181 communities (159 shown, 22 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75c8ed85`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- InboxClient.tsx
- next-intl
- cn
- BookAppointmentActionSheet.tsx
- AppIcon
- HelpCenterChat.tsx
- calendly/client.ts
- ChatWidgetSettingRow
- web-chat-config.ts
- AgentDetailAgentTab.tsx
- email-inbound-addresses.ts
- registry.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- sync-agent.ts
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
- llms-files.ts
- AgentDetailTabs.tsx
- gmail-connection.ts
- repull/connect.ts
- package.json
- escalation-handler.ts
- shopify/tools.ts
- KnowledgeBaseClient.tsx
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- dependencies
- custom-form-action.ts
- process-message.ts
- tts.ts
- loadDeployAgent
- useChat.ts
- AgentMoreActionsMenu.tsx
- AgentDetailDeployTab.tsx
- updateAgentDeployment
- loadDeployAgent
- web-chat-access.ts
- CollectLeadsActionSheet.tsx
- DeployChatWidgetManage.tsx
- book-appointment-action.ts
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
- utils.ts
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
- list-org-leads.ts
- vitest
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- BentoShowcase.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- wizard-types.ts
- book-appointment-action.ts
- sessions.ts
- escalation-action.ts
- health-check.ts
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- deploy-catalog.ts
- actions/knowledge.ts
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- booking-block.ts
- save-lead.ts
- webhook-payload.ts
- DeployWhatsAppManage.tsx
- widget-session-access.ts
- zernio/inbound.ts
- pbxme/client.ts
- sendEmail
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
- observability.ts
- useChat.ts
- HeroVoiceSpheres.tsx
- DeployPhoneManage.tsx
- agent-detail-types.ts
- zernio/inbound.ts
- HostawayDeployPage.tsx
- webhook-config.ts
- agent-tests.ts
- ChatVisual.tsx
- escalation-service.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- DeployEmailManage.tsx
- chart.tsx
- InstagramConfigTabs.tsx
- AgentLifecycle.tsx
- EscalationTrigger
- stats-bold.tsx
- whatsapp-config.ts
- pipeline.ts
- oauth-state.ts
- stats-bold.tsx
- AgentDetailAnalyticsTab.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- DashboardRouteLayout.tsx
- summarize-session.ts
- @hugeicons/react
- push/route.ts
- @radix-ui/react-popover
- CustomButtonsEditor
- zernio/route.ts
- pipeline.ts
- diagnostics.ts
- detect-currency.ts
- widget-embed-snippets.ts
- @clerk/localizations
- dotenv
- @radix-ui/react-label
- @radix-ui/react-switch

## God Nodes (most connected - your core abstractions)
1. `cn()` - 329 edges
2. `AppIcon()` - 212 edges
3. `next-intl` - 167 edges
4. `react` - 149 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 107 edges
8. `logServerWarning()` - 102 edges
9. `Link` - 97 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `handlePhoneToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/agents.ts
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardFooter` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardTitle` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`

## Communities (181 total, 22 thin omitted)

### Community 0 - "InboxClient.tsx"
Cohesion: 0.06
Nodes (58): InboxPage(), ReservationsPage(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon() (+50 more)

### Community 1 - "next-intl"
Cohesion: 0.06
Nodes (60): ContactSalesPage(), SIDEBAR_FEATURES, AgentDetailError(), AgentNotFound(), AgentTemplatesPage(), TemplatesClient(), AnalyticsPage(), AgentVisibilityPillProps (+52 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (66): HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), Bubble() (+58 more)

### Community 3 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.10
Nodes (33): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleDisconnect(), handleSave() (+25 more)

### Community 4 - "AppIcon"
Cohesion: 0.05
Nodes (70): CompleteStep(), CompleteStepProps, AgentsPage(), ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, actionSheetInputClass (+62 more)

### Community 5 - "HelpCenterChat.tsx"
Cohesion: 0.07
Nodes (30): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+22 more)

### Community 6 - "calendly/client.ts"
Cohesion: 0.09
Nodes (48): PhoneDiagnosticsCard(), CARRIER_USSD, LastMode, PhoneNumbersTab(), PhoneNumbersTabProps, connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2() (+40 more)

### Community 7 - "ChatWidgetSettingRow"
Cohesion: 0.07
Nodes (53): BillingPage(), buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton() (+45 more)

### Community 8 - "web-chat-config.ts"
Cohesion: 0.07
Nodes (51): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetContentTab() (+43 more)

### Community 9 - "AgentDetailAgentTab.tsx"
Cohesion: 0.11
Nodes (26): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save(), AgentDetailSecurityTabProps (+18 more)

### Community 10 - "email-inbound-addresses.ts"
Cohesion: 0.21
Nodes (11): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+3 more)

### Community 11 - "registry.ts"
Cohesion: 0.07
Nodes (37): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+29 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.11
Nodes (27): ActionSheetShell(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary() (+19 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.16
Nodes (19): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+11 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.09
Nodes (28): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS (+20 more)

### Community 15 - "sync-agent.ts"
Cohesion: 0.10
Nodes (37): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AgentGuardrailSettings, buildGuardrailPromptSection(), AssemblyAiAgentPayload (+29 more)

### Community 16 - "AgentDetailAgentTab.tsx"
Cohesion: 0.12
Nodes (31): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+23 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (56): NewAgentPage(), ensureOrgDocsLoaded(), AgentAppointmentListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, CreateAgentFromOnboardingInput (+48 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.13
Nodes (21): GET(), GET(), GET(), actionsRedirect(), GET(), actionsRedirect(), GET(), GET() (+13 more)

### Community 19 - "server/index.ts"
Cohesion: 0.33
Nodes (3): app, handle, PORT

### Community 20 - "language-router.ts"
Cohesion: 0.16
Nodes (18): prependRecordingConsent(), recordingConsentLine(), getToolDefinitionsForAgent(), getHandoffPhoneNumber(), vapiDialedIdentities(), buildMinutesExhaustedMessage(), buildMinutesNudge(), handleAssistantRequest() (+10 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.10
Nodes (37): GET(), GET(), calendlyFetch(), getCalendlyUserMe(), getValidCalendlyAccessToken(), listCalendlyEventTypes(), buildCalendlyAuthUrl(), CalendlyTokenResponse (+29 more)

### Community 22 - "agents.ts"
Cohesion: 0.12
Nodes (21): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+13 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.17
Nodes (18): DeployHelpPagePage(), HelpPageFrameProps, HelpPagePreviewFrame(), DeployHelpPageManage(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload() (+10 more)

### Community 25 - "logServerError"
Cohesion: 0.14
Nodes (20): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize (+12 more)

### Community 26 - "package.json"
Cohesion: 0.06
Nodes (32): class-variance-authority@^0.7.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-slot@^1.2.4, @radix-ui/react-tooltip@^1.2.8, react-markdown@^10.1.0 (+24 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "llms-files.ts"
Cohesion: 0.15
Nodes (17): GET(), revalidate, GET(), revalidate, ANSELIO_FACT_SHEET, ANSELIO_FACTS, ANSELIO_PAGES, ANSELIO_PLANS (+9 more)

### Community 30 - "AgentDetailTabs.tsx"
Cohesion: 0.12
Nodes (26): AgentDetailPage(), buildSuggestedMessagesActionDraft(), draftsEqual(), SuggestedMessagesActionDraft, SuggestedMessagesActionSheet(), handleSave(), SuggestedMessagesActionSheetProps, agentDetailInclude (+18 more)

### Community 31 - "gmail-connection.ts"
Cohesion: 0.17
Nodes (16): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions(), revalidateEmailDeploy() (+8 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (28): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+20 more)

### Community 33 - "package.json"
Cohesion: 0.12
Nodes (34): register(), bindPhoneNumberAgent(), importPhoneNumber(), ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy, getAssemblyAiSipStrategy() (+26 more)

### Community 34 - "escalation-handler.ts"
Cohesion: 0.21
Nodes (12): EscalationDecision, getToolHandler(), ESCALATABLE_STATUSES, runVoiceEscalation(), VapiTranscriptMessage, handleToolCalls(), VapiToolCall, VapiToolCallsMessage (+4 more)

### Community 35 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (31): getShopifySessionStore(), fetchCustomerEmail(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts() (+23 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (25): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+17 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.17
Nodes (24): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+16 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.18
Nodes (10): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES (+2 more)

### Community 40 - "shopify.ts"
Cohesion: 0.15
Nodes (29): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+21 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (24): getApiKey(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage(), handleRepullInbound() (+16 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, geist@^1.7.2, googleapis@^172.0.0, @hugeicons/core-free-icons@^4.1.2, next@^14.2.32 (+32 more)

### Community 43 - "custom-form-action.ts"
Cohesion: 0.09
Nodes (31): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreview() (+23 more)

### Community 44 - "process-message.ts"
Cohesion: 0.12
Nodes (26): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+18 more)

### Community 45 - "tts.ts"
Cohesion: 0.11
Nodes (24): ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps() (+16 more)

### Community 46 - "loadDeployAgent"
Cohesion: 0.10
Nodes (27): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+19 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "AgentMoreActionsMenu.tsx"
Cohesion: 0.08
Nodes (37): AddDocumentMenuContent(), DocRowActions(), handleDetach(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu() (+29 more)

### Community 49 - "AgentDetailDeployTab.tsx"
Cohesion: 0.13
Nodes (23): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion() (+15 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.11
Nodes (22): DeployApiPage(), DeployChatWidgetPage(), DeployInstagramPage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), DeployInstagramManage(), handleInstagramToggle() (+14 more)

### Community 52 - "web-chat-access.ts"
Cohesion: 0.13
Nodes (27): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, POST() (+19 more)

### Community 53 - "CollectLeadsActionSheet.tsx"
Cohesion: 0.13
Nodes (25): ActionSheetList(), ActionSheetListItem(), buildCollectLeadsActionDraft(), CollectLeadsActionDraft, draftsEqual(), CollectLeadsActionSheet(), handleSave(), CollectLeadsActionSheetProps (+17 more)

### Community 54 - "DeployChatWidgetManage.tsx"
Cohesion: 0.07
Nodes (36): ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiResponse, ApiTryPanel() (+28 more)

### Community 55 - "book-appointment-action.ts"
Cohesion: 0.14
Nodes (21): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+13 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "DeployWhatsAppManage.tsx"
Cohesion: 0.17
Nodes (19): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+11 more)

### Community 59 - "zernio.ts"
Cohesion: 0.11
Nodes (25): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps, MessengerConfigTabId, MessengerConfigTabs() (+17 more)

### Community 60 - "health-check.ts"
Cohesion: 0.19
Nodes (21): processMessage(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "DeployMessengerManage.tsx"
Cohesion: 0.24
Nodes (9): Props, MessengerConfigTabId, MessengerManageHeader(), Props, Bubble(), MessengerPreviewPanel(), nowTime(), Props (+1 more)

### Community 63 - "repull/client.ts"
Cohesion: 0.10
Nodes (24): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+16 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.16
Nodes (25): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+17 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (30): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+22 more)

### Community 66 - "utils.ts"
Cohesion: 0.05
Nodes (42): StartStepProps, CustomButtonsEditorProps, ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), chatWidgetFieldInputClass, chatWidgetFieldTextareaClass, ChatWidgetSettingRow() (+34 more)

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
Cohesion: 0.10
Nodes (26): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+18 more)

### Community 72 - "components.json"
Cohesion: 0.14
Nodes (18): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+10 more)

### Community 73 - "suggested-messages-action.ts"
Cohesion: 0.16
Nodes (17): CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem() (+9 more)

### Community 74 - "assemblyai/tools.ts"
Cohesion: 0.24
Nodes (14): AssemblyAiHttpTool, dispatchAssemblyAiTool(), resolveLiveCallContext(), assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp() (+6 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.07
Nodes (26): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+18 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.20
Nodes (16): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+8 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 79 - "vitest"
Cohesion: 0.23
Nodes (10): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), formatInTimeZone() (+2 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.12
Nodes (22): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+14 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.19
Nodes (17): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+9 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "BentoShowcase.tsx"
Cohesion: 0.27
Nodes (9): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+1 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.09
Nodes (33): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle() (+25 more)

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
Cohesion: 0.16
Nodes (13): LiveMonitorPage(), scheduleRefetch(), ConversationDetail, ConversationTicketSummary, DashboardStats, getConversationDetail(), getLiveSessions(), getSessionMessages() (+5 more)

### Community 89 - "escalation-action.ts"
Cohesion: 0.24
Nodes (12): applyEscalation(), DEFAULT_ESCALATION_CUSTOMER_MESSAGE, DEFAULT_TRIGGERS, EscalationActionConfig, parseEscalationActionConfig(), parseTicketPriority(), parseTriggers(), resolveCustomerEscalationMessage() (+4 more)

### Community 90 - "health-check.ts"
Cohesion: 0.31
Nodes (9): GET(), FAILURE_WINDOW_DAYS, findLineForAgent(), loadLineContext(), notifyLineState(), opsEmail(), recordLineHealth(), runPhoneHealthCheck() (+1 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.11
Nodes (24): handleConnect(), mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, existingProfileIdFromError(), getOrCreateZernioProfile(), initiateZernioOAuth() (+16 more)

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
Nodes (30): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleApiToggle(), handleWebChatToggle() (+22 more)

### Community 97 - "actions/knowledge.ts"
Cohesion: 0.07
Nodes (47): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), DocActionsSelect(), handleDelete(), onSubmit(), onSubmit() (+39 more)

### Community 98 - "with"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.18
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.17
Nodes (16): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+8 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.18
Nodes (20): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+12 more)

### Community 102 - "booking-block.ts"
Cohesion: 0.14
Nodes (36): handleBookAppointment(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), createGoogleCalendarClient() (+28 more)

### Community 103 - "save-lead.ts"
Cohesion: 0.07
Nodes (39): formSubmitSchema, POST(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+31 more)

### Community 104 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 106 - "widget-session-access.ts"
Cohesion: 0.17
Nodes (12): POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload (+4 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.13
Nodes (29): deliverAlert(), recordDelivery(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), ZernioWhatsAppFlowMessage (+21 more)

### Community 108 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (18): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+10 more)

### Community 109 - "sendEmail"
Cohesion: 0.22
Nodes (7): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail()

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
Cohesion: 0.16
Nodes (14): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+6 more)

### Community 114 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "useRouter"
Cohesion: 0.13
Nodes (29): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, ActionSheetListProps, ActionSheetSection(), ActionSheetSectionProps (+21 more)

### Community 117 - "middleware.ts"
Cohesion: 0.10
Nodes (23): PRIVATE_PATHS, PRIVATE_SEGMENTS, defaultLocale, Locale, locales, routing, BRAND_URL, AI_AGENTS (+15 more)

### Community 118 - "channels.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "observability.ts"
Cohesion: 0.29
Nodes (10): maskKeypadEntries(), maybeRedactPii(), redactPii(), isFailureReason(), handleVapiTranscriptEscalation(), EndOfCallReportMessage, handleEndOfCallReport(), logVapiEvent() (+2 more)

### Community 121 - "useChat.ts"
Cohesion: 0.12
Nodes (20): renderTranscript(), blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput (+12 more)

### Community 122 - "HeroVoiceSpheres.tsx"
Cohesion: 0.09
Nodes (19): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), ChatTypewriterQuestion(), ChatTypewriterQuestionProps (+11 more)

### Community 123 - "DeployPhoneManage.tsx"
Cohesion: 0.21
Nodes (14): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+6 more)

### Community 124 - "agent-detail-types.ts"
Cohesion: 0.40
Nodes (9): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+1 more)

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.49
Nodes (8): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin()

### Community 127 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 128 - "agent-tests.ts"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 130 - "escalation-service.ts"
Cohesion: 0.23
Nodes (12): checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), evaluateEscalation(), extractEmailFromText(), FRUSTRATION_KEYWORDS (+4 more)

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
Cohesion: 0.14
Nodes (19): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+11 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.19
Nodes (20): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+12 more)

### Community 140 - "chart.tsx"
Cohesion: 0.20
Nodes (10): ChartConfig, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent, ChartStyle(), ChartTooltipContentProps, LegendPayloadItem (+2 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 142 - "AgentLifecycle.tsx"
Cohesion: 0.17
Nodes (7): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 143 - "EscalationTrigger"
Cohesion: 0.24
Nodes (9): buildTriggerLabels(), EscalationTrigger, AI_FAILURE, NEGATIVE_SENTIMENT, UNSUPPORTED_REQUEST, USER_REQUESTED, EscalationTriggersConfig, resolveEscalationTriggers() (+1 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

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

### Community 149 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.31
Nodes (6): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, AgentAnalytics, getAgentAnalytics()

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "DashboardRouteLayout.tsx"
Cohesion: 0.31
Nodes (8): DashboardLayout(), metadata, DashboardRouteLayout(), FULLSCREEN_DASHBOARD_PATHS, isAgentDetailRoute(), DeferredProductAssistantWidget(), ProductAssistantWidget, SidebarProvider

### Community 160 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 161 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 162 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 164 - "CustomButtonsEditor"
Cohesion: 0.40
Nodes (4): CustomButtonsEditor(), addButton(), updateButton(), emptyButton()

### Community 166 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 167 - "diagnostics.ts"
Cohesion: 0.24
Nodes (8): PhoneDiagnosticsCardProps, STATUS_ROW, APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem, PhoneDiagnosticStatus

### Community 176 - "widget-embed-snippets.ts"
Cohesion: 0.60
Nodes (4): buildWidgetEmbedSnippet(), buildWidgetFloatingSnippet(), buildWidgetIframeSnippet(), WidgetEmbedSnippetKind

## Knowledge Gaps
- **6 isolated node(s):** `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1124 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getOrgPrismaId` to `InboxClient.tsx`, `next-intl`, `BookAppointmentActionSheet.tsx`, `HelpCenterChat.tsx`, `@prisma/client`, `email-inbound-addresses.ts`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `sync-agent.ts`, `AgentDetailAgentTab.tsx`, `brand.ts`, `server/index.ts`, `agents.ts`, `logServerError`, `package.json`, `DashboardRouteLayout.tsx`, `AgentDetailTabs.tsx`, `gmail-connection.ts`, `repull/connect.ts`, `push/route.ts`, `KnowledgeBaseClient.tsx`, `zernio/route.ts`, `AnselioLogo.tsx`, `shopify.ts`, `detect-currency.ts`, `dependencies`, `useChat.ts`, `updateAgentDeployment`, `loadDeployAgent`, `web-chat-access.ts`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `utils.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `components.json`, `NewAgentWizard.tsx`, `migrate-suggested-messages.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `agent-chat-handler.ts`, `book-appointment-action.ts`, `health-check.ts`, `zernio/client.ts`, `deploy-catalog.ts`, `actions/knowledge.ts`, `with`, `save-lead.ts`, `widget-session-access.ts`, `sendEmail`, `seed.ts`, `verify-ai-visibility.mjs`, `middleware.ts`, `channels.ts`, `api-config.ts`, `HeroVoiceSpheres.tsx`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `InboxClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.061052631578947365 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `actions/knowledge.ts` to `next-intl`, `AppIcon`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `web-chat-config.ts`, `AgentDetailAgentTab.tsx`, `email-inbound-addresses.ts`, `registry.ts`, `ChatWidgetSettingRow`, `model-registry.ts`, `create-reservation-request.ts`, `DeployEmailManage.tsx`, `brand.ts`, `getOrgPrismaId`, `calendar/connect.ts`, `package.json`, `AgentDetailTabs.tsx`, `gmail-connection.ts`, `repull/connect.ts`, `shopify/tools.ts`, `pipeline.ts`, `AgentDetailTabs.tsx`, `diagnostics.ts`, `repull/inbound.ts`, `dependencies`, `custom-form-action.ts`, `process-message.ts`, `loadDeployAgent`, `AgentMoreActionsMenu.tsx`, `AgentDetailDeployTab.tsx`, `web-chat-access.ts`, `CollectLeadsActionSheet.tsx`, `DeployChatWidgetManage.tsx`, `book-appointment-action.ts`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `AgentDetailAgentTab.tsx`, `hostaway.ts`, `inbound/route.ts`, `suggested-messages-action.ts`, `NewAgentWizard.tsx`, `repull/context.ts`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `wizard-types.ts`, `book-appointment-action.ts`, `sessions.ts`, `escalation-action.ts`, `health-check.ts`, `deploy-catalog.ts`, `save-lead.ts`, `widget-session-access.ts`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `useRouter`, `channels.ts`, `observability.ts`, `useChat.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.06095903708017861 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `agent-tests.ts`, `next-intl`, `InboxClient.tsx`, `BookAppointmentActionSheet.tsx`, `AppIcon`, `HelpCenterChat.tsx`, `web-chat-config.ts`, `AgentDetailAgentTab.tsx`, `ConversationDetailSheet.tsx`, `chart.tsx`, `AgentDetailAgentTab.tsx`, `stats-bold.tsx`, `AgentDetailAnalyticsTab.tsx`, `agents.ts`, `logServerError`, `DashboardRouteLayout.tsx`, `CustomButtonsEditor`, `AnselioLogo.tsx`, `tts.ts`, `AgentMoreActionsMenu.tsx`, `CollectLeadsActionSheet.tsx`, `DeployChatWidgetManage.tsx`, `DeployWhatsAppManage.tsx`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `utils.ts`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `components.json`, `NewAgentWizard.tsx`, `compilerOptions`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `verify-ai-visibility.mjs`, `useRouter`, `api-config.ts`, `useChat.ts`, `HeroVoiceSpheres.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05575426046707343 - nodes in this community are weakly interconnected._