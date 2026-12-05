# Graph Report - Anselio  (2026-12-04)

## Corpus Check
- 767 files · ~361,673 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4315 nodes · 13751 edges · 175 communities (153 shown, 22 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c2415e9`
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
- pricing/page.tsx
- WidgetEmbedSnippetSection.tsx
- AppIcon
- Button
- shopify/tools.ts
- ConversationDetailSheet.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- react
- brand.ts
- plan-features.ts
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
- DeployMessengerManage.tsx
- vitest
- BookAppointmentActionSheet.tsx
- repull/connect.ts
- DotMatrixHands
- vitest
- blog/[slug]/page.tsx
- compare/page.tsx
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
- CustomButtonsEditor.tsx
- handlers.ts
- language-router.ts
- chart.tsx
- hostaway/client.ts
- billing/page.tsx
- retention.ts
- zernio.ts
- prisma.ts
- suggested-messages-action.ts
- EscalationsActionSheet.tsx
- webhook-payload.ts
- AgentDetailAgentTab.tsx
- repull.ts
- Button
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
- WordPressSetupTab.tsx
- list-org-leads.ts
- app-url.ts
- migrate-suggested-messages.ts
- session-handler.ts
- tools/types.ts
- verticals/index.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- collect-leads-action.ts
- chat/transcribe/route.ts
- sessions.ts
- app/layout.tsx
- email-inbound-addresses.ts
- zernio/client.ts
- run-question.ts
- vapi-sip.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- DeployInstagramManage.tsx
- server/index.ts
- with
- whatsapp/service.ts
- AgentVariablesSheet.tsx
- AgentDetailAnalyticsTab.tsx
- AgentDetailTabs.tsx
- AgentDetailAdvancedTab.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- pbxme/client.ts
- zernio/inbound.ts
- CustomFormActionSheet.tsx
- calendar-connection.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- BillingView.tsx
- VoiceCallView.tsx
- signature.ts
- package.json
- i18n/config.ts
- WhatsAppSettingsTab.tsx
- api-config.ts
- prisma.ts
- checkout/route.ts
- NewAgentWizard.tsx
- actions/knowledge.ts
- mcp.json
- zernio/inbound.ts
- ResolutionChart.tsx
- SuccessRateChart.tsx
- AgentDetailAnalyticsTab.tsx
- MockCard
- validation.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- next.config.mjs
- next.config.mjs
- seed-product-assistant.ts
- LandingPricingSection.tsx
- DeployEmailManage.tsx
- analytics/page.tsx
- health-check.ts
- @prisma/client
- stats-bold.tsx
- HeroVoiceSpheres.tsx
- @hugeicons/react
- oauth-state.ts
- stats-bold.tsx
- date-fns
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- @deepgram/sdk@^5.2.0
- @radix-ui/react-label
- @radix-ui/react-popover
- remark-gfm
- oauth-state.ts
- tailwind-merge
- assemblyai/tools.ts
- PhoneCallPreviewPanel.tsx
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
- `CardDescription` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardFooter` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `CardTitle` --calls--> `cn()`  [EXTRACTED]
  components/ui/card.tsx → lib/utils.ts
- `DropdownMenuSubContent` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `SelectGroup()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`

## Communities (175 total, 22 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (28): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), encryptToken(), getKey(), ShopifyStoreAuthFields (+20 more)

### Community 1 - "next-intl"
Cohesion: 0.13
Nodes (30): AgentDetailError(), AgentNotFound(), ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader(), ChatWidgetManageHeaderProps, DeployFeaturedCard(), DeployFeaturedCardProps (+22 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (69): LogoMark(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+61 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.06
Nodes (47): formSubmitSchema, POST(), CustomFormPreviewProps, customFormRequestStore, handleShowCustomForm(), resolveFormUi(), ChatMessagePayload, handleFormSubmit() (+39 more)

### Community 4 - "InboxClient.tsx"
Cohesion: 0.07
Nodes (48): LiveMonitorPage(), ReservationsPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, DisabledFilterChip(), formatDurationDisplay() (+40 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.05
Nodes (52): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant() (+44 more)

### Community 6 - "phone-connection.ts"
Cohesion: 0.08
Nodes (45): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+37 more)

### Community 7 - "pricing/page.tsx"
Cohesion: 0.17
Nodes (17): buildCtaLabels(), generateMetadata(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, EnterprisePlanCard() (+9 more)

### Community 8 - "WidgetEmbedSnippetSection.tsx"
Cohesion: 0.08
Nodes (31): ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiResponse, ApiTryPanel(), ApiTryPanelProps (+23 more)

### Community 9 - "AppIcon"
Cohesion: 0.06
Nodes (54): MockSiteFrame(), MockSiteFrameProps, FilesDialog(), ModalHeader(), TextDialog(), UrlDialog(), AgentDetailSecurityTab(), handleHostnamesBlur() (+46 more)

### Community 10 - "Button"
Cohesion: 0.05
Nodes (59): NewAgentPage(), AgentCardMetaFooter(), enumTranslationKey(), AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), ensureOrgDocsLoaded(), onSelectOrgDoc() (+51 more)

### Community 11 - "shopify/tools.ts"
Cohesion: 0.12
Nodes (23): fetchProductByHandle(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct, store, formatOrder() (+15 more)

### Community 12 - "ConversationDetailSheet.tsx"
Cohesion: 0.09
Nodes (34): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+26 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (20): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+12 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.16
Nodes (20): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), parseLanguage(), resolveAlertSettings(), resolveVerticalPreset(), buildHotelBookingUrl(), computeNights() (+12 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.09
Nodes (43): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+35 more)

### Community 16 - "react"
Cohesion: 0.10
Nodes (26): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+18 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (45): DeployApiPage(), ApiConfigTabId, DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props, agentVariableUpsertSchema, agentVoiceSchema (+37 more)

### Community 18 - "plan-features.ts"
Cohesion: 0.15
Nodes (19): CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, isPhoneAddonEligible(), monthlyCallMinuteCap(), PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS, PHONE_PACK_INCLUDED_MINUTES (+11 more)

### Community 19 - "webhook-config.ts"
Cohesion: 0.15
Nodes (24): createRepullConnectSession(), createRepullWebhook(), disconnectRepullAccount(), getApiKey(), getRepullConnectionStatus(), getRepullConversation(), getRepullProperty(), getRepullReservation() (+16 more)

### Community 20 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 21 - "calendar/connect.ts"
Cohesion: 0.09
Nodes (43): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET(), absoluteUrl() (+35 more)

### Community 22 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (22): generateMetadata(), HomePage(), AgentLifecycle(), AgentLifecycleClient, LifecycleStep, BookDemoLink(), BookDemoLinkProps, FinalCtaSection() (+14 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (28): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, NavLinkItem(), agentDetailInclude, AgentDetailWithRelations, Props (+20 more)

### Community 25 - "web-chat-config.ts"
Cohesion: 0.07
Nodes (56): metadata, parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, buildChatWidgetDraft(), ChatWidgetDraft (+48 more)

### Community 26 - "brand.ts"
Cohesion: 0.06
Nodes (49): GET(), revalidate, GET(), revalidate, AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS (+41 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "auth.ts"
Cohesion: 0.11
Nodes (30): decryptToken(), applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest() (+22 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.14
Nodes (19): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+11 more)

### Community 30 - "vitest"
Cohesion: 0.14
Nodes (13): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail(), resetRepullSendRateLimitForTests() (+5 more)

### Community 31 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.13
Nodes (29): ActionSheetField(), ActionSheetList(), ActionSheetListItem(), buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleSave() (+21 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.12
Nodes (25): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+17 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "vitest"
Cohesion: 0.15
Nodes (18): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+10 more)

### Community 35 - "blog/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): BlogIndexPage(), BlogPostPage(), generateMetadata(), OnboardingPage(), AnselioLogo(), BlogCard, BlogIndex(), BlogLayout() (+16 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.12
Nodes (33): AboutPage(), generateMetadata(), ComparePage(), CRITERIA, FIT_ITEMS, ComparisonPage(), generateMetadata(), ContactSalesPage() (+25 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (22): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), ResolvedAlertSettings, alertCopy(), AR, COPY (+14 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.15
Nodes (25): GET(), GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent() (+17 more)

### Community 39 - "AnselioLogo.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 40 - "shopify.ts"
Cohesion: 0.14
Nodes (31): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+23 more)

### Community 41 - "repull/inbound.ts"
Cohesion: 0.17
Nodes (22): repullChannelLabel(), buildPropertyContext(), buildRepullAiContext(), buildReservationContext(), formatDate(), guestName(), line(), truncate() (+14 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, @clerk/nextjs@^6.33.0, clsx@^2.1.1, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0, mammoth@^1.12.0, next@^14.2.32 (+30 more)

### Community 43 - "vector-store.ts"
Cohesion: 0.22
Nodes (14): loadKnowledgeContext(), RunAgentTestQuestionResult, embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext() (+6 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.12
Nodes (42): handleBookAppointment(), handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult (+34 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.36
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 46 - "calendar/service.ts"
Cohesion: 0.11
Nodes (29): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse (+21 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (26): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+18 more)

### Community 48 - "repull/client.ts"
Cohesion: 0.10
Nodes (20): REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData, RepullConnectionAction, RepullConnectionHost, RepullConnectionListResponse (+12 more)

### Community 49 - "process-message.ts"
Cohesion: 0.12
Nodes (26): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+18 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (24): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+16 more)

### Community 51 - "loadDeployAgent"
Cohesion: 0.18
Nodes (12): DeployChatWidgetPage(), DeployHelpPagePage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), redirect, getAIAgentById(), loadDeployAgent() (+4 more)

### Community 52 - "CustomButtonsEditor.tsx"
Cohesion: 0.19
Nodes (19): ActionSheetEmpty(), ActionSheetEnableRow(), buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet() (+11 more)

### Community 53 - "handlers.ts"
Cohesion: 0.16
Nodes (17): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+9 more)

### Community 54 - "language-router.ts"
Cohesion: 0.16
Nodes (17): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), getHandoffPhoneNumber(), buildMinutesExhaustedMessage(), buildMinutesNudge(), handleAssistantRequest() (+9 more)

### Community 55 - "chart.tsx"
Cohesion: 0.19
Nodes (12): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegend, ChartLegendContent, ChartStyle(), ChartTooltipContent (+4 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.18
Nodes (13): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), BillingPage() (+5 more)

### Community 58 - "retention.ts"
Cohesion: 0.46
Nodes (6): GET(), updateAgentSecuritySettings(), deleteSessionsByIds(), isRetentionDays(), purgeExpiredConversations(), purgeExpiredSessionsForAgent()

### Community 59 - "zernio.ts"
Cohesion: 0.14
Nodes (25): InstagramSetupTab(), InstagramSetupTabProps, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props (+17 more)

### Community 60 - "prisma.ts"
Cohesion: 0.08
Nodes (38): GET(), getSvixHeaders(), POST(), prisma, plainTextFromInboundParts(), InboundEmailPayload, ResolvedEmailSession, fetchResendReceivedEmail() (+30 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 62 - "EscalationsActionSheet.tsx"
Cohesion: 0.15
Nodes (20): ActionSheetEnableRowProps, ActionSheetFieldProps, actionSheetInputClass, ActionSheetListProps, ActionSheetSectionProps, ActionSheetSettingsGroupProps, ActionSheetShell(), ActionSheetShellProps (+12 more)

### Community 63 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.17
Nodes (21): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+13 more)

### Community 65 - "repull.ts"
Cohesion: 0.10
Nodes (33): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+25 more)

### Community 66 - "Button"
Cohesion: 0.05
Nodes (56): CompleteStep(), CompleteStepProps, AgentsPage(), ActionSheetToggleRow(), CustomButtonsEditor(), addButton(), updateButton(), CustomButtonsEditorProps (+48 more)

### Community 67 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 68 - "logServerWarning"
Cohesion: 0.15
Nodes (31): moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), assertAssemblyAiPhoneEnv(), assertPhoneDeployEnv(), logServerWarning(), forwardDid(), provisionMoroccanDid() (+23 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.21
Nodes (11): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+3 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.17
Nodes (16): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+8 more)

### Community 72 - "ActionCatalogIcon.tsx"
Cohesion: 0.13
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+11 more)

