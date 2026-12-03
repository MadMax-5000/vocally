# Graph Report - Vocally  (2026-12-03)

## Corpus Check
- 757 files · ~348,844 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4280 nodes · 13621 edges · 186 communities (163 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0cabb334`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- next-intl
- cn
- vitest
- LiveMonitorClient.tsx
- ChatWidget.tsx
- phone-connection.ts
- pricing/page.tsx
- DeployWordPressManage.tsx
- AppIcon
- KnowledgeBaseClient.tsx
- shopify/tools.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- about/page.tsx
- brand.ts
- getOrgPrismaId
- logServerError
- pipeline.ts
- calendar/connect.ts
- [locale]/page.tsx
- dependencies
- DeployHelpPageManage.tsx
- DeployChatWidgetManage.tsx
- ChatFloating.tsx
- collect-leads-action.ts
- auth.ts
- brand.ts
- vitest
- BookAppointmentActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- ChatWidgetFloating.tsx
- useChat.ts
- metadata.ts
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- dependencies
- vector-store.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- calendar/service.ts
- useChat.ts
- AgentStackedCard.tsx
- process-message.ts
- updateAgentDeployment
- loadDeployAgent
- parseWebChatConfig
- vitest
- pricing/page.tsx
- pbxme/client.ts
- hostaway/client.ts
- DeployEmailManage.tsx
- DeployWhatsAppManage.tsx
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- DeployMessengerManage.tsx
- process-message.ts
- AgentDetailAgentTab.tsx
- repull.ts
- AppIcon
- ThreeWaysSection.tsx
- logServerWarning
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- AgentDetailActionsTab.tsx
- custom-button-action.ts
- book-appointment-action.ts
- @prisma/client
- MockCard
- package.json
- list-org-leads.ts
- push/route.ts
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- InboxClient.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- registry.ts
- agent-security/constants.ts
- sessions.ts
- app/layout.tsx
- custom-form-action.ts
- zernio/client.ts
- run-question.ts
- session-handler.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- updateAgentDeployment
- server/index.ts
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- AgentTestsPanel.tsx
- save-lead.ts
- deploy-catalog.ts
- DeployWhatsAppManage.tsx
- DeployInstagramManage.tsx
- zernio/inbound.ts
- DeployWhatsAppManage.tsx
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- LeadsClient.tsx
- signature.ts
- widget-embed-snippets.ts
- middleware.ts
- channels.ts
- api-config.ts
- prisma.ts
- run-question.ts
- ToneStep.tsx
- actions/knowledge.ts
- mcp.json
- zernio/inbound.ts
- HostawayDeployPage.tsx
- list-available-slots.ts
- AgentDetailSecurityTab
- ChatVisual.tsx
- AgentDetailAdvancedTab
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
- ui-block-handler.ts
- stats-bold.tsx
- PricingPage
- middleware.ts
- oauth-state.ts
- stats-bold.tsx
- LandingPricingSection.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- summarize-session.ts
- RepullDeployPage.tsx
- @hugeicons/react
- AgentDetailShell.tsx
- oauth-state.ts
- session-title.ts
- DeployApiManage.tsx
- shopify/context.ts
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
- analytics/page.tsx
- overage.ts
- geist
- @radix-ui/react-dropdown-menu
- next
- remark-breaks
- extract-text.ts
- tailwind-merge
- tw-animate-css@^1.4.0
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 331 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 170 edges
4. `react` - 152 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 110 edges
8. `logServerWarning()` - 102 edges
9. `Link` - 101 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `localizedPageMetadata()`  [EXTRACTED]
  app/[locale]/pricing/page.tsx → lib/seo/metadata.ts
- `onSubmit()` --calls--> `uploadKnowledgeFiles()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailKnowledgeTab.tsx → lib/actions/knowledge.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleEmailToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployEmailManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts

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

## Communities (186 total, 23 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (28): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+20 more)

### Community 1 - "next-intl"
Cohesion: 0.06
Nodes (51): AgentDetailError(), AgentNotFound(), StartStep(), StartStepProps, AgentVisibilityPillProps, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetContentTab() (+43 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (59): AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), ChatWidgetSettingRowProps, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+51 more)

