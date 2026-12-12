# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 793 files · ~384,141 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 34 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4500 nodes · 14352 edges · 172 communities (146 shown, 26 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d066954`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shopify/callback/route.ts
- AppIcon
- sidebar.tsx
- custom-form-action.ts
- AgentStackedCard.tsx
- ChatWidget.tsx
- engine.ts
- phone-connection.ts
- WidgetEmbedSnippetSection.tsx
- WhatsAppChatMock.tsx
- AgentDetailAdvancedTab
- package.json
- load-widget-settings.ts
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- KnowledgeBaseClient.tsx
- brand.ts
- pricing/page.tsx
- registry.ts
- refunds/service.ts
- calendar/connect.ts
- calendar/service.ts
- dependencies
- prisma.ts
- DeployChatWidgetManage.tsx
- brand.ts
- collect-leads-action.ts
- gmail-connection.ts
- react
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
- dependencies
- ThreeWaysSection.tsx
- booking-block.ts
- ChatTimeSlotPicker.tsx
- DeployPhoneManage.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- repull/inbound.ts
- routing.ts
- actions/knowledge.ts
- AgentLifecycle.tsx
- EmailConnectionTab.tsx
- inbound/route.ts
- hostaway/client.ts
- billing/page.tsx
- policy.test.ts
- zernio.ts
- push/route.ts
- SkeletonBlock
- list-org-leads.ts
- getOrgPrismaId
- AgentDetailAgentTab.tsx
- repull.ts
- BookAppointmentActionSheet.tsx
- [locale]/page.tsx
- provision.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- session-handler.ts
- web-chat-config.ts
- book-appointment-action.ts
- PhoneCallPreviewPanel.tsx
- MockCard
- ConversationDetailSheet.tsx
- language-router.ts
- app-url.ts
- migrate-suggested-messages.ts
- MessengerConfigTabs.tsx
- channels.ts
- analytics/page.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- chat/transcribe/route.ts
- LiveMonitorClient.tsx
- app/layout.tsx
- shopify/__tests__/tools.test.ts
- zernio/client.ts
- run-question.ts
- tool-dispatch.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- chat-bot-v1.ts
- server/index.ts
- with
- whatsapp/service.ts
- repull/context.ts
- DashboardClient.tsx
- logServerError
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- whatsapp-settings.ts
- AgentDetailKnowledgeTab.tsx
- AgentDetailSecurityTab
- llm.ts
- next.config.mjs
- InboxClient.tsx
- AgentDetailTabs.tsx
- signature.ts
- detect-currency.ts
- robots.ts
- loadDeployAgent
- api-config.ts
- prisma.ts
- date-fns
- NewAgentWizard.tsx
- @deepgram/sdk@^5.2.0
- mcp.json
- zernio/inbound.ts
- ToneStep.tsx
- VoiceVisual.tsx
- @radix-ui/react-avatar
- DeployChannelsClient.tsx
- collect-leads-action.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- @radix-ui/react-checkbox
- next.config.mjs
- seed-product-assistant.ts
- @radix-ui/react-dropdown-menu
- @radix-ui/react-radio-group
- @radix-ui/react-separator
- @radix-ui/react-tooltip
- DeployWordPressManage.tsx
- stats-bold.tsx
- checkout/route.ts
- remark-gfm
- oauth-state.ts
- stats-bold.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- webhook-payload.ts
- CustomButtonActionSheet.tsx
- AgentTestsPanel.tsx
- SuccessRateChart.tsx
- sendEmail
- SuggestedMessagesActionSheet.tsx
- DeployApiManage.tsx
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 346 edges
2. `AppIcon()` - 224 edges
3. `next-intl` - 178 edges
4. `react` - 163 edges
5. `getOrgPrismaId()` - 144 edges
6. `Button` - 133 edges
7. `next` - 114 edges
8. `Link` - 109 edges
9. `logServerWarning()` - 105 edges
10. `prisma` - 97 edges