### Community 73 - "parseWebChatConfig"
Cohesion: 0.16
Nodes (17): CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem() (+9 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.17
Nodes (16): BookAppointmentActionDraft, buildDateTimeContextSection(), resolvePromptTimeZone(), BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE, DEFAULT_DURATION_MINUTES (+8 more)

### Community 75 - "TemplateStackedCard.tsx"
Cohesion: 0.13
Nodes (18): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), CARD_AVATAR_SIZE, humanizeEnum() (+10 more)

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "WordPressSetupTab.tsx"
Cohesion: 0.16
Nodes (14): messagesByLocale, useDeploySitesMessages(), WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab(), WordPressEmbedTabProps, WordPressInstallTab() (+6 more)

### Community 78 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 79 - "app-url.ts"
Cohesion: 0.22
Nodes (14): POST(), PubSubEnvelope, getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri() (+6 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "session-handler.ts"
Cohesion: 0.19
Nodes (17): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+9 more)

### Community 82 - "tools/types.ts"
Cohesion: 0.14
Nodes (17): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+9 more)

### Community 83 - "verticals/index.ts"
Cohesion: 0.18
Nodes (9): CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE, STAY_TIMEZONE, BookingKind, CollectionField (+1 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.07
Nodes (42): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle() (+34 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "collect-leads-action.ts"
Cohesion: 0.10
Nodes (28): CollectLeadsActionDraft, AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput (+20 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.08
Nodes (41): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, POST() (+33 more)

### Community 88 - "sessions.ts"
Cohesion: 0.21
Nodes (10): InboxPage(), scheduleRefetch(), ConversationDetail, ConversationTicketSummary, getInboxSessions(), getSessionMessages(), InboxMessage, InboxSession (+2 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.07
Nodes (32): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, DashboardLayout() (+24 more)

### Community 90 - "email-inbound-addresses.ts"
Cohesion: 0.21
Nodes (11): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+3 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (15): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, ZernioAccount, ZernioError, ZernioErrorDetails, ZernioProfile (+7 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "vapi-sip.ts"
Cohesion: 0.17
Nodes (16): ImportSipNumberOptions, ImportSipResult, createNativeSipPhoneNumber(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), parseVapiNativeSipAgentId(), sipGatewayHost() (+8 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "DeployInstagramManage.tsx"
Cohesion: 0.17
Nodes (14): DeployInstagramPage(), DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps (+6 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.17
Nodes (15): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+7 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "AgentVariablesSheet.tsx"
Cohesion: 0.27
Nodes (11): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+3 more)

### Community 101 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.16
Nodes (19): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+11 more)

### Community 102 - "AgentDetailTabs.tsx"
Cohesion: 0.06
Nodes (54): AgentDetailTabId, AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone() (+46 more)

### Community 103 - "AgentDetailAdvancedTab.tsx"
Cohesion: 0.11
Nodes (30): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, emptyFormField(), newFieldId(), CustomFormFieldsEditor(), addField() (+22 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.12
Nodes (28): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+20 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession() (+9 more)

### Community 108 - "CustomFormActionSheet.tsx"
Cohesion: 0.24
Nodes (15): ActionSheetSection(), ActionSheetSettingsGroup(), buildCustomFormActionDraft(), CustomFormActionDraft, draftsEqual(), fieldsEqual(), validateCustomFormDraft(), CustomFormActionSheet() (+7 more)

### Community 109 - "calendar-connection.ts"
Cohesion: 0.19
Nodes (15): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+7 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "seed.ts"
Cohesion: 0.19
Nodes (14): DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual (+6 more)

### Community 113 - "BillingView.tsx"
Cohesion: 0.21
Nodes (11): PlanCtaInlineButton(), BillingView(), PAID_PLANS, PHONE_OVERAGE_MAD, PHONE_PACK_MONTHLY_MAD_CENTS, defaultLabelForPlan(), enterpriseCta(), PaidPlan (+3 more)

### Community 114 - "VoiceCallView.tsx"
Cohesion: 0.39
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "package.json"
Cohesion: 0.06
Nodes (30): class-variance-authority@^0.7.1, @clerk/localizations@^4.12.0, cmdk@^1.1.1, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-switch@^1.2.6, @radix-ui/react-tabs@^1.1.13 (+22 more)

### Community 117 - "i18n/config.ts"
Cohesion: 0.07
Nodes (33): PRIVATE_PATHS, PRIVATE_SEGMENTS, defaultLocale, Locale, locales, routing, AI_AGENTS, AiAgent (+25 more)

### Community 118 - "WhatsAppSettingsTab.tsx"
Cohesion: 0.08
Nodes (38): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+30 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.08
Nodes (51): applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), EscalationDecision (+43 more)

### Community 121 - "checkout/route.ts"
Cohesion: 0.21
Nodes (10): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+2 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.05
Nodes (31): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+23 more)

### Community 123 - "actions/knowledge.ts"
Cohesion: 0.05
Nodes (61): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), handleDelete(), onSubmit(), onSubmit(), onSubmit() (+53 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "ResolutionChart.tsx"
Cohesion: 0.24
Nodes (10): monthLabel(), Props, ResolutionChart(), Sample, SERIES, smoothPath(), TICKS, useReducedMotion() (+2 more)

### Community 127 - "SuccessRateChart.tsx"
Cohesion: 0.18
Nodes (10): BentoShowcase(), logos, clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries() (+2 more)

### Community 128 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.24
Nodes (8): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, AgentAnalytics, getAgentAnalytics(), recharts@^3.8.1, recharts

### Community 129 - "MockCard"
Cohesion: 0.20
Nodes (15): DashIn(), MockCard(), InProgressMark(), PassedMark(), QUESTIONS, TestVisual(), EmailVisual(), PARA_1 (+7 more)

### Community 130 - "validation.ts"
Cohesion: 0.24
Nodes (8): register(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiSecretAndAppUrl(), CRITICAL_VARS, PHONE_DEPLOY_VARS, validateEnv()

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
Cohesion: 0.24
Nodes (11): LanguagesStepProps, OPTIONS, AgentCardMetaFooterProps, LANGUAGE_FLAG, LANGUAGE_ORDER, CHANNEL_META, @prisma/client, ArabicFlag() (+3 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.21
Nodes (9): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp(), EASE_OUT (+1 more)

### Community 139 - "LandingPricingSection.tsx"
Cohesion: 0.39
Nodes (6): LandingPricingSection(), yearlyPrice(), PricingPlan, formatPrice(), getLocalizedPlanMeta(), PlanMeta

### Community 140 - "DeployEmailManage.tsx"
Cohesion: 0.10
Nodes (37): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+29 more)

### Community 141 - "analytics/page.tsx"
Cohesion: 0.43
Nodes (5): AgentDetailPage(), AnalyticsPage(), getDashboardStats(), getViewerPlan(), ANALYTICS_ENABLED

### Community 142 - "health-check.ts"
Cohesion: 0.12
Nodes (23): GET(), maskKeypadEntries(), maybeRedactPii(), redactPii(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat() (+15 more)

### Community 143 - "@prisma/client"
Cohesion: 0.24
Nodes (8): POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "HeroVoiceSpheres.tsx"
Cohesion: 0.29
Nodes (4): BASE_SPHERES, HeroVoiceSpheres(), SlotValues, slotValues()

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
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1150 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `shopify/callback/route.ts`, `custom-form-action.ts`, `[[...sign-in]]/page.tsx`, `phone-connection.ts`, `WidgetEmbedSnippetSection.tsx`, `AppIcon`, `Button`, `shopify/tools.ts`, `DeployEmailManage.tsx`, `model-registry.ts`, `create-reservation-request.ts`, `@prisma/client`, `analytics/page.tsx`, `brand.ts`, `health-check.ts`, `pipeline.ts`, `calendar/connect.ts`, `DeployHelpPageManage.tsx`, `web-chat-config.ts`, `vitest`, `repull/connect.ts`, `AgentDetailTabs.tsx`, `repull/inbound.ts`, `dependencies`, `vector-store.ts`, `calendar/service.ts`, `process-message.ts`, `handlers.ts`, `billing/page.tsx`, `prisma.ts`, `EscalationsActionSheet.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `inbound/route.ts`, `parseWebChatConfig`, `book-appointment-action.ts`, `TemplateStackedCard.tsx`, `list-org-leads.ts`, `migrate-suggested-messages.ts`, `tools/types.ts`, `verticals/index.ts`, `agent-chat-handler.ts`, `collect-leads-action.ts`, `chat/transcribe/route.ts`, `sessions.ts`, `email-inbound-addresses.ts`, `DeployInstagramManage.tsx`, `AgentDetailTabs.tsx`, `AgentDetailAdvancedTab.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `AgentDetailSecurityTab`, `BillingView.tsx`, `package.json`, `WhatsAppSettingsTab.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `actions/knowledge.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09672830725462304 - nodes in this community are weakly interconnected._
- **Why does `next` connect `app/layout.tsx` to `shopify/callback/route.ts`, `next-intl`, `custom-form-action.ts`, `InboxClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `AppIcon`, `DeployEmailManage.tsx`, `analytics/page.tsx`, `health-check.ts`, `@prisma/client`, `assemblyai/client.ts`, `ConversationDetailSheet.tsx`, `HeroVoiceSpheres.tsx`, `brand.ts`, `calendar/connect.ts`, `[locale]/page.tsx`, `web-chat-config.ts`, `brand.ts`, `DeployMessengerManage.tsx`, `vitest`, `repull/connect.ts`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `AgentDetailTabs.tsx`, `shopify.ts`, `dependencies`, `useChat.ts`, `updateAgentDeployment`, `loadDeployAgent`, `billing/page.tsx`, `retention.ts`, `zernio.ts`, `prisma.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `ThreeWaysSection.tsx`, `inbound/route.ts`, `ActionCatalogIcon.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `session-handler.ts`, `agent-chat-handler.ts`, `chat/transcribe/route.ts`, `email-inbound-addresses.ts`, `server/index.ts`, `with`, `AgentDetailTabs.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `calendar-connection.ts`, `seed.ts`, `package.json`, `i18n/config.ts`, `WhatsAppSettingsTab.tsx`, `api-config.ts`, `NewAgentWizard.tsx`, `actions/knowledge.ts`, `SuccessRateChart.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `next-intl` be split into smaller, more focused modules?**
  _Cohesion score 0.12705882352941175 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next-intl` to `AgentDetailAnalyticsTab.tsx`, `cn`, `custom-form-action.ts`, `InboxClient.tsx`, `phone-connection.ts`, `@prisma/client`, `pricing/page.tsx`, `AppIcon`, `Button`, `WidgetEmbedSnippetSection.tsx`, `DeployEmailManage.tsx`, `analytics/page.tsx`, `ConversationDetailSheet.tsx`, `LandingPricingSection.tsx`, `stats-bold.tsx`, `brand.ts`, `HeroVoiceSpheres.tsx`, `[locale]/page.tsx`, `DeployHelpPageManage.tsx`, `web-chat-config.ts`, `brand.ts`, `DeployMessengerManage.tsx`, `BookAppointmentActionSheet.tsx`, `blog/[slug]/page.tsx`, `compare/page.tsx`, `AnselioLogo.tsx`, `shopify.ts`, `PhoneCallPreviewPanel.tsx`, `dependencies`, `next.config.mjs`, `loadDeployAgent`, `CustomButtonsEditor.tsx`, `zernio.ts`, `EscalationsActionSheet.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `Button`, `ThreeWaysSection.tsx`, `sms-connection.ts`, `ActionCatalogIcon.tsx`, `WordPressSetupTab.tsx`, `list-org-leads.ts`, `sessions.ts`, `app/layout.tsx`, `DeployInstagramManage.tsx`, `with`, `AgentVariablesSheet.tsx`, `AgentDetailAnalyticsTab.tsx`, `AgentDetailTabs.tsx`, `AgentDetailAdvancedTab.tsx`, `updateAgentDeployment`, `CustomFormActionSheet.tsx`, `seed.ts`, `BillingView.tsx`, `VoiceCallView.tsx`, `package.json`, `i18n/config.ts`, `WhatsAppSettingsTab.tsx`, `NewAgentWizard.tsx`, `actions/knowledge.ts`, `ResolutionChart.tsx`, `SuccessRateChart.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0606942889137738 - nodes in this community are weakly interconnected._