# Graph Report - Anselio  (2026-12-04)

## Corpus Check
- 763 files · ~361,466 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4305 nodes · 13731 edges · 170 communities (152 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a653cfb5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store-service.ts
- next-intl
- cn
- custom-form-action.ts
- Button
- ChatWidget.tsx
- phone-connection.ts
- pricing/page.tsx
- DeployChatWidgetManage.tsx
- sonner
- Button
- shopify/tools.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- about/page.tsx
- brand.ts
- getOrgPrismaId
- webhook-config.ts
- pipeline.ts
- calendar/connect.ts
- [locale]/page.tsx
- dependencies
- DeployHelpPageManage.tsx
- web-chat-config.ts
- brand.ts
- collect-leads-action.ts
- auth.ts
- llms-files.ts
- vitest
- BookAppointmentActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- ChatWidgetFloating.tsx
- blog/[slug]/page.tsx
- content/types.ts
- alerts/index.ts
- AgentDetailTabs.tsx
- AnselioLogo.tsx
- shopify.ts
- repull/inbound.ts
- package.json
- vector-store.ts
- booking-block.ts
- ChatTimeSlotPicker.tsx
- calendar/service.ts
- useChat.ts
- repull/client.ts
- process-message.ts
- updateAgentDeployment
- loadDeployAgent
- CustomButtonsEditor.tsx
- handlers.ts
- createKnowledgeFromUrl
- chart.tsx
- hostaway/client.ts
- DeployEmailManage.tsx
- retention.ts
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- repull/context.ts
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- AppIcon
- ThreeWaysSection.tsx
- logServerWarning
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- ActionCatalogIcon.tsx
- parseWebChatConfig
- book-appointment-action.ts
- NewAgentWizard.tsx
- MockCard
- whatsapp-config.ts
- list-org-leads.ts
- push/route.ts
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- verticals/index.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- registry.ts
- chat/transcribe/route.ts
- sessions.ts
- app/layout.tsx
- email-inbound-addresses.ts
- zernio/client.ts
- run-question.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- CreativityStep.tsx
- server/index.ts
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- AgentTestsPanel.tsx
- phone-settings.ts
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- zernio/inbound.ts
- storage.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- VoiceCallView.tsx
- signature.ts
- tabs.tsx
- middleware.ts
- channels.ts
- api-config.ts
- prisma.ts
- run-question.ts
- ToneStep.tsx
- actions/knowledge.ts
- mcp.json
- zernio/inbound.ts
- SuccessRateChart.tsx
- agent-templates.ts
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
- @prisma/client
- stats-bold.tsx
- getOrgKnowledgeDocs
- middleware.ts
- oauth-state.ts
- stats-bold.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- industry-cards.ts
- localization.ts
- shopify/callback/route.ts
- shopify/context.ts
- tool-dispatch.ts
- PhoneCallPreviewPanel.tsx
- detect-currency.ts
- extract-text.ts
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 333 edges
2. `AppIcon()` - 214 edges
3. `next-intl` - 173 edges
4. `react` - 154 edges
5. `getOrgPrismaId()` - 137 edges
6. `Button` - 131 edges
7. `next` - 113 edges
8. `Link` - 107 edges
9. `logServerWarning()` - 102 edges
10. `prisma` - 95 edges

## Surprising Connections (you probably didn't know these)
- `handlePhoneToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployPhoneManage.tsx → lib/actions/agents.ts
- `Tabs()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts
- `TabsContent()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts
- `TabsTrigger()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts
- `OnboardingPage()` --calls--> `AnselioLogo()`  [EXTRACTED]
  app/[locale]/onboarding/page.tsx → components/brand/AnselioLogo.tsx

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

## Communities (170 total, 18 thin omitted)

### Community 0 - "store-service.ts"
Cohesion: 0.13
Nodes (13): decryptToken(), getKey(), ShopifyStoreAuthFields, ShopifyTokenSet, __testing, policyBodyToPlainText(), ShopifyShopPolicy, buildShopifyPolicyContext() (+5 more)

### Community 1 - "next-intl"
Cohesion: 0.04
Nodes (65): AgentDetailError(), AgentNotFound(), StartStep(), StartStepProps, AgentsPage(), ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps (+57 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (62): ActionCatalogCard(), ActionCatalogCardProps, ActionCatalogIcon(), Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport, Bubble() (+54 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.05
Nodes (46): formSubmitSchema, POST(), CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField() (+38 more)

### Community 4 - "Button"
Cohesion: 0.04
Nodes (93): CompleteStep(), CompleteStepProps, LiveMonitorPage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), AttachedDocRow, DocRowActions(), FilesDialog() (+85 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.05
Nodes (69): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps (+61 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.08
Nodes (51): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+43 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.05
Nodes (63): AnalyticsPage(), buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton() (+55 more)

### Community 8 - "DeployChatWidgetManage.tsx"
Cohesion: 0.10
Nodes (27): buildChatWidgetDraft(), DeployWordPressManage(), Props, WidgetEmbedFromAgentProps, WidgetEmbedSnippetSection(), WidgetEmbedSnippetSectionProps, WordPressConfigTabId, WordPressConfigTabs() (+19 more)

### Community 9 - "sonner"
Cohesion: 0.07
Nodes (42): AgentDetailTabId, AgentDetailWithRelations, AGENT_TONES, AGENT_TYPES, AgentDetailAdvancedTabProps, CREATIVITY_LEVELS, AgentDetailSecurityTab(), handleHostnamesBlur() (+34 more)

### Community 10 - "Button"
Cohesion: 0.07
Nodes (31): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+23 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (29): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder (+21 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (21): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+13 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.18
Nodes (18): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), resolveVerticalPreset(), buildHotelBookingUrl(), computeNights(), formatIsoDate(), generateBookingReference() (+10 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.10
Nodes (37): getToolDefinitionsForAgent(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent() (+29 more)

### Community 16 - "about/page.tsx"
Cohesion: 0.12
Nodes (32): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+24 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (41): agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema (+33 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.13
Nodes (28): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+20 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 20 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 21 - "calendar/connect.ts"
Cohesion: 0.08
Nodes (46): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+38 more)

### Community 22 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (23): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+15 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.11
Nodes (24): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), Props (+16 more)

### Community 25 - "web-chat-config.ts"
Cohesion: 0.11
Nodes (34): AgentDetailPreviewTab(), Props, ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+26 more)

### Community 26 - "brand.ts"
Cohesion: 0.19
Nodes (14): LocaleLayout(), formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt(), BRAND_DOMAIN, BRAND_EMAILS, BRAND_LEGAL_ADDRESS, BRAND_LEGAL_NAME (+6 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 29 - "llms-files.ts"
Cohesion: 0.22
Nodes (13): GET(), revalidate, GET(), revalidate, localizedUrl(), buildLlmsFullTxt(), buildLlmsTxt(), faqSection() (+5 more)

### Community 30 - "vitest"
Cohesion: 0.22
Nodes (7): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail()

### Community 31 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.05
Nodes (93): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+85 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.14
Nodes (23): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+15 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidgetFloating.tsx"
Cohesion: 0.08
Nodes (32): DashboardLayout(), metadata, metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps (+24 more)

### Community 35 - "blog/[slug]/page.tsx"
Cohesion: 0.23
Nodes (14): BlogIndexPage(), BlogPostPage(), generateMetadata(), BlogLayout(), BlogTableOfContents(), ScrollProgress(), BLOG_HUB, BLOG_POSTS (+6 more)

### Community 36 - "content/types.ts"
Cohesion: 0.08
Nodes (38): generateMetadata(), ComparisonPage(), generateMetadata(), generateMetadata(), generateMetadata(), SolutionPage(), CONTENT_PATHS, sitemap() (+30 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.15
Nodes (26): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+18 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.18
Nodes (10): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES (+2 more)

### Community 40 - "shopify.ts"
Cohesion: 0.13
Nodes (31): GET(), DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema (+23 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (23): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES (+15 more)

### Community 42 - "package.json"
Cohesion: 0.04
Nodes (73): dependencies, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, geist@^1.7.2, googleapis@^172.0.0 (+65 more)

### Community 43 - "vector-store.ts"
Cohesion: 0.20
Nodes (15): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), generateEmbeddings(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge() (+7 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.10
Nodes (45): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals() (+37 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "calendar/service.ts"
Cohesion: 0.11
Nodes (27): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+19 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.10
Nodes (25): disconnectRepullAccount(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData (+17 more)

### Community 49 - "process-message.ts"
Cohesion: 0.09
Nodes (34): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+26 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.15
Nodes (22): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+14 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.07
Nodes (42): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployWhatsAppPage(), DeployWordPressPage(), AgentDetailPage() (+34 more)

### Community 52 - "CustomButtonsEditor.tsx"
Cohesion: 0.18
Nodes (15): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+7 more)

### Community 53 - "handlers.ts"
Cohesion: 0.09
Nodes (31): dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput(), computeMissingRequired() (+23 more)

### Community 54 - "createKnowledgeFromUrl"
Cohesion: 0.18
Nodes (13): onSubmit(), onSubmit(), createKnowledgeFromUrl(), isValidHttpUrl(), processPagesConcurrently(), fetchAndExtractText(), FetchedPage, fetchWithTimeout() (+5 more)

### Community 55 - "chart.tsx"
Cohesion: 0.19
Nodes (12): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent, ChartStyle(), ChartTooltipContent (+4 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "retention.ts"
Cohesion: 0.39
Nodes (7): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 59 - "zernio.ts"
Cohesion: 0.09
Nodes (35): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps, MessengerConfigTabId, MessengerConfigTabs() (+27 more)

### Community 60 - "health-check.ts"
Cohesion: 0.19
Nodes (21): processMessage(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+13 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "repull/context.ts"
Cohesion: 0.20
Nodes (16): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, buildPropertyContext() (+8 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.18
Nodes (22): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+14 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "AppIcon"
Cohesion: 0.04
Nodes (77): KnowledgeDocRow, KnowledgeStepProps, AgentTemplatesPage(), TemplatesClient(), MockSiteFrameProps, AgentDetailSecurityTabProps, ApiExamplesTabProps, LANGUAGES (+69 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "logServerWarning"
Cohesion: 0.07
Nodes (54): register(), importByocNumberToVapi(), removeByocNumberFromVapi(), isLocalhostUrl(), bindPhoneNumberAgent(), syncAssemblyAiAgent(), resolveEmbedOrigin(), ASSEMBLYAI_BYOC_VARS (+46 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+10 more)

### Community 72 - "ActionCatalogIcon.tsx"
Cohesion: 0.11
Nodes (16): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogIconProps (+8 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.09
Nodes (31): CollectLeadsActionDraft, CollectLeadsActionConfig, CollectLeadsFieldsConfig, CollectLeadsWhenToAsk, DEFAULT_FIELDS, LEAD_FIELD_KEYS, LeadFieldKey, LeadFieldRequirement (+23 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.15
Nodes (19): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), buildDateTimeContextSection(), resolvePromptTimeZone(), BookAppointmentCalendarProvider (+11 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.17
Nodes (17): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), getInitialWizardState(), initialWizardState (+9 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "whatsapp-config.ts"
Cohesion: 0.38
Nodes (4): e164PhoneSchema, formatWhatsappDisplay(), maskPhoneForDisplay(), WhatsAppReadinessInput

### Community 78 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 79 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.20
Nodes (14): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+6 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.09
Nodes (36): POST(), prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted() (+28 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "verticals/index.ts"
Cohesion: 0.17
Nodes (10): buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE, STAY_TIMEZONE, BookingKind (+2 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.07
Nodes (42): chatRequestSchema, POST(), POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle() (+34 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "registry.ts"
Cohesion: 0.08
Nodes (37): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+29 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.10
Nodes (34): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, POST() (+26 more)

### Community 88 - "sessions.ts"
Cohesion: 0.19
Nodes (11): InboxPage(), scheduleRefetch(), ConversationDetail, ConversationTicketSummary, DashboardStats, getInboxSessions(), getSessionMessages(), InboxMessage (+3 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.09
Nodes (20): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+12 more)

### Community 90 - "email-inbound-addresses.ts"
Cohesion: 0.22
Nodes (10): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+2 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.12
Nodes (18): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+10 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "CreativityStep.tsx"
Cohesion: 0.22
Nodes (6): CreativityStep(), CreativityStepProps, LEVELS, KnowledgeStep(), LanguagesStep(), SelectableCard()

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.24
Nodes (11): INDUSTRY_CARDS, IndustryCopy, useTypewriter(), IndustryStage(), IndustryStageClient, IndustryConversation(), IndustryStageClient(), Props (+3 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.14
Nodes (18): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+10 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.12
Nodes (23): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+15 more)

### Community 102 - "AgentTestsPanel.tsx"
Cohesion: 0.21
Nodes (17): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+9 more)

### Community 103 - "phone-settings.ts"
Cohesion: 0.22
Nodes (9): attachIds(), onSelectOrgDoc(), handleDetach(), attachKnowledgeDocToAgent(), detachKnowledgeDocFromAgent(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings() (+1 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.13
Nodes (24): DeployStubPage(), AgentDetailDeployTab(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployComingSoonPanel(), DeployComingSoonPanelProps, ChatWidgetHeroPreview() (+16 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.21
Nodes (16): POST(), deliverAlert(), formatHandoffAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation() (+8 more)

### Community 109 - "storage.ts"
Cohesion: 0.38
Nodes (8): handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, getKnowledgeBucketName(), getSupabaseAdmin()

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

### Community 114 - "VoiceCallView.tsx"
Cohesion: 0.16
Nodes (12): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView() (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "tabs.tsx"
Cohesion: 0.22
Nodes (9): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), class-variance-authority@^0.7.1, @radix-ui/react-tabs@^1.1.13, class-variance-authority (+1 more)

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
Cohesion: 0.18
Nodes (14): JUDGE_MODEL, MAX_AGENT_TEST_PROMPT_LENGTH, MAX_AGENT_TEST_QUESTIONS, PERSONA_VARIABLE_KEYS, AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply() (+6 more)

### Community 122 - "ToneStep.tsx"
Cohesion: 0.12
Nodes (5): TONE_OPTIONS, ToneStep(), ToneStepProps, CustomCard(), CustomCardProps

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.12
Nodes (28): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings() (+20 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 127 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 128 - "agent-templates.ts"
Cohesion: 0.29
Nodes (5): AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES, AgentTemplate, AgentTemplateCategory, AgentTemplateDefaults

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

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.17
Nodes (16): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions(), revalidateEmailDeploy() (+8 more)

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.19
Nodes (20): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+12 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.43
Nodes (7): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin()

### Community 142 - "health-check.ts"
Cohesion: 0.12
Nodes (25): GET(), maskKeypadEntries(), maybeRedactPii(), redactPii(), APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics (+17 more)

### Community 143 - "@prisma/client"
Cohesion: 0.16
Nodes (13): POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload (+5 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "getOrgKnowledgeDocs"
Cohesion: 0.67
Nodes (3): NewAgentPage(), ensureOrgDocsLoaded(), getOrgKnowledgeDocs()

### Community 146 - "middleware.ts"
Cohesion: 0.17
Nodes (11): defaultLocale, routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute (+3 more)

### Community 147 - "oauth-state.ts"
Cohesion: 0.25
Nodes (13): sendZernioWhatsAppFlowMessage(), asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "industry-cards.ts"
Cohesion: 0.50
Nodes (3): INDUSTRY_IDS, IndustryCardDef, IndustryId

### Community 163 - "shopify/callback/route.ts"
Cohesion: 0.18
Nodes (18): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), getAppOrigin(), stripTrailingSlash(), encryptToken() (+10 more)

### Community 166 - "shopify/context.ts"
Cohesion: 0.40
Nodes (5): buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput, ShopifyWidgetContext

### Community 167 - "tool-dispatch.ts"
Cohesion: 0.14
Nodes (25): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getToolHandler(), AssemblyAiHttpTool, dispatchAssemblyAiTool() (+17 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 182 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1148 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getOrgPrismaId` to `next-intl`, `cn`, `custom-form-action.ts`, `Button`, `ChatWidget.tsx`, `pricing/page.tsx`, `@prisma/client`, `sonner`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `health-check.ts`, `@prisma/client`, `about/page.tsx`, `brand.ts`, `middleware.ts`, `calendar/connect.ts`, `[locale]/page.tsx`, `brand.ts`, `vitest`, `BookAppointmentActionSheet.tsx`, `repull/connect.ts`, `ChatWidgetFloating.tsx`, `shopify/callback/route.ts`, `blog/[slug]/page.tsx`, `content/types.ts`, `AgentDetailTabs.tsx`, `tool-dispatch.ts`, `shopify.ts`, `AnselioLogo.tsx`, `package.json`, `useChat.ts`, `updateAgentDeployment`, `loadDeployAgent`, `detect-currency.ts`, `retention.ts`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `AppIcon`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `ActionCatalogIcon.tsx`, `push/route.ts`, `migrate-suggested-messages.ts`, `ChatWidgetFloating.tsx`, `gmail-connection.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `app/layout.tsx`, `email-inbound-addresses.ts`, `server/index.ts`, `with`, `updateAgentDeployment`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `VoiceCallView.tsx`, `middleware.ts`, `channels.ts`, `api-config.ts`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `store-service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `store-service.ts`, `next-intl`, `agent-templates.ts`, `custom-form-action.ts`, `Button`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `DeployChatWidgetManage.tsx`, `sonner`, `Button`, `DeployEmailManage.tsx`, `pricing/page.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `DeployEmailManage.tsx`, `health-check.ts`, `brand.ts`, `getOrgPrismaId`, `shopify/tools.ts`, `pipeline.ts`, `calendar/connect.ts`, `web-chat-config.ts`, `repull/connect.ts`, `AgentDetailTabs.tsx`, `shopify/context.ts`, `repull/inbound.ts`, `package.json`, `vector-store.ts`, `calendar/service.ts`, `process-message.ts`, `handlers.ts`, `DeployEmailManage.tsx`, `repull/context.ts`, `AgentDetailAgentTab.tsx`, `AppIcon`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `NewAgentWizard.tsx`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `verticals/index.ts`, `agent-chat-handler.ts`, `registry.ts`, `chat/transcribe/route.ts`, `sessions.ts`, `email-inbound-addresses.ts`, `CreativityStep.tsx`, `AgentTestsPanel.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `prisma.ts`, `ToneStep.tsx`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.04471744471744472 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `next-intl`, `Button`, `ChatWidget.tsx`, `pricing/page.tsx`, `DeployChatWidgetManage.tsx`, `sonner`, `Button`, `ConversationDetailSheet.tsx`, `about/page.tsx`, `stats-bold.tsx`, `[locale]/page.tsx`, `DeployHelpPageManage.tsx`, `BookAppointmentActionSheet.tsx`, `ChatWidgetFloating.tsx`, `blog/[slug]/page.tsx`, `AnselioLogo.tsx`, `PhoneCallPreviewPanel.tsx`, `ChatTimeSlotPicker.tsx`, `CustomButtonsEditor.tsx`, `chart.tsx`, `AgentDetailAgentTab.tsx`, `AppIcon`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `ActionCatalogIcon.tsx`, `CreativityStep.tsx`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `verify-ai-visibility.mjs`, `VoiceCallView.tsx`, `tabs.tsx`, `api-config.ts`, `ToneStep.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0670886075949367 - nodes in this community are weakly interconnected._