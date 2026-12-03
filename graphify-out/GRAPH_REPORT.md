# Graph Report - Vocally  (2026-12-03)

## Corpus Check
- 763 files · ~358,325 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4306 nodes · 13729 edges · 181 communities (158 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ce81b8e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store-service.ts
- next-intl
- cn
- vitest
- cn
- ChatWidget.tsx
- phone-connection.ts
- pricing/page.tsx
- DeployChatWidgetManage.tsx
- AgentDetailSecurityTab.tsx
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
- WidgetPageClient.tsx
- ChatFloating.tsx
- collect-leads-action.ts
- auth.ts
- brand.ts
- vitest
- BookAppointmentActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- ChatWidgetFloating.tsx
- json-ld.ts
- content/types.ts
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
- repull/client.ts
- process-message.ts
- updateAgentDeployment
- loadDeployAgent
- authorizeWebChatRequest
- vitest
- pricing/page.tsx
- pbxme/client.ts
- hostaway/client.ts
- DeployEmailManage.tsx
- shopify/client.ts
- zernio.ts
- health-check.ts
- suggested-messages-action.ts
- repull/context.ts
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- HelpPageSettingsTab.tsx
- ThreeWaysSection.tsx
- logServerWarning
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- ActionCatalogIcon.tsx
- custom-button-action.ts
- book-appointment-action.ts
- NewAgentWizard.tsx
- MockCard
- package.json
- list-org-leads.ts
- logServerError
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
- session-handler.ts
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
- DeployInstagramManage.tsx
- zernio/inbound.ts
- DeployWhatsAppManage.tsx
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
- HostawayDeployPage.tsx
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
- ui-block/route.ts
- stats-bold.tsx
- getOrgKnowledgeDocs
- middleware.ts
- oauth-state.ts
- stats-bold.tsx
- LandingPricingSection.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- industry-cards.ts
- localization.ts
- @deepgram/sdk@^5.2.0
- lucide-react
- shopify/callback/route.ts
- @radix-ui/react-tooltip
- DeployApiManage.tsx
- shopify/context.ts
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
- react-markdown
- detect-currency.ts
- remark-breaks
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
- `generateMetadata()` --calls--> `localizedPageMetadata()`  [EXTRACTED]
  app/[locale]/legal/page.tsx → lib/seo/metadata.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `Tabs()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts
- `TabsContent()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts
- `TabsTrigger()` --calls--> `cn()`  [EXTRACTED]
  components/ui/tabs.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`

## Communities (181 total, 23 thin omitted)

### Community 0 - "store-service.ts"
Cohesion: 0.16
Nodes (9): ShopifyStoreAuthFields, ShopifyTokenSet, __testing, policyBodyToPlainText(), ShopifyShopPolicy, buildShopifyPolicyContext(), ShopifyInstallInput, ShopifyStoreSettings (+1 more)

### Community 1 - "next-intl"
Cohesion: 0.04
Nodes (69): AgentDetailError(), AgentNotFound(), KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage() (+61 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (45): DashboardLayout(), metadata, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems (+37 more)

### Community 3 - "vitest"
Cohesion: 0.10
Nodes (24): formSubmitSchema, POST(), maybeNotifyCompleteLead(), resolveFormUi(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+16 more)

### Community 4 - "cn"
Cohesion: 0.04
Nodes (84): LiveMonitorPage(), ActionCatalogCard(), ActionCatalogCardProps, ActionCatalogIcon(), ESCALATION_LOGOS, EscalationIconStack(), AVATAR_PALETTE, CHANNEL_META (+76 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (46): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant() (+38 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.09
Nodes (40): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+32 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.12
Nodes (24): buildCtaLabels(), PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan, BillingView() (+16 more)

### Community 8 - "DeployChatWidgetManage.tsx"
Cohesion: 0.08
Nodes (43): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetEmbedSection() (+35 more)

### Community 9 - "AgentDetailSecurityTab.tsx"
Cohesion: 0.05
Nodes (46): AgentDetailTabId, AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), save(), AgentDetailSecurityTabProps (+38 more)

### Community 10 - "Button"
Cohesion: 0.05
Nodes (56): AgentCardMetaFooter(), enumTranslationKey(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), AttachedDocRow, DocRowActions(), FilesDialog(), formatRowDate() (+48 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (29): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder (+21 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (25): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+17 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.16
Nodes (19): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+11 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.18
Nodes (18): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), resolveVerticalPreset(), buildHotelBookingUrl(), computeNights(), formatIsoDate(), generateBookingReference() (+10 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.09
Nodes (42): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+34 more)

### Community 16 - "about/page.tsx"
Cohesion: 0.11
Nodes (35): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+27 more)

### Community 17 - "brand.ts"
Cohesion: 0.04
Nodes (65): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), agentDetailInclude (+57 more)

### Community 18 - "getOrgPrismaId"
Cohesion: 0.12
Nodes (31): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), GET() (+23 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 20 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 21 - "calendar/connect.ts"
Cohesion: 0.12
Nodes (33): resolveRedirectUri(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken(), encryptCalendlyToken(), exchangeCalendlyCode() (+25 more)

### Community 22 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): HomePage(), FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem, FaqList(), PlusIcon() (+13 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.07
Nodes (46): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), handleHelpPageToggle() (+38 more)

### Community 25 - "WidgetPageClient.tsx"
Cohesion: 0.18
Nodes (17): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, MockSiteFrame(), AgentDetailPreviewTab() (+9 more)

### Community 26 - "ChatFloating.tsx"
Cohesion: 0.11
Nodes (25): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+17 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.16
Nodes (18): decryptToken(), getKey(), applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh() (+10 more)

### Community 29 - "brand.ts"
Cohesion: 0.09
Nodes (29): GET(), revalidate, GET(), revalidate, generateMetadata(), LegalNoticePage(), formatToolDefinitions(), ProductAssistantPromptContext (+21 more)

### Community 30 - "vitest"
Cohesion: 0.22
Nodes (7): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail()

### Community 31 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.04
Nodes (119): CompleteStep(), CompleteStepProps, ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty() (+111 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.14
Nodes (23): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+15 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "ChatWidgetFloating.tsx"
Cohesion: 0.17
Nodes (12): ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize, ChatWidgetProps, DockStage, getStoredPopupDismissed(), LAUNCHER_MAX_WIDTH, setStoredPopupDismissed() (+4 more)

### Community 35 - "json-ld.ts"
Cohesion: 0.12
Nodes (27): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), generateMetadata(), LocaleLayout(), generateMetadata(), BlogLayout() (+19 more)

### Community 36 - "content/types.ts"
Cohesion: 0.11
Nodes (23): CONTENT_PATHS, sitemap(), BLOG_HUB, BLOG_POSTS, INTL_LOCALE, COMPARISONS, COMPARE_HUB, SOLUTIONS_HUB (+15 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.12
Nodes (29): GET(), buildEmailDraft(), EmailChannelConfig, getEmailChannelConfig(), parseLabelIds(), getGmailClientByEmail(), getGmailConnectionForAgent(), connectGmailForAgent() (+21 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.11
Nodes (20): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+12 more)

### Community 40 - "shopify.ts"
Cohesion: 0.20
Nodes (21): DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify(), emptyShopifySettings() (+13 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.14
Nodes (23): getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES (+15 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, @clerk/nextjs@^6.33.0, date-fns@^4.1.0, googleapis@^172.0.0, next@^14.2.32, next-intl@^4.13.1, @prisma/client@^6.16.0, @radix-ui/react-dialog@^1.1.15 (+29 more)

### Community 43 - "vector-store.ts"
Cohesion: 0.22
Nodes (14): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), generateEmbeddings(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge() (+6 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.09
Nodes (47): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), handleShowBookingPicker(), ChatMessagePayload, HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess (+39 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "calendar/service.ts"
Cohesion: 0.07
Nodes (44): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+36 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.10
Nodes (25): disconnectRepullAccount(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData (+17 more)

### Community 49 - "process-message.ts"
Cohesion: 0.11
Nodes (27): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+19 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.12
Nodes (29): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+21 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.05
Nodes (50): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployShopifyPage(), DeployWhatsAppPage(), DeployWordPressPage() (+42 more)

### Community 52 - "authorizeWebChatRequest"
Cohesion: 0.32
Nodes (6): GET(), querySchema, GET(), paramsSchema, querySchema, authorizeWebChatRequest()

### Community 53 - "vitest"
Cohesion: 0.07
Nodes (42): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+34 more)

### Community 54 - "pricing/page.tsx"
Cohesion: 0.13
Nodes (23): PAID_CARD_PLANS, PlanPricingCard(), PlanPricingCardProps, CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS (+15 more)

### Community 55 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.12
Nodes (20): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+12 more)

### Community 58 - "shopify/client.ts"
Cohesion: 0.15
Nodes (18): isThrottled(), retryAfterMs(), ShopifyCostStatus, shopifyGraphql(), ShopifyGraphqlEnvelope, ShopifyGraphqlError, throttleWaitMs(), getShopifyApiVersion() (+10 more)

### Community 59 - "zernio.ts"
Cohesion: 0.09
Nodes (35): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps, MessengerConfigTabId, MessengerConfigTabs() (+27 more)

### Community 60 - "health-check.ts"
Cohesion: 0.20
Nodes (20): processMessage(), InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress() (+12 more)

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
Cohesion: 0.16
Nodes (24): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+16 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "HelpPageSettingsTab.tsx"
Cohesion: 0.06
Nodes (31): ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), ChatWidgetContentTab(), ChatWidgetContentTabProps, chatWidgetFieldInputClass, chatWidgetFieldTextareaClass, ChatWidgetSettingRow() (+23 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "logServerWarning"
Cohesion: 0.10
Nodes (44): moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), bindPhoneNumberAgent(), assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv() (+36 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.17
Nodes (16): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+8 more)

### Community 72 - "ActionCatalogIcon.tsx"
Cohesion: 0.11
Nodes (16): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogIconProps (+8 more)

### Community 73 - "custom-button-action.ts"
Cohesion: 0.17
Nodes (13): buttonsEqual(), CustomButtonActionDraft, draftsEqual(), CustomButtonActionConfig, CustomButtonItem, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL (+5 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.12
Nodes (27): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), buildDateTimeContextSection(), resolvePromptTimeZone(), getToolHandler() (+19 more)

### Community 75 - "NewAgentWizard.tsx"
Cohesion: 0.17
Nodes (17): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), getInitialWizardState(), initialWizardState (+9 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "package.json"
Cohesion: 0.06
Nodes (30): clsx@^2.1.1, cmdk@^1.1.1, geist@^1.7.2, motion@^13.2.0, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-label@^2.1.8, @radix-ui/react-separator@^1.1.8 (+22 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 79 - "logServerError"
Cohesion: 0.23
Nodes (9): GET(), GET(), GET(), POST(), PubSubEnvelope, decodePubSubData(), getPushAudience(), verifyPubSubPushToken() (+1 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.14
Nodes (19): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), buildCustomButtonActionDraft(), handleSave(), updateCustomButtonActionSettings(), resolveCustomFormAction() (+11 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.16
Nodes (20): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), getToolDefinitionsForAgent(), monthlyCallMinuteCap(), vapiDialedIdentities(), buildMinutesExhaustedMessage() (+12 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 83 - "verticals/index.ts"
Cohesion: 0.17
Nodes (10): buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE, STAY_TIMEZONE, BookingKind (+2 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.08
Nodes (36): chatRequestSchema, POST(), POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle() (+28 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "registry.ts"
Cohesion: 0.08
Nodes (34): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+26 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.11
Nodes (31): POST(), transcribeRequestSchema, POST(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE (+23 more)

### Community 88 - "sessions.ts"
Cohesion: 0.16
Nodes (15): AnalyticsPage(), InboxPage(), scheduleRefetch(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, DashboardStats, getDashboardStats() (+7 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.11
Nodes (17): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, GoogleAnalytics() (+9 more)

### Community 90 - "email-inbound-addresses.ts"
Cohesion: 0.22
Nodes (10): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+2 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.12
Nodes (18): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+10 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "session-handler.ts"
Cohesion: 0.17
Nodes (18): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+10 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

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
Cohesion: 0.13
Nodes (20): handleVisibility(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom() (+12 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.09
Nodes (36): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+28 more)

### Community 102 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 103 - "phone-settings.ts"
Cohesion: 0.22
Nodes (9): attachIds(), onSelectOrgDoc(), handleDetach(), attachKnowledgeDocToAgent(), detachKnowledgeDocFromAgent(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings() (+1 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.10
Nodes (32): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+24 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployInstagramManage.tsx"
Cohesion: 0.32
Nodes (6): Props, InstagramConfigTabId, Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.21
Nodes (16): POST(), deliverAlert(), formatHandoffAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation() (+8 more)

### Community 108 - "DeployWhatsAppManage.tsx"
Cohesion: 0.18
Nodes (13): Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps, Bubble(), PreviewViewport, WhatsAppDmPreviewPanel(), WhatsAppDmPreviewPanelProps (+5 more)

### Community 109 - "storage.ts"
Cohesion: 0.33
Nodes (9): handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId(), getKnowledgeBucketName() (+1 more)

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
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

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
Nodes (51): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, handleSave(), updateEscalationActionSettings(), maskKeypadEntries(), applyEscalation(), buildTriggerLabels() (+43 more)

### Community 121 - "run-question.ts"
Cohesion: 0.25
Nodes (10): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion() (+2 more)

### Community 122 - "ToneStep.tsx"
Cohesion: 0.12
Nodes (5): TONE_OPTIONS, ToneStep(), ToneStepProps, CustomCard(), CustomCardProps

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (36): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit() (+28 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.24
Nodes (8): register(), isLocalhostUrl(), resolveEmbedOrigin(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, CRITICAL_VARS, PHONE_DEPLOY_VARS, validateEnv()

### Community 127 - "SuccessRateChart.tsx"
Cohesion: 0.31
Nodes (8): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry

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
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.16
Nodes (17): LanguagesStepProps, OPTIONS, AgentCardMetaFooterProps, CARD_AVATAR_SIZE, humanizeEnum(), LANGUAGE_FLAG, LANGUAGE_ORDER, TemplateAvatar() (+9 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "DeployEmailManage.tsx"
Cohesion: 0.18
Nodes (17): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions(), revalidateEmailDeploy() (+9 more)

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.20
Nodes (18): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, draftsEqual(), draftToSavePayload(), EmailDraft, EmailConfigTabId (+10 more)

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 142 - "health-check.ts"
Cohesion: 0.13
Nodes (21): maybeRedactPii(), redactPii(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult (+13 more)

### Community 143 - "ui-block/route.ts"
Cohesion: 0.60
Nodes (4): POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession()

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

### Community 149 - "LandingPricingSection.tsx"
Cohesion: 0.42
Nodes (6): LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan, formatPrice(), getLocalizedPlanMeta()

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
Cohesion: 0.17
Nodes (19): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), getAppOrigin(), stripTrailingSlash(), encryptToken() (+11 more)

### Community 165 - "DeployApiManage.tsx"
Cohesion: 0.50
Nodes (6): buildAgentChatApiUrl(), ApiSampleLanguage, buildApiCurlSample(), buildApiFetchSample(), buildApiPythonSample(), buildApiSample()

### Community 166 - "shopify/context.ts"
Cohesion: 0.40
Nodes (5): buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput, ShopifyWidgetContext

### Community 167 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 168 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 182 - "extract-text.ts"
Cohesion: 0.20
Nodes (5): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, mammoth

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1149 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `store-service.ts`, `agent-templates.ts`, `vitest`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `pricing/page.tsx`, `DeployChatWidgetManage.tsx`, `AgentDetailSecurityTab.tsx`, `Button`, `DeployEmailManage.tsx`, `shopify/tools.ts`, `model-registry.ts`, `create-reservation-request.ts`, `health-check.ts`, `brand.ts`, `getOrgPrismaId`, `pipeline.ts`, `calendar/connect.ts`, `DeployHelpPageManage.tsx`, `BookAppointmentActionSheet.tsx`, `repull/connect.ts`, `DeployApiManage.tsx`, `AgentDetailTabs.tsx`, `shopify/context.ts`, `repull/inbound.ts`, `dependencies`, `vector-store.ts`, `booking-block.ts`, `calendar/service.ts`, `process-message.ts`, `updateAgentDeployment`, `loadDeployAgent`, `vitest`, `DeployEmailManage.tsx`, `repull/context.ts`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `custom-button-action.ts`, `book-appointment-action.ts`, `NewAgentWizard.tsx`, `package.json`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `verticals/index.ts`, `agent-chat-handler.ts`, `registry.ts`, `sessions.ts`, `email-inbound-addresses.ts`, `CreativityStep.tsx`, `AgentVariablesSheet.tsx`, `AgentTestsPanel.tsx`, `updateAgentDeployment`, `DeployInstagramManage.tsx`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `channels.ts`, `prisma.ts`, `ToneStep.tsx`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.04476170030055818 - nodes in this community are weakly interconnected._
- **Why does `next` connect `getOrgPrismaId` to `next-intl`, `cn`, `vitest`, `cn`, `ChatWidget.tsx`, `@prisma/client`, `AgentDetailSecurityTab.tsx`, `DeployEmailManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `ui-block/route.ts`, `assemblyai/client.ts`, `about/page.tsx`, `brand.ts`, `middleware.ts`, `[locale]/page.tsx`, `WidgetPageClient.tsx`, `brand.ts`, `vitest`, `BookAppointmentActionSheet.tsx`, `repull/connect.ts`, `ChatWidgetFloating.tsx`, `shopify/callback/route.ts`, `json-ld.ts`, `content/types.ts`, `AgentDetailTabs.tsx`, `AnselioLogo.tsx`, `shopify.ts`, `dependencies`, `calendar/service.ts`, `useChat.ts`, `updateAgentDeployment`, `loadDeployAgent`, `authorizeWebChatRequest`, `detect-currency.ts`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `ActionCatalogIcon.tsx`, `package.json`, `logServerError`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `sessions.ts`, `app/layout.tsx`, `email-inbound-addresses.ts`, `session-handler.ts`, `server/index.ts`, `with`, `updateAgentDeployment`, `zernio/inbound.ts`, `seed.ts`, `verify-ai-visibility.mjs`, `middleware.ts`, `channels.ts`, `api-config.ts`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08346134152585766 - nodes in this community are weakly interconnected._
- **Why does `react` connect `next-intl` to `cn`, `cn`, `ChatWidget.tsx`, `phone-connection.ts`, `pricing/page.tsx`, `@prisma/client`, `AgentDetailSecurityTab.tsx`, `Button`, `DeployChatWidgetManage.tsx`, `DeployEmailManage.tsx`, `ConversationDetailSheet.tsx`, `seed-product-assistant.ts`, `getOrgPrismaId`, `[locale]/page.tsx`, `DeployHelpPageManage.tsx`, `WidgetPageClient.tsx`, `ChatFloating.tsx`, `collect-leads-action.ts`, `BookAppointmentActionSheet.tsx`, `DotMatrixHands`, `ChatWidgetFloating.tsx`, `json-ld.ts`, `AnselioLogo.tsx`, `PhoneCallPreviewPanel.tsx`, `dependencies`, `ChatTimeSlotPicker.tsx`, `loadDeployAgent`, `pricing/page.tsx`, `zernio.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `HelpPageSettingsTab.tsx`, `ThreeWaysSection.tsx`, `twilio/client.ts`, `NewAgentWizard.tsx`, `package.json`, `list-org-leads.ts`, `app/layout.tsx`, `shopify/callback/route.ts`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentTestsPanel.tsx`, `updateAgentDeployment`, `DeployInstagramManage.tsx`, `DeployWhatsAppManage.tsx`, `verify-ai-visibility.mjs`, `tabs.tsx`, `zernio/inbound.ts`, `HostawayDeployPage.tsx`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.09885057471264368 - nodes in this community are weakly interconnected._