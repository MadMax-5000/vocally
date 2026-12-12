# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 794 files · ~384,525 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4501 nodes · 14369 edges · 173 communities (156 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7a3314b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- AppIcon
- sidebar.tsx
- CustomFormActionSheet.tsx
- AgentStackedCard.tsx
- ChatWidget.tsx
- engine.ts
- phone-connection.ts
- AgentDetailSecurityTab.tsx
- WhatsAppChatMock.tsx
- sonner
- package.json
- ChatWidgetFloating.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- Button
- brand.ts
- pricing/page.tsx
- registry.ts
- refunds/service.ts
- calendar/connect.ts
- calendar/service.ts
- dependencies
- custom-form-action.ts
- DeployChatWidgetManage.tsx
- brand.ts
- collect-leads-action.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- repull/client.ts
- DeployInstagramManage.tsx
- repull/connect.ts
- DotMatrixHands
- shopify/tools.ts
- AnselioLogo
- compare/page.tsx
- alerts/index.ts
- gmail-connection.ts
- ActionCatalogIcon.tsx
- shopify.ts
- updateAgentDeployment
- extract-text.ts
- ThreeWaysSection.tsx
- booking-block.ts
- ChatTimeSlotPicker.tsx
- DeployPhoneManage.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- ChatFloating.tsx
- routing.ts
- actions/knowledge.ts
- AgentLifecycle.tsx
- run-question.ts
- prisma.ts
- hostaway/client.ts
- billing/page.tsx
- CollectLeadsActionSheet.tsx
- ZernioConnectButton.tsx
- agent-security/constants.ts
- vapi-sip.ts
- list-org-leads.ts
- getOrgPrismaId
- AgentDetailAgentTab.tsx
- repull.ts
- parseWebChatConfig
- [locale]/page.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- session-handler.ts
- web-chat-config.ts
- pbxme/client.ts
- PhoneCallPreviewPanel.tsx
- MockCard
- ConversationDetailSheet.tsx
- sync-agent.ts
- app-url.ts
- migrate-suggested-messages.ts
- ZernioOAuthButton.tsx
- channels.ts
- plan-features.ts
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- zod
- InboxClient.tsx
- app/layout.tsx
- @clerk/nextjs
- zernio/client.ts
- run-question.ts
- tool-dispatch.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- chat-bot-v1.ts
- crawl-website.ts
- with
- whatsapp/service.ts
- storage.ts
- DashboardClient.tsx
- logServerWarning
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- whatsapp-settings.ts
- organization.ts
- AgentDetailSecurityTab
- llm.ts
- next.config.mjs
- loading-state.tsx
- stt.ts
- signature.ts
- BillingView.tsx
- robots.ts
- loadDeployAgent
- api-config.ts
- prisma.ts
- ChatTimeSlotPicker.tsx
- NewAgentWizard.tsx
- webhook-config.ts
- mcp.json
- zernio/inbound.ts
- ToneStep.tsx
- VoiceVisual.tsx
- widget-session-access.ts
- DeployChannelsClient.tsx
- save-lead.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- sip.ts
- next.config.mjs
- seed-product-assistant.ts
- LandingPricingSection.tsx
- pipeline.ts
- whatsapp-config.ts
- diagnostics.ts
- DeployWordPressManage.tsx
- stats-bold.tsx
- checkout/route.ts
- oauth-state.ts
- oauth-state.ts
- stats-bold.tsx
- CustomButtonsEditor
- agent-security/rate-limit.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- webhook-payload.ts
- email.ts
- useRouter
- AgentTestsPanel.tsx
- @hugeicons/react
- utils.ts
- DeployWhatsAppManage.tsx
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 348 edges
2. `AppIcon()` - 224 edges
3. `next-intl` - 178 edges
4. `react` - 164 edges
5. `getOrgPrismaId()` - 144 edges
6. `Button` - 133 edges
7. `next` - 114 edges
8. `Link` - 109 edges
9. `logServerWarning()` - 105 edges
10. `prisma` - 97 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `pageMetadata()`  [EXTRACTED]
  app/[locale]/blog/page.tsx → lib/seo/metadata.ts
