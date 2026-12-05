# Graph Report - Anselio  (2026-12-05)

## Corpus Check
- 767 files · ~362,382 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4320 nodes · 13760 edges · 180 communities (155 shown, 25 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `43bf9d18`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- next-intl
- cn
- custom-form-action.ts
- InboxClient.tsx
- ChatWidget.tsx
- phone-connection.ts
- next
- app-icon.tsx
- AppIcon
- Button
- shopify/tools.ts
- web-chat-config.ts
- verify-llm-models.ts
- create-reservation-request.ts
- assemblyai/client.ts
- react
- brand.ts
- pricing/page.tsx
- webhook-config.ts
- pipeline.ts
- calendar/connect.ts
- AnselioLogo
- dependencies
- DeployHelpPageManage.tsx
- useRouter
- brand.ts
- collect-leads-action.ts
- auth.ts
- DeployMessengerManage.tsx
- vitest
- BookAppointmentActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- registry.ts
- blog/[slug]/page.tsx
- compare/page.tsx
- alerts/index.ts
- AgentDetailTabs.tsx
- getOrgPrismaId
- shopify.ts
- repull/inbound.ts
- dependencies
- vector-store.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- gmail-connection.ts
- useChat.ts
- repull/client.ts
- process-message.ts
- shopify/verify.ts
- loadDeployAgent
- CustomButtonsEditor.tsx
- collect-leads-action.ts
- language-router.ts
- inbound/route.ts
- hostaway/client.ts
- billing/page.tsx
- retention.ts
- zernio.ts
- processMessage
- suggested-messages-action.ts
- WhatsAppSettingsTab.tsx
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- app-icons.ts
- ThreeWaysSection.tsx
- logServerWarning
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- ActionCatalogIcon.tsx
- parseWebChatConfig
- book-appointment-action.ts
- TemplateStackedCard.tsx
- MockCard
- repull/context.ts
- list-org-leads.ts
- app-url.ts
- migrate-suggested-messages.ts
- session-handler.ts
- tools/types.ts
- verticals/index.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- ChatWidgetFloating.tsx
- chat/transcribe/route.ts
- createKnowledgeFromUrl
- app/layout.tsx
- email-inbound-addresses.ts
- zernio/client.ts
- run-question.ts
- actions/knowledge.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- DeployInstagramManage.tsx
- server/index.ts
- with
- whatsapp/service.ts
- AgentDetailAdvancedTab
- DashboardClient.tsx
- AgentDetailTabs.tsx
- Button
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- HelpPageShell.tsx
- zernio/inbound.ts
- sonner
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- middleware.ts
- formatInTimeZone
- VoiceCallView.tsx
- signature.ts
- package.json
- robots.ts
- DeployWhatsAppManage.tsx
- api-config.ts
- prisma.ts
- push/route.ts
- NewAgentWizard.tsx
- uploadKnowledgeFiles
- mcp.json
- zernio/inbound.ts
- [locale]/page.tsx
- crawl-website.ts
- extract-text.ts
- framer-motion
- webhooks/route.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- whatsapp-config.ts
- DeployEmailManage.tsx
- AgentDetailTabs.tsx
- health-check.ts
- @prisma/client
- stats-bold.tsx
- FinalCtaSection.tsx
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- AgentVisibilityPill
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- @deepgram/sdk@^5.2.0
- landing-footer-data.ts
- localization.ts
- mammoth
- oauth-state.ts
- @radix-ui/react-checkbox
- @radix-ui/react-dialog
- react-day-picker
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
- shadcn@^4.12.0
- tw-animate-css@^1.4.0
- unpdf
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 335 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 174 edges
4. `react` - 156 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 113 edges
8. `Link` - 105 edges
9. `logServerWarning()` - 102 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleEmailToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployEmailManage.tsx → lib/actions/agents.ts
- `handleInstagramToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployInstagramManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts
- `handlePhoneToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/agents.ts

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

## Communities (180 total, 25 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (23): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+15 more)

### Community 1 - "next-intl"
Cohesion: 0.11
Nodes (34): AgentDetailError(), AgentNotFound(), AgentVisibilityPillProps, ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader(), ChatWidgetManageHeaderProps, DeployFeaturedCardProps (+26 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (71): DashboardLayout(), metadata, ThemeSegment(), AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon() (+63 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.06
Nodes (44): CustomFormPreviewProps, customFormRequestStore, handleShowCustomForm(), resolveFormUi(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+36 more)

### Community 4 - "InboxClient.tsx"
Cohesion: 0.04
Nodes (93): InboxPage(), LiveMonitorPage(), ActionSheetShell(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AVATAR_PALETTE, CHANNEL_META (+85 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (42): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+34 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.08
Nodes (54): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), PhoneConfigTabs(), PhoneConfigTabsProps, PhoneNumbersTab() (+46 more)

### Community 7 - "next"
Cohesion: 0.11
Nodes (21): GET(), querySchema, GET(), paramsSchema, querySchema, chatRequestSchema, Props, ReservationsPage() (+13 more)

### Community 8 - "app-icon.tsx"
Cohesion: 0.06
Nodes (50): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), save(), AgentDetailSecurityTabProps, hostnamesToText() (+42 more)

### Community 9 - "AppIcon"
Cohesion: 0.06
Nodes (34): StartStep(), StartStepProps, AgentsPage(), ChatTypewriterQuestionProps, LogoMark(), MockSiteFrame(), MockSiteFrameProps, ChatWidgetLauncherPreview() (+26 more)

### Community 10 - "Button"
Cohesion: 0.08
Nodes (33): DocRowActions(), handleDetach(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps (+25 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (30): getShopifySessionStore(), fetchCustomerEmail(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts() (+22 more)

### Community 12 - "web-chat-config.ts"
Cohesion: 0.14
Nodes (26): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, EscalationActionConfig, loadPublicWidgetPageData() (+18 more)

### Community 13 - "verify-llm-models.ts"
Cohesion: 0.38
Nodes (6): LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION, isExcludedId(), main(), OpenRouterModel, perMillion()

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.14
Nodes (22): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), parseLanguage(), resolveAlertSettings(), deliverAlert(), recordDelivery(), resolveVerticalPreset() (+14 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.09
Nodes (44): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getToolDefinitionsForAgent(), AssemblyAiAgentPayload, AssemblyAiAgentRecord (+36 more)

### Community 16 - "react"
Cohesion: 0.11
Nodes (25): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+17 more)

### Community 17 - "brand.ts"
Cohesion: 0.06
Nodes (37): agentDetailInclude, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema, customButtonItemSchema, customFormFieldSchema (+29 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (52): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+44 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 20 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (34): calendlyFetch(), getCalendlyUserMe(), getValidCalendlyAccessToken(), listCalendlyEventTypes(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken() (+26 more)

### Community 22 - "AnselioLogo"
Cohesion: 0.11
Nodes (20): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+12 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.10
Nodes (26): DeployHelpPagePage(), HelpPagePreviewFrame(), DeployHelpPageManage(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft (+18 more)

### Community 25 - "useRouter"
Cohesion: 0.10
Nodes (33): AgentDetailWithRelations, Props, buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs() (+25 more)

### Community 26 - "brand.ts"
Cohesion: 0.10
Nodes (27): GET(), revalidate, GET(), revalidate, formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt(), BRAND_DOMAIN (+19 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.14
Nodes (19): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+11 more)

### Community 30 - "vitest"
Cohesion: 0.22
Nodes (7): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail()

### Community 31 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.05
Nodes (77): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, ActionSheetList(), ActionSheetListItem(), ActionSheetListProps (+69 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.10
Nodes (30): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+22 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "registry.ts"
Cohesion: 0.09
Nodes (33): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+25 more)

### Community 35 - "blog/[slug]/page.tsx"
Cohesion: 0.06
Nodes (40): BlogIndexPage(), BlogPostPage(), generateMetadata(), BlogCard, BlogIndex(), BlogLayout(), BlogShare(), BlogTableOfContents() (+32 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.11
Nodes (40): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+32 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.14
Nodes (21): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), ResolvedAlertSettings, alertCopy(), AR, COPY (+13 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.16
Nodes (25): parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), DEFAULT_WATCH_LABEL_IDS (+17 more)

### Community 39 - "getOrgPrismaId"
Cohesion: 0.24
Nodes (16): GET(), GET(), GET(), actionsRedirect(), GET(), GET(), actionsRedirect(), GET() (+8 more)

### Community 40 - "shopify.ts"
Cohesion: 0.15
Nodes (29): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+21 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (25): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound() (+17 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, @clerk/nextjs@^6.33.0, clsx@^2.1.1, date-fns@^4.1.0, dotenv@^17.4.2, framer-motion@^12.38.0, googleapis@^172.0.0, next@^14.2.32 (+30 more)

### Community 43 - "vector-store.ts"
Cohesion: 0.23
Nodes (13): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), generateEmbeddings(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge() (+5 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.08
Nodes (61): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult (+53 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "gmail-connection.ts"
Cohesion: 0.15
Nodes (17): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), EmailConnectionTabProps, formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions() (+9 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.11
Nodes (22): RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData, RepullConnectionAction, RepullConnectionHost (+14 more)

### Community 49 - "process-message.ts"
Cohesion: 0.12
Nodes (25): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+17 more)

### Community 50 - "shopify/verify.ts"
Cohesion: 0.32
Nodes (11): contextSecret(), hmacBase64(), hmacHex(), normalizeShopDomain(), safeEqual(), shopifySignedParamMessage(), signShopifyWidgetContext(), verifyShopifyAppProxySignature() (+3 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.13
Nodes (17): DeployAirbnbPage(), DeployBookingPage(), DeployChatWidgetPage(), DeployInstagramPage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), RepullDeployChannel (+9 more)

### Community 52 - "CustomButtonsEditor.tsx"
Cohesion: 0.35
Nodes (10): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+2 more)

### Community 53 - "collect-leads-action.ts"
Cohesion: 0.09
Nodes (34): CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+26 more)

### Community 54 - "language-router.ts"
Cohesion: 0.16
Nodes (20): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), parseVapiNativeSipAgentId(), vapiDialedIdentities(), buildMinutesExhaustedMessage(), buildMinutesNudge() (+12 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.11
Nodes (21): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+13 more)

### Community 58 - "retention.ts"
Cohesion: 0.46
Nodes (6): GET(), updateAgentSecuritySettings(), deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 59 - "zernio.ts"
Cohesion: 0.15
Nodes (24): InstagramSetupTabProps, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props, ZernioOAuthButton() (+16 more)

### Community 60 - "processMessage"
Cohesion: 0.19
Nodes (21): processMessage(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "WhatsAppSettingsTab.tsx"
Cohesion: 0.20
Nodes (15): DAYS, Props, WhatsAppSettingsTab(), load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy() (+7 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.11
Nodes (37): AgentDetailAgentTab(), saveLanguage(), saveLlm(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar() (+29 more)

### Community 65 - "repull.ts"
Cohesion: 0.15
Nodes (24): DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings(), statusTone(), disconnectRepullAccount() (+16 more)

### Community 66 - "app-icons.ts"
Cohesion: 0.05
Nodes (47): AgentTemplatesPage(), TemplatesClient(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete() (+39 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "logServerWarning"
Cohesion: 0.08
Nodes (46): register(), bindPhoneNumberAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv() (+38 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.17
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.14
Nodes (19): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+11 more)

### Community 72 - "ActionCatalogIcon.tsx"
Cohesion: 0.13
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+11 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.15
Nodes (18): resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS (+10 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.11
Nodes (27): BookAppointmentActionDraft, baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, getToolHandler(), dispatchAssemblyAiTool(), resolveLiveCallContext() (+19 more)

### Community 75 - "TemplateStackedCard.tsx"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "repull/context.ts"
Cohesion: 0.22
Nodes (15): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+7 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.13
Nodes (20): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), AgentFormConfig, buildAgentFormConfigMap() (+12 more)

### Community 79 - "app-url.ts"
Cohesion: 0.24
Nodes (14): GET(), NO_STORE_HEADERS, runtime, getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl() (+6 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.20
Nodes (14): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+6 more)

### Community 81 - "session-handler.ts"
Cohesion: 0.20
Nodes (16): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+8 more)

### Community 82 - "tools/types.ts"
Cohesion: 0.20
Nodes (12): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+4 more)

### Community 83 - "verticals/index.ts"
Cohesion: 0.17
Nodes (10): buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE, STAY_TIMEZONE, BookingKind (+2 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.06
Nodes (48): chatRequestSchema, POST(), POST(), maybeRedactPii(), redactPii(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle() (+40 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "ChatWidgetFloating.tsx"
Cohesion: 0.17
Nodes (14): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+6 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.13
Nodes (26): POST(), transcribeRequestSchema, POST(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE (+18 more)

### Community 88 - "createKnowledgeFromUrl"
Cohesion: 0.18
Nodes (13): onSubmit(), onSubmit(), createKnowledgeFromUrl(), isValidHttpUrl(), processPagesConcurrently(), fetchAndExtractText(), FetchedPage, fetchWithTimeout() (+5 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.09
Nodes (27): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, generateMetadata() (+19 more)

### Community 90 - "email-inbound-addresses.ts"
Cohesion: 0.21
Nodes (11): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+3 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (16): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, ZernioAccount, ZernioError, ZernioErrorDetails, ZernioProfile (+8 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "actions/knowledge.ts"
Cohesion: 0.21
Nodes (11): KnowledgePage(), createFolderSchema, createTextSchema, createUrlSchema, formatCreator(), getCreatorEmailsByClerkUserId(), getKnowledgeDashboardData(), KnowledgeDashboardPayload (+3 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "DeployInstagramManage.tsx"
Cohesion: 0.18
Nodes (14): DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+6 more)

### Community 97 - "server/index.ts"
Cohesion: 0.33
Nodes (3): app, handle, PORT

### Community 98 - "with"
Cohesion: 0.13
Nodes (20): DeployChannels(), DeployChannelsClient, ChannelStep, INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId (+12 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentDetailAdvancedTab"
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.06
Nodes (49): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+41 more)

### Community 102 - "AgentDetailTabs.tsx"
Cohesion: 0.11
Nodes (31): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+23 more)

### Community 103 - "Button"
Cohesion: 0.05
Nodes (73): CompleteStep(), CompleteStepProps, ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, actionSheetInputClass, ActionSheetSection() (+65 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (29): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+21 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "HelpPageShell.tsx"
Cohesion: 0.24
Nodes (6): HelpPageFrameProps, HelpPageShell(), HelpPageShellProps, NavLinkItem(), HelpPageNavLink, WebChatHelpPageTheme

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (16): POST(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession(), handleEscalation() (+8 more)

### Community 108 - "sonner"
Cohesion: 0.27
Nodes (9): DeployApiPage(), ApiConfigTabId, DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props, ensureAgentApiToken(), regenerateAgentApiToken() (+1 more)

### Community 109 - "storage.ts"
Cohesion: 0.33
Nodes (9): handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId(), getKnowledgeBucketName() (+1 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "middleware.ts"
Cohesion: 0.18
Nodes (10): routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute, isOnboardingRoute (+2 more)

### Community 113 - "formatInTimeZone"
Cohesion: 0.40
Nodes (6): buildDateTimeContextSection(), resolvePromptTimeZone(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), formatInTimeZone()

### Community 114 - "VoiceCallView.tsx"
Cohesion: 0.13
Nodes (15): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView() (+7 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "package.json"
Cohesion: 0.06
Nodes (30): cmdk@^1.1.1, geist@^1.7.2, hazeglow@^0.6.1, @hugeicons/core-free-icons@^4.1.2, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-label@^2.1.8, @radix-ui/react-radio-group@^1.4.1, @radix-ui/react-separator@^1.1.8 (+22 more)

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "DeployWhatsAppManage.tsx"
Cohesion: 0.16
Nodes (18): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+10 more)

### Community 119 - "api-config.ts"
Cohesion: 0.19
Nodes (14): AgentLifecycle(), AgentLifecycleClient, AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStep (+6 more)

### Community 120 - "prisma.ts"
Cohesion: 0.07
Nodes (50): buildEscalationsActionDraft(), draftsEqual(), EscalationsActionDraft, TRIGGER_FIELD_MAP, EscalationsActionSheet(), handleSave(), EscalationsActionSheetProps, updateEscalationActionSettings() (+42 more)

### Community 121 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.07
Nodes (24): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+16 more)

### Community 123 - "uploadKnowledgeFiles"
Cohesion: 0.16
Nodes (17): onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings(), createKnowledgeFolder() (+9 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), FaqItem, FaqList(), PlusIcon(), FaqSection() (+12 more)

### Community 127 - "crawl-website.ts"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 128 - "extract-text.ts"
Cohesion: 0.25
Nodes (3): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES

### Community 129 - "framer-motion"
Cohesion: 0.14
Nodes (18): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+10 more)

### Community 130 - "webhooks/route.ts"
Cohesion: 0.38
Nodes (6): CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.20
Nodes (10): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+2 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES, WIDGET_CONFIG (+1 more)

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

### Community 139 - "whatsapp-config.ts"
Cohesion: 0.38
Nodes (4): e164PhoneSchema, formatWhatsappDisplay(), maskPhoneForDisplay(), WhatsAppReadinessInput

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.16
Nodes (22): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload() (+14 more)

### Community 141 - "AgentDetailTabs.tsx"
Cohesion: 0.16
Nodes (18): AgentDetailPage(), AnalyticsPage(), AgentDetailTabId, AgentDetailPreviewTab(), AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl() (+10 more)

### Community 142 - "health-check.ts"
Cohesion: 0.10
Nodes (28): maskKeypadEntries(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase() (+20 more)

### Community 143 - "@prisma/client"
Cohesion: 0.15
Nodes (14): formSubmitSchema, POST(), POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult (+6 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "FinalCtaSection.tsx"
Cohesion: 0.50
Nodes (3): conversations, InboxPreview(), navigation

### Community 146 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 147 - "oauth-state.ts"
Cohesion: 0.26
Nodes (12): asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId(), sendZernioBookingFlow() (+4 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "AgentVisibilityPill"
Cohesion: 0.67
Nodes (4): handleVisibility(), AgentVisibilityPill(), handleToggle(), updateAgentVisibility()

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 160 - "landing-footer-data.ts"
Cohesion: 0.50
Nodes (3): FooterColumn, footerColumns, FooterLink

### Community 163 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

## Knowledge Gaps
- **8 isolated node(s):** `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals`, `NODE_OPTIONS`, `USER_REQUESTED` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1152 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `shopify/callback/route.ts`, `next-intl`, `webhooks/route.ts`, `cn`, `InboxClient.tsx`, `ChatWidget.tsx`, `framer-motion`, `@prisma/client`, `AppIcon`, `web-chat-config.ts`, `AgentDetailTabs.tsx`, `DeployEmailManage.tsx`, `@prisma/client`, `assemblyai/client.ts`, `FinalCtaSection.tsx`, `brand.ts`, `AnselioLogo`, `DeployMessengerManage.tsx`, `vitest`, `BookAppointmentActionSheet.tsx`, `repull/connect.ts`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `getOrgPrismaId`, `shopify.ts`, `dependencies`, `gmail-connection.ts`, `useChat.ts`, `loadDeployAgent`, `inbound/route.ts`, `retention.ts`, `zernio.ts`, `WhatsAppSettingsTab.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `ActionCatalogIcon.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `session-handler.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `app/layout.tsx`, `email-inbound-addresses.ts`, `actions/knowledge.ts`, `server/index.ts`, `with`, `DashboardClient.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `middleware.ts`, `VoiceCallView.tsx`, `package.json`, `robots.ts`, `api-config.ts`, `push/route.ts`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11182795698924732 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `[[...sign-in]]/page.tsx` to `shopify/callback/route.ts`, `next-intl`, `custom-form-action.ts`, `InboxClient.tsx`, `@prisma/client`, `app-icon.tsx`, `next`, `Button`, `shopify/tools.ts`, `DeployEmailManage.tsx`, `AgentDetailTabs.tsx`, `create-reservation-request.ts`, `@prisma/client`, `web-chat-config.ts`, `brand.ts`, `pricing/page.tsx`, `health-check.ts`, `pipeline.ts`, `calendar/connect.ts`, `useRouter`, `repull/connect.ts`, `registry.ts`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `dependencies`, `vector-store.ts`, `booking-block.ts`, `gmail-connection.ts`, `process-message.ts`, `collect-leads-action.ts`, `inbound/route.ts`, `billing/page.tsx`, `WhatsAppSettingsTab.tsx`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `TemplateStackedCard.tsx`, `repull/context.ts`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `verticals/index.ts`, `agent-chat-handler.ts`, `email-inbound-addresses.ts`, `actions/knowledge.ts`, `DeployInstagramManage.tsx`, `AgentDetailTabs.tsx`, `Button`, `updateAgentDeployment`, `zernio/inbound.ts`, `sonner`, `AgentDetailSecurityTab`, `package.json`, `prisma.ts`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.10765027322404372 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `next-intl`, `framer-motion`, `InboxClient.tsx`, `ChatWidget.tsx`, `app-icon.tsx`, `AppIcon`, `Button`, `stats-bold.tsx`, `FinalCtaSection.tsx`, `AgentVisibilityPill`, `AnselioLogo`, `useRouter`, `DeployMessengerManage.tsx`, `BookAppointmentActionSheet.tsx`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `PhoneCallPreviewPanel.tsx`, `ChatTimeSlotPicker.tsx`, `WhatsAppSettingsTab.tsx`, `AgentDetailAgentTab.tsx`, `app-icons.ts`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `ActionCatalogIcon.tsx`, `ChatWidgetFloating.tsx`, `DeployInstagramManage.tsx`, `with`, `DashboardClient.tsx`, `Button`, `updateAgentDeployment`, `HelpPageShell.tsx`, `VoiceCallView.tsx`, `DeployWhatsAppManage.tsx`, `api-config.ts`, `prisma.ts`, `NewAgentWizard.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.059096459096459095 - nodes in this community are weakly interconnected._