### Community 3 - "vitest"
Cohesion: 0.09
Nodes (25): formSubmitSchema, POST(), baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, resolveFormUi(), ChatMessagePayload (+17 more)

### Community 4 - "LiveMonitorClient.tsx"
Cohesion: 0.13
Nodes (30): ReservationsPage(), KnowledgeBaseClient(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime(), LiveMonitorClient(), RadioIcon() (+22 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.06
Nodes (46): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+38 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.13
Nodes (27): DeployPhonePage(), connectCarrierByoc(), disconnectPhoneNumber(), emptyPhoneConnectionSettings(), ensureVapiSipUri(), getMoroccanNumber(), getPhoneConnectionSettings(), importCarrierNumber() (+19 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.18
Nodes (15): PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan, BillingView(), PAID_PLANS, EnterprisePlanCardProps, PhoneAddonCardProps, isPhoneAddonEligible() (+7 more)

### Community 8 - "DeployWordPressManage.tsx"
Cohesion: 0.14
Nodes (21): buildChatWidgetDraft(), ChatWidgetPreviewPanel(), DeployWordPressManage(), Props, WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab() (+13 more)

### Community 9 - "AppIcon"
Cohesion: 0.03
Nodes (69): KnowledgeDocRow, KnowledgeStepProps, MockSiteFrameProps, AgentDetailSecurityTabProps, ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab() (+61 more)

### Community 10 - "KnowledgeBaseClient.tsx"
Cohesion: 0.09
Nodes (26): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, DocRowActions(), handleDetach(), FilesDialog() (+18 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.12
Nodes (24): getShopifySessionStore(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct, toShopifyCustomerGid(), store (+16 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.09
Nodes (32): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+24 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.16
Nodes (19): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+11 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (28): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS (+20 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.11
Nodes (36): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+28 more)

### Community 16 - "about/page.tsx"
Cohesion: 0.14
Nodes (29): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+21 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (42): agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema (+34 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.11
Nodes (34): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+26 more)

### Community 19 - "logServerError"
Cohesion: 0.13
Nodes (25): GET(), handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars() (+17 more)

### Community 20 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 21 - "calendar/connect.ts"
Cohesion: 0.12
Nodes (33): calendlyFetch(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken(), exchangeCalendlyCode() (+25 more)

### Community 22 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+13 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (34): DeployHelpPagePage(), HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage() (+26 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.12
Nodes (28): AgentDetailPreviewTab(), Props, ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+20 more)

### Community 26 - "ChatFloating.tsx"
Cohesion: 0.11
Nodes (24): ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps() (+16 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "brand.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), revalidate, LocaleLayout(), BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext (+29 more)

### Community 30 - "vitest"
Cohesion: 0.22
Nodes (7): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail()

### Community 31 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.05
Nodes (86): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps (+78 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.08
Nodes (41): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+33 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (17): useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize, ChatWidgetProps, DockStage (+9 more)

### Community 35 - "useChat.ts"
Cohesion: 0.14
Nodes (17): blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat() (+9 more)

### Community 36 - "metadata.ts"
Cohesion: 0.09
Nodes (36): ComparisonPage(), generateMetadata(), generateMetadata(), generateMetadata(), SolutionPage(), CONTENT_PATHS, sitemap(), defaultLocale (+28 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.13
Nodes (26): GET(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+18 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.13
Nodes (17): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+9 more)

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (30): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+22 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.06
Nodes (57): repullChannelLabel(), RepullOtaChannel, disconnectRepullAccount(), getRepullConnectionStatus(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages() (+49 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, class-variance-authority@^0.7.1, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, googleapis@^172.0.0, next@^14.2.32 (+31 more)

### Community 43 - "vector-store.ts"
Cohesion: 0.23
Nodes (13): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge(), RetrievalResult (+5 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.16
Nodes (32): handleBookAppointment(), handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), connectionMatchesAction(), isExternalCalendarActive() (+24 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "calendar/service.ts"
Cohesion: 0.12
Nodes (25): CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse, CalendlyInviteeResponse, CalendlyUserMe, createCalendlyClient(), throwIfPaidPlanRequired() (+17 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "AgentStackedCard.tsx"
Cohesion: 0.12
Nodes (21): AgentTemplatesPage(), TemplatesClient(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), EmailConnectionTabProps, AgentActionsMenu() (+13 more)

### Community 49 - "process-message.ts"
Cohesion: 0.14
Nodes (20): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+12 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.16
Nodes (14): DeployApiPage(), DeployChatWidgetPage(), DeployMessengerPage(), DeployWordPressPage(), AgentDetailPage(), DashboardPage(), redirect, ensureAgentApiToken() (+6 more)

### Community 52 - "parseWebChatConfig"
Cohesion: 0.16
Nodes (22): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, ORIGIN_NOT_ALLOWED_ERROR (+14 more)

### Community 53 - "vitest"
Cohesion: 0.10
Nodes (28): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+20 more)

### Community 54 - "pricing/page.tsx"
Cohesion: 0.15
Nodes (21): generateMetadata(), PAID_CARD_PLANS, PlanPricingCard(), PlanPricingCardProps, PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS, PHONE_OVERAGE_MAD (+13 more)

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
Cohesion: 0.20
Nodes (13): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), disconnectWhatsAppForAgent(), emptyAgentWhatsAppSettings(), getAgentWhatsAppSettings(), revalidateWhatsAppDeploy() (+5 more)

### Community 59 - "zernio.ts"
Cohesion: 0.12
Nodes (27): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab(), Props, Props, ZernioConnectButton(), handleDisconnect() (+19 more)

### Community 60 - "health-check.ts"
Cohesion: 0.19
Nodes (21): processMessage(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "DeployMessengerManage.tsx"
Cohesion: 0.26
Nodes (10): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Bubble(), MessengerPreviewPanel(), nowTime(), Props (+2 more)

### Community 63 - "process-message.ts"
Cohesion: 0.10
Nodes (26): executeOneTool(), executeToolCalls(), ProcessMessageInput, ProcessStreamEvent, TEMPERATURE_MAP, DtmfRequest, dtmfRequestStore, getMockAccount() (+18 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.16
Nodes (25): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+17 more)

### Community 65 - "repull.ts"
Cohesion: 0.14
Nodes (27): DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings(), statusTone(), disconnectRepullAccount() (+19 more)

### Community 66 - "AppIcon"
Cohesion: 0.05
Nodes (61): CompleteStep(), CompleteStepProps, AgentsPage(), actionSheetInputClass, CustomButtonsEditorProps, CustomFormFieldsEditorProps, ModalHeader(), TextDialog() (+53 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "logServerWarning"
Cohesion: 0.10
Nodes (47): disconnectPhoneNumberV2(), moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv() (+39 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.16
Nodes (17): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+9 more)

### Community 72 - "AgentDetailActionsTab.tsx"
Cohesion: 0.06
Nodes (46): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+38 more)

### Community 73 - "custom-button-action.ts"
Cohesion: 0.26
Nodes (10): CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem() (+2 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.15
Nodes (22): BookAppointmentActionDraft, validateBookAppointmentDraft(), getToolHandler(), dispatchAssemblyAiTool(), resolveLiveCallContext(), loadCalendarConnection(), BookAppointmentCalendarProvider, BookAppointmentWhenToOffer (+14 more)

### Community 75 - "@prisma/client"
Cohesion: 0.08
Nodes (31): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+23 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "package.json"
Cohesion: 0.06
Nodes (30): @deepgram/sdk@^5.2.0, @hugeicons/core-free-icons@^4.1.2, mammoth@^1.12.0, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-separator@^1.1.8, @radix-ui/react-switch@^1.2.6, @radix-ui/react-tooltip@^1.2.8, react-day-picker@^10.0.0 (+22 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.15
Nodes (17): listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig, buildAgentFormConfigMap(), extractFormContact(), formatCollectLeadLabel(), LeadCaptureType (+9 more)

### Community 79 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.10
Nodes (34): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), voiceBotSystemPromptV1(), getToolDefinitionsForAgent(), listKnowledgeKeyterms(), buildAssemblyAiAgentPayload() (+26 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "InboxClient.tsx"
Cohesion: 0.11
Nodes (17): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, DateFilterChip(), formatDurationDisplay(), formatSessionDate(), InboxClient() (+9 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.12
Nodes (24): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload() (+16 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "registry.ts"
Cohesion: 0.16
Nodes (16): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+8 more)

### Community 87 - "agent-security/constants.ts"
Cohesion: 0.17
Nodes (16): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, RATE_LIMIT_EXCEEDED_ERROR (+8 more)

### Community 88 - "sessions.ts"
Cohesion: 0.16
Nodes (14): InboxPage(), LiveMonitorPage(), scheduleRefetch(), scheduleRefetch(), ConversationDetail, ConversationTicketSummary, DashboardStats, getInboxSessions() (+6 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.13
Nodes (14): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), GoogleAnalytics(), clerkLocalizationForLocale() (+6 more)

### Community 90 - "custom-form-action.ts"
Cohesion: 0.12
Nodes (20): buildChatFormUi(), ChatFormFieldUi, toChatFormFieldUi(), CUSTOM_FORM_FIELD_TYPES, CustomFormActionConfig, CustomFormFieldType, DEFAULT_FORM_TITLE, DEFAULT_SUBMIT_LABEL (+12 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (17): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+9 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "session-handler.ts"
Cohesion: 0.22
Nodes (14): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+6 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "updateAgentDeployment"
Cohesion: 0.16
Nodes (20): AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), handleHelpPageToggle(), ChatWidgetHeroPreview() (+12 more)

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
Cohesion: 0.14
Nodes (22): ActionSheetShell(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText() (+14 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.07
Nodes (46): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+38 more)

### Community 102 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 103 - "save-lead.ts"
Cohesion: 0.14
Nodes (19): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+11 more)

### Community 104 - "deploy-catalog.ts"
Cohesion: 0.20
Nodes (13): DeployStubPage(), DeployComingSoonPanel(), DeployComingSoonPanelProps, DeployManageShell(), DeployStubManage(), DeployStubManageProps, DeployCatalogEntry, FEATURED_DEPLOYMENTS (+5 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployInstagramManage.tsx"
Cohesion: 0.16
Nodes (15): DeployInstagramPage(), DeployInstagramManage(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+7 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.21
Nodes (16): POST(), deliverAlert(), formatHandoffAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation() (+8 more)

### Community 108 - "DeployWhatsAppManage.tsx"
Cohesion: 0.18
Nodes (13): Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps, Bubble(), PreviewViewport, WhatsAppDmPreviewPanel(), WhatsAppDmPreviewPanelProps (+5 more)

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
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 113 - "verify-ai-visibility.mjs"
Cohesion: 0.16
Nodes (14): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+6 more)

### Community 114 - "LeadsClient.tsx"
Cohesion: 0.18
Nodes (10): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadsClient(), LeadsClientProps (+2 more)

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
Nodes (45): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), updateEscalationActionSettings(), applyEscalation(), buildTriggerLabels(), checkAiFailure() (+37 more)

### Community 121 - "run-question.ts"
Cohesion: 0.21
Nodes (12): TabPanelContent(), TabPlaceholder(), AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson() (+4 more)

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.10
Nodes (35): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg() (+27 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.22
Nodes (14): register(), getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash() (+6 more)

### Community 127 - "list-available-slots.ts"
Cohesion: 0.31
Nodes (9): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots() (+1 more)

### Community 128 - "AgentDetailSecurityTab"
Cohesion: 0.24
Nodes (12): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save(), hostnamesToText() (+4 more)

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 130 - "AgentDetailAdvancedTab"
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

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
Cohesion: 0.15
Nodes (18): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+10 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.17
Nodes (18): EmailConfigTabId, EmailConfigTabs(), EmailConfigTabsProps, resolveLabelNames(), EmailConnectionTab(), handleDisconnect(), handleTestEmail(), formatDate() (+10 more)

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.21
Nodes (18): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload() (+10 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 142 - "health-check.ts"
Cohesion: 0.12
Nodes (24): GET(), POST(), maskKeypadEntries(), maybeRedactPii(), redactPii(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey (+16 more)

### Community 143 - "ui-block-handler.ts"
Cohesion: 0.24
Nodes (9): POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload (+1 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "PricingPage"
Cohesion: 0.22
Nodes (9): buildCtaLabels(), PricingPage(), buttonClassName(), PlanCtaButton(), EnterprisePlanCard(), PhoneAddonCard(), META_KEY_TO_PLAN, PLAN_RANK (+1 more)

### Community 146 - "middleware.ts"
Cohesion: 0.18
Nodes (10): routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute, isOnboardingRoute (+2 more)

### Community 147 - "oauth-state.ts"
Cohesion: 0.23
Nodes (14): sendZernioWhatsAppFlowMessage(), ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString() (+6 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "LandingPricingSection.tsx"
Cohesion: 0.36
Nodes (7): LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan, formatPrice(), getLocalizedPlanMeta(), PlanMeta

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "summarize-session.ts"
Cohesion: 0.36
Nodes (7): summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase()

### Community 160 - "RepullDeployPage.tsx"
Cohesion: 0.39
Nodes (5): DeployAirbnbPage(), DeployBookingPage(), RepullDeployChannel, Props, RepullDeployPage()

### Community 161 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 162 - "AgentDetailShell.tsx"
Cohesion: 0.43
Nodes (7): AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl(), tabFromSearch(), AGENT_DETAIL_TAB_IDS, AgentDetailTabs()

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 164 - "session-title.ts"
Cohesion: 0.60
Nodes (4): sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle()

### Community 165 - "DeployApiManage.tsx"
Cohesion: 0.26
Nodes (11): DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage, buildApiCurlSample() (+3 more)

### Community 166 - "shopify/context.ts"
Cohesion: 0.40
Nodes (5): buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput, ShopifyWidgetContext

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.16
Nodes (10): Props, AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar(), PhoneConfigTabId, PhoneConfigTabs() (+2 more)

### Community 176 - "analytics/page.tsx"
Cohesion: 0.60
Nodes (4): AnalyticsPage(), getDashboardStats(), getViewerPlan(), ANALYTICS_ENABLED

### Community 180 - "next"
Cohesion: 0.13
Nodes (11): metadata, DashboardLayout(), metadata, metadata, parseWidgetLayout(), WidgetPage(), DeferredProductAssistantWidget(), ProductAssistantWidget (+3 more)

### Community 182 - "extract-text.ts"
Cohesion: 0.25
Nodes (3): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES

## Knowledge Gaps
- **8 isolated node(s):** `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals`, `NODE_OPTIONS`, `USER_REQUESTED` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1145 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `shopify/callback/route.ts`, `next-intl`, `vitest`, `ChatWidget.tsx`, `phone-connection.ts`, `@prisma/client`, `DeployWordPressManage.tsx`, `AppIcon`, `KnowledgeBaseClient.tsx`, `DeployEmailManage.tsx`, `pricing/page.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `ui-block-handler.ts`, `DeployEmailManage.tsx`, `brand.ts`, `getOrgPrismaId`, `PricingPage`, `pipeline.ts`, `calendar/connect.ts`, `health-check.ts`, `DeployHelpPageManage.tsx`, `[[...sign-in]]/page.tsx`, `BookAppointmentActionSheet.tsx`, `repull/connect.ts`, `AgentDetailShell.tsx`, `useChat.ts`, `DeployApiManage.tsx`, `AgentDetailTabs.tsx`, `shopify/context.ts`, `repull/inbound.ts`, `dependencies`, `vector-store.ts`, `calendar/service.ts`, `AgentStackedCard.tsx`, `parseWebChatConfig`, `vitest`, `shopify/tools.ts`, `DeployEmailManage.tsx`, `DeployWhatsAppManage.tsx`, `process-message.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `inbound/route.ts`, `AgentDetailActionsTab.tsx`, `custom-button-action.ts`, `book-appointment-action.ts`, `package.json`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `sessions.ts`, `custom-form-action.ts`, `AgentTestsPanel.tsx`, `save-lead.ts`, `deploy-catalog.ts`, `DeployInstagramManage.tsx`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `prisma.ts`, `ToneStep.tsx`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09815078236130868 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `shopify/callback/route.ts`, `next-intl`, `vitest`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `AppIcon`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `health-check.ts`, `ui-block-handler.ts`, `assemblyai/client.ts`, `about/page.tsx`, `getOrgPrismaId`, `logServerError`, `brand.ts`, `[locale]/page.tsx`, `brand.ts`, `vitest`, `repull/connect.ts`, `AgentDetailShell.tsx`, `metadata.ts`, `AgentDetailTabs.tsx`, `AnselioLogo.tsx`, `shopify.ts`, `dependencies`, `useChat.ts`, `analytics/page.tsx`, `AgentStackedCard.tsx`, `updateAgentDeployment`, `loadDeployAgent`, `parseWebChatConfig`, `DeployWhatsAppManage.tsx`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `AgentDetailActionsTab.tsx`, `package.json`, `push/route.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `InboxClient.tsx`, `agent-chat-handler.ts`, `agent-security/constants.ts`, `app/layout.tsx`, `session-handler.ts`, `server/index.ts`, `with`, `deploy-catalog.ts`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `LeadsClient.tsx`, `middleware.ts`, `channels.ts`, `api-config.ts`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.06435137895812053 - nodes in this community are weakly interconnected._
- **Why does `react` connect `next-intl` to `cn`, `LiveMonitorClient.tsx`, `ChatWidget.tsx`, `pricing/page.tsx`, `@prisma/client`, `AppIcon`, `KnowledgeBaseClient.tsx`, `DeployWordPressManage.tsx`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `seed-product-assistant.ts`, `[locale]/page.tsx`, `DeployHelpPageManage.tsx`, `DeployChatWidgetManage.tsx`, `ChatFloating.tsx`, `collect-leads-action.ts`, `BookAppointmentActionSheet.tsx`, `RepullDeployPage.tsx`, `DotMatrixHands`, `ChatWidgetFloating.tsx`, `AgentDetailShell.tsx`, `useChat.ts`, `AnselioLogo.tsx`, `PhoneCallPreviewPanel.tsx`, `dependencies`, `ChatTimeSlotPicker.tsx`, `AgentStackedCard.tsx`, `loadDeployAgent`, `next`, `pricing/page.tsx`, `zernio.ts`, `DeployMessengerManage.tsx`, `AgentDetailAgentTab.tsx`, `AppIcon`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `AgentDetailActionsTab.tsx`, `@prisma/client`, `package.json`, `InboxClient.tsx`, `app/layout.tsx`, `shopify/callback/route.ts`, `updateAgentDeployment`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentTestsPanel.tsx`, `DeployInstagramManage.tsx`, `DeployWhatsAppManage.tsx`, `verify-ai-visibility.mjs`, `LeadsClient.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07228915662650602 - nodes in this community are weakly interconnected._