## Surprising Connections (you probably didn't know these)
- `SelectGroup()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectLabel()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectSeparator()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `onSubmit()` --calls--> `uploadKnowledgeFiles()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailKnowledgeTab.tsx → lib/actions/knowledge.ts
- `onSubmit()` --calls--> `createKnowledgeFromUrl()`  [EXTRACTED]
  components/dashboard/agent-detail/AgentDetailKnowledgeTab.tsx → lib/actions/knowledge.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`

## Communities (172 total, 26 thin omitted)

### Community 0 - "shopify/callback/route.ts"
Cohesion: 0.06
Nodes (56): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+48 more)

### Community 1 - "AppIcon"
Cohesion: 0.04
Nodes (75): KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps, AgentsPage(), HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell() (+67 more)

### Community 2 - "sidebar.tsx"
Cohesion: 0.06
Nodes (67): DashboardLayout(), metadata, AgentDetailTopbar(), AgentDetailTopbarProps, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+59 more)

### Community 3 - "custom-form-action.ts"
Cohesion: 0.08
Nodes (41): ActionSheetList(), ActionSheetSettingsGroup(), buildCustomFormActionDraft(), CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId() (+33 more)

### Community 4 - "AgentStackedCard.tsx"
Cohesion: 0.08
Nodes (31): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+23 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.04
Nodes (86): useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatFloating(), ChatFloatingProps, formatDuration() (+78 more)

### Community 6 - "engine.ts"
Cohesion: 0.08
Nodes (40): AiBotAvatarProps, Act, act(), AI_BOT_EMOTIONS, AI_BOT_MOTIONS, AI_BOT_SHAPES, AI_BOT_SVG, AiBot (+32 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.10
Nodes (44): PhoneNumbersTab(), connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri(), getMoroccanNumber(), importCarrierNumber(), importSipPhoneNumber() (+36 more)

### Community 8 - "WidgetEmbedSnippetSection.tsx"
Cohesion: 0.07
Nodes (29): ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiSetupTabProps, StatusPill(), ApiResponse, ApiTryPanel() (+21 more)

### Community 9 - "WhatsAppChatMock.tsx"
Cohesion: 0.08
Nodes (30): AiBotAvatar(), ChatTrace(), ChatTraceProps, humanTool(), renderTranscript(), Bubble(), DARK_MARKDOWN_VARS, formatClock() (+22 more)

### Community 10 - "AgentDetailAdvancedTab"
Cohesion: 0.30
Nodes (12): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+4 more)

### Community 11 - "package.json"
Cohesion: 0.06
Nodes (30): clsx@^2.1.1, lucide-react@^1.43.0, motion@^13.2.0, @radix-ui/react-label@^2.1.8, @radix-ui/react-popover@^1.1.15, @radix-ui/react-slot@^1.2.4, @radix-ui/react-switch@^1.2.6, @radix-ui/react-tabs@^1.1.13 (+22 more)

### Community 12 - "load-widget-settings.ts"
Cohesion: 0.32
Nodes (10): metadata, parseWidgetLayout(), WidgetPage(), loadPublicWidgetPageData(), PublicWidgetPageData, getWebChatWidgetConfig(), ResolvedWebChatWidgetSettings, resolveWebChatWidgetSettings() (+2 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.13
Nodes (23): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+15 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.10
Nodes (28): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS (+20 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.07
Nodes (48): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AgentGuardrailSettings, buildGuardrailPromptSection(), buildDateTimeContextSection() (+40 more)

### Community 16 - "KnowledgeBaseClient.tsx"
Cohesion: 0.06
Nodes (53): CompleteStep(), CompleteStepProps, ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, AGENT_TONES, AGENT_TYPES (+45 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (55): agentDetailInclude, AgentAppointmentListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema, customButtonItemSchema (+47 more)

### Community 18 - "pricing/page.tsx"
Cohesion: 0.06
Nodes (54): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+46 more)

### Community 19 - "registry.ts"
Cohesion: 0.10
Nodes (28): ALL_TOOL_DEFINITIONS, BOOK_APPOINTMENT, CHECK_ORDER_STATUS, CREATE_RESERVATION_REQUEST, CREATE_TICKET, LIST_AVAILABLE_SLOTS, LOOKUP_ACCOUNT, REQUEST_REFUND (+20 more)

### Community 20 - "refunds/service.ts"
Cohesion: 0.16
Nodes (18): approveRefundRequest(), listSchema, RefundRequestRow, RefundStatus, statusSchema, handleRequestRefund(), executeRefundRequest(), fail() (+10 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.16
Nodes (24): encryptCalcomApiKey(), getCalcomMe(), connectCalcomForAgent(), connectCalendlyForAgent(), connectGoogleCalendarForAgent(), disconnectCalendarForAgent(), requireAgent(), setCalendarProviderOnAction() (+16 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.08
Nodes (35): calcomApiBase(), CalcomEnvelope, CalcomEventType, calcomFetch(), CalcomRawEventType, CalcomRequestInit, createCalcomClient(), errorMessage() (+27 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "prisma.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.13
Nodes (25): buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps, ChatWidgetEmbedSection() (+17 more)

### Community 26 - "brand.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), revalidate, LocaleLayout(), BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext (+29 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "gmail-connection.ts"
Cohesion: 0.18
Nodes (19): GET(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), createOAuth2Client() (+11 more)

### Community 29 - "react"
Cohesion: 0.08
Nodes (40): buildEscalationsActionDraft(), draftsEqual(), EscalationsActionDraft, TRIGGER_FIELD_MAP, EscalationsActionSheetProps, AgentDetailWithRelations, AgentDetailDeployTab(), handleFeaturedToggle() (+32 more)

### Community 30 - "repull/client.ts"
Cohesion: 0.11
Nodes (18): REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE, REPULL_BOOKING_PROVIDERS, REPULL_OTA_PROVIDERS, RepullAccountDisconnectedData, RepullConnectionAction, RepullConnectionHost, RepullConnectionListResponse (+10 more)

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.13
Nodes (16): DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, InstagramConfigTabId, InstagramConfigTabs(), InstagramConfigTabsProps, Bubble() (+8 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.18
Nodes (16): listRepullConnections(), normalizeRepullProvider(), AccountInput, completeRepullConnectSession(), handleRepullAccountDisconnectedEvent(), markRepullConnectSessionAbandoned(), pickAccountFromStatus(), reconcileRepullAccount() (+8 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.13
Nodes (27): getShopifySessionStore(), fetchProductByHandle(), listCustomerOrders(), searchOrders(), searchProducts(), ShopifyProduct, toShopifyCustomerGid(), formatOrder() (+19 more)

### Community 35 - "AnselioLogo"
Cohesion: 0.16
Nodes (13): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+5 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.10
Nodes (41): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+33 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.11
Nodes (26): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+18 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.17
Nodes (22): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), handleEmailToggle(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload() (+14 more)

### Community 39 - "ActionCatalogIcon.tsx"
Cohesion: 0.10
Nodes (21): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+13 more)

### Community 40 - "shopify.ts"
Cohesion: 0.11
Nodes (35): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+27 more)

### Community 41 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (20): DeployApiPage(), ApiConfigTabId, ApiConfigTabs(), DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props, handleWebChatToggle() (+12 more)

### Community 42 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @clerk/localizations@^4.12.0, @clerk/nextjs@^6.33.0, cmdk@^1.1.1, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0, hazeglow@^0.6.1 (+31 more)

### Community 43 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.13
Nodes (37): handleListAvailableSlots(), parseYmd(), handleShowBookingPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), createGoogleCalendarClient(), addCivilDays() (+29 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.11
Nodes (18): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), AudioPlayer(), formatDuration() (+10 more)

### Community 46 - "DeployPhoneManage.tsx"
Cohesion: 0.17
Nodes (17): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, CallTimer(), PhoneCallPreviewPanel() (+9 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (24): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+16 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.19
Nodes (15): disconnectRepullAccount(), getApiKey(), getRepullConnectionStatus(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullConnectProviderPath() (+7 more)

### Community 49 - "llm.ts"
Cohesion: 0.09
Nodes (32): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+24 more)

### Community 50 - "repull/inbound.ts"
Cohesion: 0.20
Nodes (13): handleRepullInbound(), hasRecentIdenticalOutbound(), HUMAN_TAKEOVER_STATUSES, messageTimestamp(), openRepullSession(), pickInboundMessage(), RepullInboundResult, TERMINAL_SESSION_STATUSES (+5 more)

### Community 51 - "routing.ts"
Cohesion: 0.07
Nodes (35): generateMetadata(), DashboardPage(), CONTENT_PATHS, defaultLocale, Locale, locales, redirect, routing (+27 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.05
Nodes (59): KnowledgePage(), onSubmit(), DocActionsSelect(), handleDelete(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg() (+51 more)

### Community 53 - "AgentLifecycle.tsx"
Cohesion: 0.24
Nodes (10): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, DeployChannels(), DeployChannelsClient, ChannelStep, SectionPlaceholder(), SectionPlaceholderProps (+2 more)

### Community 54 - "EmailConnectionTab.tsx"
Cohesion: 0.15
Nodes (17): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), EmailConnectionTabProps, formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions() (+9 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "billing/page.tsx"
Cohesion: 0.29
Nodes (8): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), planFromVariantId()

### Community 58 - "policy.test.ts"
Cohesion: 0.29
Nodes (8): ResolvedRefundAction, evaluateRefund(), RefundDecision, RefundOrderSnapshot, toCents(), action, base, order

### Community 59 - "zernio.ts"
Cohesion: 0.17
Nodes (22): Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props, ZernioOAuthButton(), handleConnect() (+14 more)

### Community 60 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 61 - "SkeletonBlock"
Cohesion: 0.15
Nodes (19): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+11 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.09
Nodes (28): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, FilterChip(), formatLeadDate(), LeadsClient() (+20 more)

### Community 63 - "getOrgPrismaId"
Cohesion: 0.07
Nodes (59): querySchema, paramsSchema, querySchema, actionsRedirect(), GET(), GET(), actionsRedirect(), GET() (+51 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.11
Nodes (33): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), ApiSetupTab() (+25 more)

### Community 65 - "repull.ts"
Cohesion: 0.07
Nodes (48): GET(), GET(), GET(), dynamic, POST(), runtime, DeployAirbnbPage(), DeployBookingPage() (+40 more)

### Community 66 - "BookAppointmentActionSheet.tsx"
Cohesion: 0.06
Nodes (62): isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetField(), ActionSheetFieldProps, ActionSheetListItem(), ActionSheetListProps (+54 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (24): HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, ProductAssistantWidget(), FinalCtaSection(), conversations, InboxPreview(), navigation (+16 more)

### Community 68 - "provision.ts"
Cohesion: 0.07
Nodes (50): register(), bindPhoneNumberAgent(), importPhoneNumber(), hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline() (+42 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.18
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.14
Nodes (19): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+11 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.13
Nodes (24): POST(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase() (+16 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.12
Nodes (32): CustomButtonActionConfig, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS, parseButtonItem(), parseCustomButtonActionConfig() (+24 more)

### Community 74 - "book-appointment-action.ts"
Cohesion: 0.13
Nodes (22): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), baseAction, mockAgentFindFirst, mockBookExternalSlot (+14 more)

### Community 75 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.29
Nodes (3): AudioWaveform(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.06
Nodes (53): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+45 more)

### Community 78 - "language-router.ts"
Cohesion: 0.11
Nodes (29): prependRecordingConsent(), recordingConsentLine(), embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext() (+21 more)

### Community 79 - "app-url.ts"
Cohesion: 0.10
Nodes (34): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, getAppOrigin(), getRequestOrigin(), isLocalhostUrl() (+26 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.20
Nodes (14): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+6 more)

### Community 81 - "MessengerConfigTabs.tsx"
Cohesion: 0.38
Nodes (5): MessengerConfigTabId, MessengerConfigTabs(), Props, MessengerConnectionTab(), Props

### Community 82 - "channels.ts"
Cohesion: 0.50
Nodes (6): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), RepullOtaChannel

### Community 83 - "analytics/page.tsx"
Cohesion: 0.43
Nodes (5): AgentDetailPage(), AnalyticsPage(), getDashboardStats(), getViewerPlan(), ANALYTICS_ENABLED

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.06
Nodes (45): ProcessMessageResult, handleShowCustomForm(), AgentForApiAccess, ApiAccessError, buildEscalationPayload(), ChatDeployment, ChatReplySideEffects, CreateAgentChatSseResult (+37 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 87 - "chat/transcribe/route.ts"
Cohesion: 0.07
Nodes (43): formSubmitSchema, POST(), chatRequestSchema, POST(), GET(), GET(), POST(), transcribeRequestSchema (+35 more)

### Community 88 - "LiveMonitorClient.tsx"
Cohesion: 0.11
Nodes (39): LiveMonitorPage(), RefundsPage(), ReservationsPage(), ActionCard(), formatRowDate(), KnowledgeBaseClient(), CHANNEL_META, ChannelBadge() (+31 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.10
Nodes (21): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, sitemap() (+13 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.13
Nodes (17): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+9 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "tool-dispatch.ts"
Cohesion: 0.17
Nodes (21): getToolHandler(), dispatchAssemblyAiTool(), resolveLiveCallContext(), assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp() (+13 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "chat-bot-v1.ts"
Cohesion: 0.16
Nodes (17): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+9 more)

### Community 97 - "server/index.ts"
Cohesion: 0.25
Nodes (5): dotenv@^17.4.2, dotenv, app, handle, PORT

### Community 98 - "with"
Cohesion: 0.20
Nodes (13): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+5 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "repull/context.ts"
Cohesion: 0.38
Nodes (9): repullChannelLabel(), buildPropertyContext(), buildRepullAiContext(), buildReservationContext(), formatDate(), guestName(), line(), truncate() (+1 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.09
Nodes (37): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+29 more)

### Community 102 - "logServerError"
Cohesion: 0.11
Nodes (28): POST(), maskKeypadEntries(), maybeRedactPii(), redactPii(), logServerWarning(), APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment() (+20 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.10
Nodes (24): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), generateMetadata(), BlogCard, BlogIndex(), BlogLayout() (+16 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (19): DeployStubPage(), DeployComingSoonPanel(), DeployComingSoonPanelProps, DeployManageShell(), DeployManageShellProps, DeployStubManage(), DeployStubManageProps, COMING_SOON_DEPLOYMENT_IDS (+11 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.12
Nodes (21): DeployHelpPageManage(), Props, buildHelpPageDraft(), draftsEqual(), draftToSavePayload(), HelpPageDraft, HelpPageConfigTabId, HelpPageConfigTabs() (+13 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.21
Nodes (15): POST(), formatHandoffAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), findOrCreateSession(), handleEscalation(), handleFlowSubmission() (+7 more)

### Community 108 - "whatsapp-settings.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 109 - "AgentDetailKnowledgeTab.tsx"
Cohesion: 0.12
Nodes (19): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, DocRowActions(), handleDetach(), FilesDialog() (+11 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 113 - "InboxClient.tsx"
Cohesion: 0.13
Nodes (16): InboxPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, CompactDropdown(), formatDurationDisplay(), formatSessionDate() (+8 more)

### Community 114 - "AgentDetailTabs.tsx"
Cohesion: 0.13
Nodes (22): AgentDetailTabId, AgentDetailPreviewTab(), Props, AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken() (+14 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "loadDeployAgent"
Cohesion: 0.14
Nodes (18): DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployWhatsAppPage(), DeployWordPressPage(), DeployWhatsAppManage(), refreshSettings() (+10 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.09
Nodes (39): applyEscalation(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), EscalationDecision, EscalationTrigger (+31 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.09
Nodes (32): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+24 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "ToneStep.tsx"
Cohesion: 0.10
Nodes (4): CreativityStepProps, LEVELS, TONE_OPTIONS, ToneStepProps

### Community 127 - "VoiceVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 129 - "DeployChannelsClient.tsx"
Cohesion: 0.22
Nodes (12): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+4 more)

### Community 130 - "collect-leads-action.ts"
Cohesion: 0.10
Nodes (30): CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+22 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.16
Nodes (13): VoiceAvatarLarge(), VoicePickerDialogProps, VoicePickerRow(), getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS (+5 more)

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

### Community 143 - "DeployWordPressManage.tsx"
Cohesion: 0.13
Nodes (18): Props, messagesByLocale, useDeploySitesMessages(), WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps, WordPressEmbedTab(), WordPressEmbedTabProps (+10 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "checkout/route.ts"
Cohesion: 0.18
Nodes (12): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+4 more)

### Community 147 - "oauth-state.ts"
Cohesion: 0.23
Nodes (14): sendZernioWhatsAppFlowMessage(), ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString() (+6 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 150 - "session-title.ts"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "webhook-payload.ts"
Cohesion: 0.23
Nodes (12): handleRepullConnectCompletedEvent(), MESSAGE_EVENT, RepullConnectSessionCompletedData, RepullReservationMessageReceivedData, asNumber(), asRecord(), asString(), parseConnectSessionCompleted() (+4 more)

### Community 161 - "CustomButtonActionSheet.tsx"
Cohesion: 0.15
Nodes (16): actionSheetInputClass, buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave() (+8 more)

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.10
Nodes (32): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+24 more)

### Community 164 - "SuccessRateChart.tsx"
Cohesion: 0.18
Nodes (10): BentoShowcase(), logos, clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries() (+2 more)

### Community 166 - "sendEmail"
Cohesion: 0.25
Nodes (6): companySizeSchema, POST(), salesContactSchema, getResendClient(), sendEmail(), notifyPropertyTeam()

### Community 176 - "SuggestedMessagesActionSheet.tsx"
Cohesion: 0.26
Nodes (9): ActionSheetToggleRow(), buildSuggestedMessagesActionDraft(), draftsEqual(), SuggestedMessagesActionDraft, SuggestedMessagesActionSheet(), handleSave(), SuggestedMessagesActionSheetProps, ChatWidgetSuggestedMessages() (+1 more)

### Community 179 - "DeployApiManage.tsx"
Cohesion: 0.17
Nodes (15): ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeaderProps, EmailManageHeader(), EmailManageHeaderProps, HelpPageManageHeaderProps, InstagramManageHeader(), InstagramManageHeaderProps (+7 more)

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1208 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `agent-chat-handler.ts` to `shopify/callback/route.ts`, `collect-leads-action.ts`, `custom-form-action.ts`, `AgentStackedCard.tsx`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `WidgetEmbedSnippetSection.tsx`, `package.json`, `model-registry.ts`, `create-reservation-request.ts`, `DeployWordPressManage.tsx`, `KnowledgeBaseClient.tsx`, `brand.ts`, `pricing/page.tsx`, `checkout/route.ts`, `refunds/service.ts`, `calendar/connect.ts`, `calendar/service.ts`, `gmail-connection.ts`, `react`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `updateAgentDeployment`, `dependencies`, `repull/inbound.ts`, `llm.ts`, `repull/inbound.ts`, `actions/knowledge.ts`, `EmailConnectionTab.tsx`, `inbound/route.ts`, `list-org-leads.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `repull.ts`, `provision.ts`, `inbound/route.ts`, `web-chat-config.ts`, `book-appointment-action.ts`, `ConversationDetailSheet.tsx`, `language-router.ts`, `migrate-suggested-messages.ts`, `channels.ts`, `chat/transcribe/route.ts`, `shopify/__tests__/tools.test.ts`, `chat-bot-v1.ts`, `logServerError`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `AgentDetailKnowledgeTab.tsx`, `AgentDetailSecurityTab`, `AgentDetailTabs.tsx`, `prisma.ts`, `NewAgentWizard.tsx`, `ToneStep.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `shopify/callback/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05837837837837838 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `AppIcon`, `sidebar.tsx`, `custom-form-action.ts`, `voice-catalog.ts`, `ChatWidget.tsx`, `engine.ts`, `@prisma/client`, `WidgetEmbedSnippetSection.tsx`, `WhatsAppChatMock.tsx`, `AgentStackedCard.tsx`, `seed-product-assistant.ts`, `DeployChannelsClient.tsx`, `package.json`, `DeployWordPressManage.tsx`, `KnowledgeBaseClient.tsx`, `pricing/page.tsx`, `DeployChatWidgetManage.tsx`, `collect-leads-action.ts`, `DeployInstagramManage.tsx`, `CustomButtonActionSheet.tsx`, `AgentTestsPanel.tsx`, `DotMatrixHands`, `compare/page.tsx`, `gmail-connection.ts`, `updateAgentDeployment`, `dependencies`, `ThreeWaysSection.tsx`, `ChatTimeSlotPicker.tsx`, `DeployPhoneManage.tsx`, `SuggestedMessagesActionSheet.tsx`, `DeployApiManage.tsx`, `EmailConnectionTab.tsx`, `zernio.ts`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `BookAppointmentActionSheet.tsx`, `[locale]/page.tsx`, `twilio/client.ts`, `PhoneCallPreviewPanel.tsx`, `ConversationDetailSheet.tsx`, `app-url.ts`, `analytics/page.tsx`, `LiveMonitorClient.tsx`, `app/layout.tsx`, `shopify/callback/route.ts`, `with`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `DeployHelpPageManage.tsx`, `AgentDetailKnowledgeTab.tsx`, `InboxClient.tsx`, `AgentDetailTabs.tsx`, `NewAgentWizard.tsx`, `zernio/inbound.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.04086989126359205 - nodes in this community are weakly interconnected._
- **Why does `next` connect `getOrgPrismaId` to `shopify/callback/route.ts`, `AppIcon`, `sidebar.tsx`, `DeployChannelsClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `package.json`, `load-widget-settings.ts`, `assemblyai/client.ts`, `brand.ts`, `refunds/service.ts`, `brand.ts`, `gmail-connection.ts`, `react`, `AnselioLogo`, `compare/page.tsx`, `SuccessRateChart.tsx`, `sendEmail`, `ActionCatalogIcon.tsx`, `gmail-connection.ts`, `shopify.ts`, `dependencies`, `ThreeWaysSection.tsx`, `ChatTimeSlotPicker.tsx`, `useChat.ts`, `routing.ts`, `actions/knowledge.ts`, `AgentLifecycle.tsx`, `EmailConnectionTab.tsx`, `inbound/route.ts`, `zernio.ts`, `push/route.ts`, `list-org-leads.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `BookAppointmentActionSheet.tsx`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ConversationDetailSheet.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `analytics/page.tsx`, `web-chat-access.ts`, `chat/transcribe/route.ts`, `LiveMonitorClient.tsx`, `app/layout.tsx`, `server/index.ts`, `with`, `logServerError`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `InboxClient.tsx`, `AgentDetailTabs.tsx`, `detect-currency.ts`, `robots.ts`, `loadDeployAgent`, `api-config.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06154198123999085 - nodes in this community are weakly interconnected._