- `DashboardLayout()` --calls--> `DashboardRouteLayout()`  [EXTRACTED]
  app/[locale]/dashboard/layout.tsx → components/dashboard/DashboardRouteLayout.tsx
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts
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
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`

## Communities (173 total, 17 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (30): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+22 more)

### Community 1 - "AppIcon"
Cohesion: 0.04
Nodes (81): AgentDetailError(), AgentNotFound(), KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage() (+73 more)

### Community 2 - "sidebar.tsx"
Cohesion: 0.07
Nodes (60): ESCALATION_LOGOS, EscalationIconStack(), AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon(), workspaceItems (+52 more)

### Community 3 - "CustomFormActionSheet.tsx"
Cohesion: 0.08
Nodes (53): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, ActionSheetList(), ActionSheetListItem(), ActionSheetListProps (+45 more)

### Community 4 - "AgentStackedCard.tsx"
Cohesion: 0.09
Nodes (25): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+17 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.08
Nodes (37): AiBotAvatar(), ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills() (+29 more)

### Community 6 - "engine.ts"
Cohesion: 0.08
Nodes (40): AiBotAvatarProps, Act, act(), AI_BOT_EMOTIONS, AI_BOT_MOTIONS, AI_BOT_SHAPES, AI_BOT_SVG, AiBot (+32 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.16
Nodes (28): PhoneNumbersTab(), connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri(), getMoroccanNumber(), importCarrierNumber(), importSipPhoneNumber() (+20 more)

### Community 8 - "AgentDetailSecurityTab.tsx"
Cohesion: 0.06
Nodes (47): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), save(), AgentDetailSecurityTabProps, hostnamesToText() (+39 more)

### Community 9 - "WhatsAppChatMock.tsx"
Cohesion: 0.12
Nodes (15): DARK_MARKDOWN_VARS, formatClock(), SheetAction(), SheetState, StatusBar(), SystemChip(), WhatsAppChatMock(), WhatsAppChatMockProps (+7 more)

### Community 10 - "sonner"
Cohesion: 0.08
Nodes (44): ChatInlineForm(), handleSubmit(), validate(), emptyFormField(), CustomFormFieldsEditor(), addField(), updateField(), CustomFormFieldsEditorProps (+36 more)

### Community 11 - "package.json"
Cohesion: 0.03
Nodes (82): dependencies, class-variance-authority@^0.7.1, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0 (+74 more)

### Community 12 - "ChatWidgetFloating.tsx"
Cohesion: 0.14
Nodes (15): parseWidgetLayout(), WidgetPage(), useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize (+7 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (20): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+12 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (27): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE (+19 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.16
Nodes (22): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiHttpTool, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent() (+14 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (55): ContactSalesPage(), SIDEBAR_FEATURES, CompleteStep(), CompleteStepProps, KnowledgePage(), ChatInlineFormProps, AddDocumentMenuContent(), AgentDetailKnowledgeTab() (+47 more)

### Community 17 - "brand.ts"
Cohesion: 0.06
Nodes (38): AgentAppointmentListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema, customButtonItemSchema, customFormFieldSchema (+30 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.16
Nodes (21): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, EnterprisePlanCard(), EnterprisePlanCardProps (+13 more)

### Community 19 - "registry.ts"
Cohesion: 0.08
Nodes (35): baseInput, ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT (+27 more)

### Community 20 - "refunds/service.ts"
Cohesion: 0.10
Nodes (27): approveRefundRequest(), listSchema, RefundRequestRow, RefundStatus, statusSchema, handleRequestRefund(), ResolvedRefundAction, evaluateRefund() (+19 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (36): GET(), encryptCalcomApiKey(), getCalcomMe(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken() (+28 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.08
Nodes (39): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, calcomApiBase(), CalcomEnvelope, CalcomEventType, calcomFetch() (+31 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "custom-form-action.ts"
Cohesion: 0.06
Nodes (45): formSubmitSchema, POST(), customFormRequestStore, handleShowCustomForm(), ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+37 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.09
Nodes (38): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetContentTab() (+30 more)

### Community 26 - "brand.ts"
Cohesion: 0.09
Nodes (37): GET(), revalidate, GET(), revalidate, LocaleLayout(), formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt() (+29 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (28): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+20 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.15
Nodes (18): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+10 more)

### Community 30 - "repull/client.ts"
Cohesion: 0.10
Nodes (26): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS (+18 more)

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.17
Nodes (15): DeployInstagramPage(), DeployInstagramManage(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+7 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.11
Nodes (29): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+21 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.17
Nodes (15): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+7 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.12
Nodes (26): ToolContext, listCustomerOrders(), searchOrders(), searchProducts(), ShopifyOrder, toShopifyCustomerGid(), store, formatOrder() (+18 more)

### Community 35 - "AnselioLogo"
Cohesion: 0.16
Nodes (13): metadata, OnboardingPage(), AnselioLogo(), AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES, SIZE_CLASS (+5 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.11
Nodes (36): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+28 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.06
Nodes (71): GET(), GET(), GET(), DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft() (+63 more)

### Community 39 - "ActionCatalogIcon.tsx"
Cohesion: 0.14
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, isActionImplemented() (+11 more)

### Community 40 - "shopify.ts"
Cohesion: 0.13
Nodes (33): GET(), DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props (+25 more)

### Community 41 - "updateAgentDeployment"
Cohesion: 0.17
Nodes (19): AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), handleEmailToggle(), DeployFeaturedCard() (+11 more)

### Community 42 - "extract-text.ts"
Cohesion: 0.17
Nodes (7): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 43 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.12
Nodes (41): handleListAvailableSlots(), parseYmd(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals() (+33 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.18
Nodes (12): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView() (+4 more)

### Community 46 - "DeployPhoneManage.tsx"
Cohesion: 0.19
Nodes (16): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+8 more)

### Community 47 - "useChat.ts"
Cohesion: 0.18
Nodes (17): POST(), requestSchema, POST(), requestSchema, getApiKey(), resolveAgentVoice(), splitText(), synthesizeSpeech() (+9 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.12
Nodes (32): repullChannelLabel(), getApiKey(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullRequest(), sendRepullConversationMessage() (+24 more)

### Community 49 - "llm.ts"
Cohesion: 0.12
Nodes (25): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+17 more)

### Community 50 - "ChatFloating.tsx"
Cohesion: 0.11
Nodes (26): ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps() (+18 more)

### Community 51 - "routing.ts"
Cohesion: 0.07
Nodes (35): CONTENT_PATHS, defaultLocale, Locale, locales, routing, BLOG_HUB, BLOG_POSTS, INTL_LOCALE (+27 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.10
Nodes (32): onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg(), chunkInsertRowsWithValidEmbeddings(), createFolderSchema (+24 more)

### Community 53 - "AgentLifecycle.tsx"
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 54 - "run-question.ts"
Cohesion: 0.14
Nodes (22): buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion(), RunAgentTestQuestionResult (+14 more)

### Community 55 - "prisma.ts"
Cohesion: 0.07
Nodes (39): getSvixHeaders(), POST(), POST(), PubSubEnvelope, prisma, plainTextFromInboundParts(), InboundEmailPayload, ResolvedEmailSession (+31 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tailwindcss@^3.4.17 (+21 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.29
Nodes (9): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), normId() (+1 more)

### Community 58 - "CollectLeadsActionSheet.tsx"
Cohesion: 0.15
Nodes (20): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, draftsEqual(), CollectLeadsActionSheet(), handleSave(), CollectLeadsActionSheetProps, formatLeadLabel(), formatRelativeTime() (+12 more)

### Community 59 - "ZernioConnectButton.tsx"
Cohesion: 0.27
Nodes (11): Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), handleDisconnect(), getAvailableZernioAccounts(), getZernioChannelsForAgent() (+3 more)

### Community 60 - "agent-security/constants.ts"
Cohesion: 0.17
Nodes (16): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, RATE_LIMIT_EXCEEDED_ERROR (+8 more)

### Community 61 - "vapi-sip.ts"
Cohesion: 0.18
Nodes (17): importByocNumberToVapi(), removeByocNumberFromVapi(), createByoSipCredential(), getVapiKey(), getVapiPhoneNumber(), getVapiWebhookUrl(), importByoPhoneNumber(), parseVapiNativeSipAgentId() (+9 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 63 - "getOrgPrismaId"
Cohesion: 0.10
Nodes (41): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleConnectCalcom(), handleDisconnect() (+33 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.13
Nodes (28): LanguagesStepProps, OPTIONS, AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow() (+20 more)

### Community 65 - "repull.ts"
Cohesion: 0.11
Nodes (29): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+21 more)

### Community 66 - "parseWebChatConfig"
Cohesion: 0.13
Nodes (23): actionSheetInputClass, buildRefundActionDraft(), RefundActionDraft, refundDraftsEqual(), MODES, RefundActionSheet(), handleSave(), RefundActionSheetProps (+15 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem (+14 more)

### Community 68 - "provision.ts"
Cohesion: 0.16
Nodes (26): register(), bindPhoneNumberAgent(), importPhoneNumber(), syncAssemblyAiAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv() (+18 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+10 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.14
Nodes (20): POST(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase() (+12 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.15
Nodes (17): CustomButtonActionConfig, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem(), parseCustomButtonActionConfig() (+9 more)

### Community 74 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 75 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.06
Nodes (52): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+44 more)

### Community 78 - "sync-agent.ts"
Cohesion: 0.10
Nodes (38): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), processMessage(), buildDateTimeContextSection(), resolvePromptTimeZone(), voiceBotSystemPromptV1() (+30 more)

### Community 79 - "app-url.ts"
Cohesion: 0.23
Nodes (15): actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), absoluteUrl(), getAppOrigin(), getRequestOrigin() (+7 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.20
Nodes (14): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+6 more)

### Community 81 - "ZernioOAuthButton.tsx"
Cohesion: 0.36
Nodes (5): InstagramSetupTabProps, Props, Props, ZernioOAuthButton(), checkSocialChannelsEnabled()

### Community 82 - "channels.ts"
Cohesion: 0.50
Nodes (6): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), RepullOtaChannel

### Community 83 - "plan-features.ts"
Cohesion: 0.14
Nodes (19): CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, isPhoneAddonEligible(), monthlyCallMinuteCap(), PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS, PHONE_OVERAGE_MAD (+11 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.06
Nodes (49): chatRequestSchema, POST(), chatRequestSchema, POST(), maybeRedactPii(), redactPii(), ProcessMessageResult, sessionTitlePrompt() (+41 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.14
Nodes (24): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+16 more)

### Community 87 - "zod"
Cohesion: 0.16
Nodes (22): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, ORIGIN_NOT_ALLOWED_ERROR (+14 more)

### Community 88 - "InboxClient.tsx"
Cohesion: 0.04
Nodes (80): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+72 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.08
Nodes (26): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, DashboardLayout() (+18 more)

### Community 90 - "@clerk/nextjs"
Cohesion: 0.21
Nodes (6): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance, @clerk/nextjs

### Community 91 - "zernio/client.ts"
Cohesion: 0.10
Nodes (27): handleConnect(), mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, existingProfileIdFromError(), getOrCreateZernioProfile(), initiateZernioOAuth() (+19 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "tool-dispatch.ts"
Cohesion: 0.19
Nodes (18): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getToolHandler(), dispatchAssemblyAiTool(), resolveLiveCallContext() (+10 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "chat-bot-v1.ts"
Cohesion: 0.12
Nodes (22): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+14 more)

### Community 97 - "crawl-website.ts"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 98 - "with"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "storage.ts"
Cohesion: 0.26
Nodes (11): handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId(), getKnowledgeBucketName() (+3 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.06
Nodes (48): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+40 more)

### Community 102 - "logServerWarning"
Cohesion: 0.07
Nodes (45): companySizeSchema, POST(), salesContactSchema, GET(), POST(), maskKeypadEntries(), applyEscalation(), createEscalationTicket() (+37 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.12
Nodes (18): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), BlogCard, BlogLayout(), BlogShare(), BlogTableOfContents() (+10 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.20
Nodes (13): DeployStubPage(), DeployComingSoonPanel(), DeployComingSoonPanelProps, DeployManageShell(), DeployStubManage(), DeployStubManageProps, DeployCatalogEntry, FEATURED_DEPLOYMENTS (+5 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (29): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), handleHelpPageToggle() (+21 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), recordDelivery(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation() (+9 more)

### Community 108 - "whatsapp-settings.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 109 - "organization.ts"
Cohesion: 0.21
Nodes (11): assertAgentBelongsToOrg(), createOrgEmailAddress(), createSchema, deleteOrgEmailAddress(), EmailInboundAgentOption, emailSchema, getEmailInboundSettings(), OrgEmailRow (+3 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 113 - "loading-state.tsx"
Cohesion: 0.17
Nodes (11): CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant, orbit (+3 more)

### Community 114 - "stt.ts"
Cohesion: 0.36
Nodes (7): POST(), requestSchema, getApiKey(), normalizeFormat(), parseSttFailure(), SttError, transcribeAudio()

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "BillingView.tsx"
Cohesion: 0.31
Nodes (7): BillingPage(), Props, PlanCtaInlineButton(), BillingPlan, BillingView(), PAID_PLANS, variantIdForPlan()

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "loadDeployAgent"
Cohesion: 0.13
Nodes (18): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployMessengerPage(), DashboardPage(), DeployApiManage(), handleApiToggle(), handleRegenerateToken() (+10 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.11
Nodes (27): buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), EscalationTrigger, AI_FAILURE, NEGATIVE_SENTIMENT (+19 more)

### Community 121 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.31
Nodes (6): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate()

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.10
Nodes (27): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+19 more)

### Community 123 - "webhook-config.ts"
Cohesion: 0.38
Nodes (9): createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret(), getRepullWebhookUrl(), registerWebhook() (+1 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 127 - "VoiceVisual.tsx"
Cohesion: 0.27
Nodes (7): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform(), framer-motion@^12.38.0, framer-motion

### Community 128 - "widget-session-access.ts"
Cohesion: 0.31
Nodes (7): POST(), uiBlockSchema, handleUiBlockAction(), authorizeWidgetSession(), WIDGET_SESSION_CHANNELS, WidgetSessionAccess, WidgetSessionAgent

### Community 129 - "DeployChannelsClient.tsx"
Cohesion: 0.22
Nodes (12): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+4 more)

### Community 130 - "save-lead.ts"
Cohesion: 0.17
Nodes (16): computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+8 more)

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
Cohesion: 0.13
Nodes (17): AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG, LANGUAGE_ORDER, TemplateAvatar() (+9 more)

### Community 136 - "sip.ts"
Cohesion: 0.42
Nodes (6): ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy, getAssemblyAiSipStrategy(), main()

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "LandingPricingSection.tsx"
Cohesion: 0.46
Nodes (6): LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan, formatPrice(), getLocalizedPlanMeta()

### Community 140 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 141 - "whatsapp-config.ts"
Cohesion: 0.38
Nodes (4): e164PhoneSchema, formatWhatsappDisplay(), maskPhoneForDisplay(), WhatsAppReadinessInput

### Community 142 - "diagnostics.ts"
Cohesion: 0.33
Nodes (6): APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem, PhoneDiagnosticStatus

### Community 143 - "DeployWordPressManage.tsx"
Cohesion: 0.09
Nodes (29): DeployWordPressPage(), ChatWidgetPreviewPanel(), DeployWordPressManage(), Props, WidgetEmbedFromAgentProps, WidgetEmbedSnippetSection(), WidgetEmbedSnippetSectionProps, WordPressConfigTabId (+21 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "checkout/route.ts"
Cohesion: 0.21
Nodes (10): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+2 more)

### Community 146 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 147 - "oauth-state.ts"
Cohesion: 0.25
Nodes (12): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), sendZernioBookingFlow() (+4 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "CustomButtonsEditor"
Cohesion: 0.40
Nodes (4): CustomButtonsEditor(), addButton(), updateButton(), emptyButton()

### Community 150 - "agent-security/rate-limit.ts"
Cohesion: 0.60
Nodes (3): consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests()

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 161 - "useRouter"
Cohesion: 0.18
Nodes (18): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+10 more)

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.08
Nodes (38): AgentDetailPage(), AgentDetailTabId, AgentDetailPreviewTab(), Props, AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl() (+30 more)

### Community 163 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 176 - "utils.ts"
Cohesion: 0.06
Nodes (36): CustomButtonsEditorProps, AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), ChatWidgetContentTabProps (+28 more)

### Community 179 - "DeployWhatsAppManage.tsx"
Cohesion: 0.19
Nodes (18): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+10 more)

## Knowledge Gaps
- **8 isolated node(s):** `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals`, `NODE_OPTIONS`, `USER_REQUESTED` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1208 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `app/layout.tsx` to `widget-session-access.ts`, `AppIcon`, `sidebar.tsx`, `DeployChannelsClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `package.json`, `brand.ts`, `refunds/service.ts`, `calendar/connect.ts`, `custom-form-action.ts`, `brand.ts`, `shopify/callback/route.ts`, `DeployMessengerManage.tsx`, `repull/connect.ts`, `useRouter`, `AgentTestsPanel.tsx`, `AnselioLogo`, `compare/page.tsx`, `gmail-connection.ts`, `ActionCatalogIcon.tsx`, `shopify.ts`, `updateAgentDeployment`, `ThreeWaysSection.tsx`, `ChatTimeSlotPicker.tsx`, `useChat.ts`, `routing.ts`, `actions/knowledge.ts`, `AgentLifecycle.tsx`, `DeployWhatsAppManage.tsx`, `prisma.ts`, `ZernioConnectButton.tsx`, `agent-security/constants.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `repull.ts`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ConversationDetailSheet.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `ZernioOAuthButton.tsx`, `agent-chat-handler.ts`, `web-chat-access.ts`, `zod`, `InboxClient.tsx`, `@clerk/nextjs`, `zernio/client.ts`, `tool-dispatch.ts`, `with`, `DashboardClient.tsx`, `logServerWarning`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `organization.ts`, `stt.ts`, `BillingView.tsx`, `robots.ts`, `loadDeployAgent`, `api-config.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **What connects `@playwright/mcp`, `@modelcontextprotocol/server-sequential-thinking`, `next/core-web-vitals` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `NewAgentWizard.tsx` to `save-lead.ts`, `CustomFormActionSheet.tsx`, `AgentStackedCard.tsx`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `AgentDetailSecurityTab.tsx`, `sonner`, `package.json`, `pipeline.ts`, `model-registry.ts`, `create-reservation-request.ts`, `DeployWordPressManage.tsx`, `Button`, `brand.ts`, `pricing/page.tsx`, `registry.ts`, `diagnostics.ts`, `calendar/connect.ts`, `calendar/service.ts`, `refunds/service.ts`, `custom-form-action.ts`, `DeployChatWidgetManage.tsx`, `shopify/callback/route.ts`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `useRouter`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `repull/inbound.ts`, `llm.ts`, `DeployWhatsAppManage.tsx`, `actions/knowledge.ts`, `run-question.ts`, `prisma.ts`, `billing/page.tsx`, `CollectLeadsActionSheet.tsx`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `web-chat-config.ts`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `channels.ts`, `agent-chat-handler.ts`, `zod`, `chat-bot-v1.ts`, `logServerWarning`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `organization.ts`, `AgentDetailSecurityTab`, `prisma.ts`, `ToneStep.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.03545066045066045 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `sidebar.tsx` to `AppIcon`, `DeployChannelsClient.tsx`, `CustomFormActionSheet.tsx`, `AgentStackedCard.tsx`, `ChatWidget.tsx`, `AgentDetailSecurityTab.tsx`, `WhatsAppChatMock.tsx`, `sonner`, `LandingPricingSection.tsx`, `ChatWidgetFloating.tsx`, `DeployWordPressManage.tsx`, `Button`, `stats-bold.tsx`, `CustomButtonsEditor`, `DeployChatWidgetManage.tsx`, `DeployMessengerManage.tsx`, `DeployInstagramManage.tsx`, `useRouter`, `AnselioLogo`, `compare/page.tsx`, `ActionCatalogIcon.tsx`, `updateAgentDeployment`, `ThreeWaysSection.tsx`, `ChatTimeSlotPicker.tsx`, `utils.ts`, `ChatFloating.tsx`, `DeployWhatsAppManage.tsx`, `CollectLeadsActionSheet.tsx`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `parseWebChatConfig`, `[locale]/page.tsx`, `twilio/client.ts`, `PhoneCallPreviewPanel.tsx`, `ConversationDetailSheet.tsx`, `InboxClient.tsx`, `with`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `DeployHelpPageManage.tsx`, `loading-state.tsx`, `api-config.ts`, `ChatTimeSlotPicker.tsx`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07140538786108407 - nodes in this community are weakly interconnected._