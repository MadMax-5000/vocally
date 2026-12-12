# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 794 files · ~384,640 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4502 nodes · 14370 edges · 175 communities (157 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dea6b7f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.ts
- AppIcon
- sidebar.tsx
- CustomFormActionSheet.tsx
- AgentStackedCard.tsx
- ChatWidget.tsx
- engine.ts
- phone-connection.ts
- DeployApiManage.tsx
- WhatsAppChatMock.tsx
- sonner
- dependencies
- ChatWidgetFloating.tsx
- model-registry.ts
- create-reservation-request.ts
- assemblyai/client.ts
- Button
- brand.ts
- InboxClient.tsx
- registry.ts
- actions/refunds.ts
- calendar/connect.ts
- calendar-connection.ts
- dependencies
- form-submit-handler.ts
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
- next-intl
- package.json
- cn
- booking-block.ts
- ChatTimeSlotPicker.tsx
- DeployPhoneManage.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- ChatFloating.tsx
- CustomFormActionSheet.tsx
- actions/knowledge.ts
- gmail/inbound.ts
- run-question.ts
- inbound/route.ts
- hostaway/client.ts
- web-chat-config.ts
- AgentDetailActionsTab.tsx
- DeployEmailManage.tsx
- calendar/service.ts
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
- shopify/client.ts
- channels.ts
- pricing/page.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- zod
- InboxClient.tsx
- app/layout.tsx
- gmail/oauth.ts
- zernio.ts
- run-question.ts
- tool-dispatch.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- calendly/client.ts
- watch.ts
- with
- whatsapp/service.ts
- BentoShowcase.tsx
- DashboardClient.tsx
- logServerWarning
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- whatsapp-settings.ts
- getOrgPrismaId
- AgentDetailSecurityTab
- llm.ts
- config/route.ts
- loading-state.tsx
- handlers.ts
- signature.ts
- useVoiceToText.ts
- brand.ts
- loadDeployAgent
- api-config.ts
- prisma.ts
- calendly/oauth.ts
- NewAgentWizard.tsx
- webhook-config.ts
- mcp.json
- zernio/inbound.ts
- AgentDetailAdvancedTab
- VoiceVisual.tsx
- ui-block-handler.ts
- DeployChannelsClient.tsx
- save-lead.ts
- audit-dashboard-i18n.mjs
- VoicePickerDialog.tsx
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- zernio/client.ts
- next.config.mjs
- seed-product-assistant.ts
- useChat.ts
- pipeline.ts
- list-available-slots.ts
- diagnostics.ts
- DeployWordPressManage.tsx
- stats-bold.tsx
- lemonsqueezy/route.ts
- oauth-state.ts
- reservations.ts
- stats-bold.tsx
- MockCard
- agent-security/rate-limit.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- webhook-payload.ts
- zernio/route.ts
- tailwindcss
- AgentTestsPanel.tsx
- mammoth
- @radix-ui/react-avatar
- tailwind-merge
- EmailSettingsTab.tsx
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
- `SelectGroup()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectLabel()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectSeparator()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `handleDelete()` --calls--> `deleteKnowledgeDoc()`  [EXTRACTED]
  components/dashboard/knowledge/KnowledgeBaseClient.tsx → lib/actions/knowledge.ts
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`

## Communities (175 total, 18 thin omitted)

### Community 0 - "auth.ts"
Cohesion: 0.20
Nodes (13): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), postTokenRequest(), refreshShopifyAccessToken(), requireCredentials(), scopesFromResponse() (+5 more)

### Community 1 - "AppIcon"
Cohesion: 0.03
Nodes (93): CompleteStepProps, KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps, AgentsPage(), ChatTraceProps, MockSiteFrameProps (+85 more)

### Community 2 - "sidebar.tsx"
Cohesion: 0.08
Nodes (45): AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon, SidebarNavIcon() (+37 more)

### Community 3 - "CustomFormActionSheet.tsx"
Cohesion: 0.09
Nodes (43): ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps, ActionSheetFieldProps, ActionSheetListProps, ActionSheetSection(), ActionSheetSectionProps, ActionSheetSettingsGroupProps (+35 more)

### Community 4 - "AgentStackedCard.tsx"
Cohesion: 0.06
Nodes (41): AgentTemplatesPage(), templateHref(), TemplatesClient(), AddDocumentMenuContent(), DocRowActions(), AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink() (+33 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.10
Nodes (27): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+19 more)

### Community 6 - "engine.ts"
Cohesion: 0.08
Nodes (40): AiBotAvatarProps, Act, act(), AI_BOT_EMOTIONS, AI_BOT_MOTIONS, AI_BOT_SHAPES, AI_BOT_SVG, AiBot (+32 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.19
Nodes (22): PhoneNumbersTab(), connectCarrierByoc(), disconnectPhoneNumber(), disconnectPhoneNumberV2(), ensureVapiSipUri(), getMoroccanNumber(), importCarrierNumber(), importSipPhoneNumber() (+14 more)

### Community 8 - "DeployApiManage.tsx"
Cohesion: 0.19
Nodes (15): ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, DeployApiManage(), handleApiToggle(), handleRegenerateToken(), Props, regenerateAgentApiToken() (+7 more)

### Community 9 - "WhatsAppChatMock.tsx"
Cohesion: 0.10
Nodes (23): AiBotAvatar(), ChatTrace(), humanTool(), renderTranscript(), Bubble(), DARK_MARKDOWN_VARS, formatClock(), SheetAction() (+15 more)

### Community 10 - "sonner"
Cohesion: 0.08
Nodes (50): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, emptyFormField(), newFieldId(), CustomFormFieldsEditor(), addField() (+42 more)

### Community 11 - "dependencies"
Cohesion: 0.05
Nodes (43): dependencies, class-variance-authority@^0.7.1, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, dotenv@^17.4.2, framer-motion@^12.38.0 (+35 more)

### Community 12 - "ChatWidgetFloating.tsx"
Cohesion: 0.16
Nodes (14): useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize, ChatWidgetProps, DockStage (+6 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.15
Nodes (21): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+13 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.09
Nodes (29): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), deliverAlert(), recordDelivery(), CLINIC, GENERIC, HOTEL (+21 more)

### Community 15 - "assemblyai/client.ts"
Cohesion: 0.13
Nodes (27): AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiHttpTool, AssemblyAiSessionArtifact, AssemblyAiSessionRecord, AssemblyAiWebhookSubscription, authHeaders(), createAgent() (+19 more)

### Community 16 - "Button"
Cohesion: 0.08
Nodes (34): AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, FilesDialog(), formatRowDate(), ModalHeader(), OrgDocRow (+26 more)

### Community 17 - "brand.ts"
Cohesion: 0.04
Nodes (58): agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema, createAgentFromOnboardingSchema (+50 more)

### Community 18 - "InboxClient.tsx"
Cohesion: 0.10
Nodes (22): InboxPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, DateFilterChip(), DisabledFilterChip(), formatDurationDisplay() (+14 more)

### Community 19 - "registry.ts"
Cohesion: 0.06
Nodes (47): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+39 more)

### Community 20 - "actions/refunds.ts"
Cohesion: 0.32
Nodes (6): RefundsPage(), listRefundRequests(), listSchema, RefundRequestRow, RefundStatus, statusSchema

### Community 21 - "calendar/connect.ts"
Cohesion: 0.19
Nodes (19): encryptCalcomApiKey(), getCalcomMe(), connectCalcomForAgent(), connectCalendlyForAgent(), connectGoogleCalendarForAgent(), disconnectCalendarForAgent(), requireAgent(), setCalendarProviderOnAction() (+11 more)

### Community 22 - "calendar-connection.ts"
Cohesion: 0.11
Nodes (22): AgentCalendarConnectionView, connectCalcomSchema, getAgentCalendarConnection(), listConnectedCalcomEventTypes(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), updateCalendarIdSchema, calcomApiBase() (+14 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "form-submit-handler.ts"
Cohesion: 0.08
Nodes (28): formSubmitSchema, POST(), companySizeSchema, POST(), salesContactSchema, maybeNotifyCompleteLead(), AlertNotConfiguredError, sendAlertEmail() (+20 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.12
Nodes (24): DeployChatWidgetPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+16 more)

### Community 26 - "brand.ts"
Cohesion: 0.07
Nodes (40): GET(), revalidate, GET(), revalidate, LocaleLayout(), defaultLocale, locales, routing (+32 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 28 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (28): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), decryptToken(), encryptToken(), getKey() (+20 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.14
Nodes (19): DeployMessengerPage(), DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs() (+11 more)

### Community 30 - "repull/client.ts"
Cohesion: 0.09
Nodes (28): disconnectRepullAccount(), getRepullConnectionStatus(), repullConnectProviderPath(), RepullRequestInit, CONNECT_SESSION, { prismaMock }, REPULL_AIRBNB_PROVIDERS, REPULL_API_BASE (+20 more)

### Community 31 - "DeployInstagramManage.tsx"
Cohesion: 0.12
Nodes (20): handleFeaturedToggle(), handleWebChatToggle(), handleEmailToggle(), DeployInstagramManage(), handleInstagramToggle(), isInstagramDeploymentEnabled(), Props, handleWhatsappToggle() (+12 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.10
Nodes (33): GET(), deployPath(), dynamic, GET(), redirectToDeploy(), runtime, POST(), PubSubEnvelope (+25 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.07
Nodes (48): ResolvedRefundAction, evaluateRefund(), RefundDecision, RefundOrderSnapshot, toCents(), executeRefundRequest(), fail(), notifyPending() (+40 more)

### Community 35 - "AnselioLogo"
Cohesion: 0.12
Nodes (18): SignInPage(), SignUpPage(), metadata, OnboardingPage(), AuthPageShell(), AuthPageShellProps, AnselioLogo(), AnselioLogoProps (+10 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.11
Nodes (38): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+30 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.13
Nodes (23): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+15 more)

### Community 38 - "gmail-connection.ts"
Cohesion: 0.16
Nodes (15): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), EmailConnectionTabProps, formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions() (+7 more)

### Community 39 - "ActionCatalogIcon.tsx"
Cohesion: 0.11
Nodes (19): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+11 more)

### Community 40 - "shopify.ts"
Cohesion: 0.19
Nodes (24): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), Props, connectSchema (+16 more)

### Community 41 - "next-intl"
Cohesion: 0.09
Nodes (35): AgentDetailError(), AgentNotFound(), AnalyticsPage(), DashboardPage(), ApiManageHeader(), ApiManageHeaderProps, ChatWidgetManageHeader(), ChatWidgetManageHeaderProps (+27 more)

### Community 42 - "package.json"
Cohesion: 0.06
Nodes (34): @clerk/localizations@^4.12.0, @deepgram/sdk@^5.2.0, hazeglow@^0.6.1, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-label@^2.1.8, @radix-ui/react-radio-group@^1.4.1, @radix-ui/react-separator@^1.1.8, @radix-ui/react-switch@^1.2.6 (+26 more)

### Community 43 - "cn"
Cohesion: 0.07
Nodes (43): HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), ESCALATION_LOGOS, EscalationIconStack(), ConversationIcon(), FrostedPanel() (+35 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.14
Nodes (35): handleBookAppointment(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), createGoogleCalendarClient() (+27 more)

### Community 45 - "ChatTimeSlotPicker.tsx"
Cohesion: 0.11
Nodes (18): ChatTimeSlotPicker(), ChatTimeSlotPickerProps, formatDayLabel(), formatTimeLabel(), formatWeekday(), utcDate(), AudioPlayer(), formatDuration() (+10 more)

### Community 46 - "DeployPhoneManage.tsx"
Cohesion: 0.21
Nodes (14): DeployPhonePage(), DeployPhoneManage(), handlePhoneToggle(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs() (+6 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.12
Nodes (31): repullChannelLabel(), getRepullConversation(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), sendRepullConversationMessage(), buildPropertyContext(), buildRepullAiContext() (+23 more)

### Community 49 - "llm.ts"
Cohesion: 0.11
Nodes (26): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+18 more)

### Community 50 - "ChatFloating.tsx"
Cohesion: 0.19
Nodes (14): ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps() (+6 more)

### Community 51 - "CustomFormActionSheet.tsx"
Cohesion: 0.12
Nodes (26): ActionSheetField(), ActionSheetList(), ActionSheetListItem(), ActionSheetSettingsGroup(), buildCustomFormActionDraft(), CustomFormActionDraft, draftsEqual(), fieldsEqual() (+18 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.05
Nodes (60): KnowledgePage(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit() (+52 more)

### Community 53 - "gmail/inbound.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 54 - "run-question.ts"
Cohesion: 0.23
Nodes (13): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge(), RetrievalResult (+5 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.08
Nodes (26): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+18 more)

### Community 57 - "web-chat-config.ts"
Cohesion: 0.17
Nodes (20): CollectLeadsActionConfig, buildHelpEmbedUrl(), buildPreviewUrl(), buildWidgetEmbedUrl(), loadPublicWidgetPageData(), buildEmbedQueryParams(), getWebChatWidgetConfig(), HelpPageNavLinkVariant (+12 more)

### Community 58 - "AgentDetailActionsTab.tsx"
Cohesion: 0.12
Nodes (27): isActionImplemented(), buildCollectLeadsActionDraft(), CollectLeadsActionDraft, draftsEqual(), CollectLeadsActionSheet(), handleSave(), CollectLeadsActionSheetProps, formatLeadLabel() (+19 more)

### Community 59 - "DeployEmailManage.tsx"
Cohesion: 0.23
Nodes (16): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailPreviewPanel() (+8 more)

### Community 60 - "calendar/service.ts"
Cohesion: 0.21
Nodes (15): createCalendlyClient(), calendarAuth(), calendarIdOf(), queryBusy(), bookExternalSlot(), connectionMatchesAction(), createCalendarClient(), BookCalendarSlotInput (+7 more)

### Community 61 - "vapi-sip.ts"
Cohesion: 0.17
Nodes (22): importByocNumberToVapi(), removeByocNumberFromVapi(), ensureVapiNativeSipNumber(), importSipNumber(), ImportSipNumberOptions, ImportSipResult, createByoSipCredential(), createNativeSipPhoneNumber() (+14 more)

### Community 62 - "list-org-leads.ts"
Cohesion: 0.12
Nodes (21): LeadsPage(), LeadsPageProps, getSidebarAgentsList(), listOrgLeads(), listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig (+13 more)

### Community 63 - "getOrgPrismaId"
Cohesion: 0.10
Nodes (36): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), draftsEqual(), validateBookAppointmentDraft(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleConnectCalcom(), handleDisconnect() (+28 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.18
Nodes (21): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), Command (+13 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (30): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+22 more)

### Community 66 - "parseWebChatConfig"
Cohesion: 0.16
Nodes (19): actionSheetInputClass, buildRefundActionDraft(), RefundActionDraft, refundDraftsEqual(), MODES, RefundActionSheet(), handleSave(), RefundActionSheetProps (+11 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.06
Nodes (39): HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, AgentLifecycle(), AgentLifecycleClient, LifecycleStep, FinalCtaSection(), conversations (+31 more)

### Community 68 - "provision.ts"
Cohesion: 0.14
Nodes (25): register(), bindPhoneNumberAgent(), syncAssemblyAiAgent(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS, assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl() (+17 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.22
Nodes (12): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+4 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.14
Nodes (19): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+11 more)

### Community 72 - "session-handler.ts"
Cohesion: 0.17
Nodes (18): POST(), getAssemblyAiWebhookSecret(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn (+10 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.13
Nodes (22): CustomButtonsEditorProps, parseCollectLeadsActionConfig(), parseFieldRequirement(), CustomButtonActionConfig, CustomButtonItem, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL (+14 more)

### Community 74 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (17): apiPost(), assignDid(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login(), mapDidRaw() (+9 more)

### Community 75 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.27
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.06
Nodes (55): AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom(), AgentVariablesSheetProps, buildSystemVariableRows(), copyText(), enumTranslationKey() (+47 more)

### Community 78 - "sync-agent.ts"
Cohesion: 0.10
Nodes (43): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), executeOneTool(), executeToolCalls(), processMessage(), ProcessMessageInput (+35 more)

### Community 79 - "app-url.ts"
Cohesion: 0.28
Nodes (11): getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash(), resolveEmbedOrigin() (+3 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (16): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+8 more)

### Community 81 - "shopify/client.ts"
Cohesion: 0.18
Nodes (16): getShopifyAccessToken(), isAccessTokenFresh(), isThrottled(), retryAfterMs(), ShopifyCostStatus, shopifyGraphql(), ShopifyGraphqlEnvelope, ShopifyGraphqlError (+8 more)

### Community 82 - "channels.ts"
Cohesion: 0.50
Nodes (6): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), RepullOtaChannel

### Community 83 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (45): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingView() (+37 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.07
Nodes (42): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle() (+34 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.19
Nodes (17): CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload, contextSecret(), hmacBase64() (+9 more)

### Community 87 - "zod"
Cohesion: 0.10
Nodes (31): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, CONVERSATION_RETENTION_DAYS (+23 more)

### Community 88 - "InboxClient.tsx"
Cohesion: 0.07
Nodes (54): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+46 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.07
Nodes (30): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, DashboardLayout() (+22 more)

### Community 90 - "gmail/oauth.ts"
Cohesion: 0.24
Nodes (13): GET(), connectGmailForAgent(), DEFAULT_WATCH_LABEL_IDS, GMAIL_MODIFY_SCOPE, GMAIL_SCOPES, buildGoogleAuthUrl(), createOAuth2Client(), encryptRefreshToken() (+5 more)

### Community 91 - "zernio.ts"
Cohesion: 0.11
Nodes (30): Props, Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), Props, ZernioOAuthButton() (+22 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "tool-dispatch.ts"
Cohesion: 0.19
Nodes (18): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getToolHandler(), getAssemblyAiToolSecret(), dispatchAssemblyAiTool() (+10 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.11
Nodes (21): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+13 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "calendly/client.ts"
Cohesion: 0.16
Nodes (14): CalendlyAvailableTime, CalendlyAvailableTimesResponse, CalendlyEventType, CalendlyEventTypesResponse, calendlyFetch(), CalendlyInviteeResponse, CalendlyUserMe, getCalendlyUserMe() (+6 more)

### Community 97 - "watch.ts"
Cohesion: 0.25
Nodes (13): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), disconnectGmailForAgent(), getDefaultLabelIds(), decryptRefreshToken() (+5 more)

### Community 98 - "with"
Cohesion: 0.21
Nodes (11): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryConversation(), IndustryStageClient() (+3 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "BentoShowcase.tsx"
Cohesion: 0.17
Nodes (10): BentoShowcase(), logos, clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries() (+2 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.10
Nodes (33): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+25 more)

### Community 102 - "logServerWarning"
Cohesion: 0.12
Nodes (27): GET(), maskKeypadEntries(), maybeRedactPii(), redactPii(), FAILURE_WINDOW_DAYS, findLineForAgent(), isFailureReason(), loadLineContext() (+19 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.07
Nodes (36): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), generateMetadata(), BlogCard, BlogIndex(), BlogLayout() (+28 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (23): DeployStubPage(), AgentDetailDeployTab(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployComingSoonPanel(), DeployComingSoonPanelProps, ChatWidgetHeroPreview() (+15 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.11
Nodes (21): DeployHelpPagePage(), HelpPageFrameProps, HelpPagePreviewFrame(), DeployHelpPageManage(), handleHelpPageToggle(), Props, buildHelpPageDraft(), draftsEqual() (+13 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.14
Nodes (27): wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), ZernioWhatsAppFlowMessage, findOrCreateSession(), handleEscalation() (+19 more)

### Community 108 - "whatsapp-settings.ts"
Cohesion: 0.21
Nodes (12): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+4 more)

### Community 109 - "getOrgPrismaId"
Cohesion: 0.10
Nodes (35): GET(), actionsRedirect(), GET(), GET(), actionsRedirect(), GET(), GET(), GET() (+27 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "config/route.ts"
Cohesion: 0.17
Nodes (13): GET(), NO_STORE_HEADERS, runtime, getAgentChannel(), SHOPIFY_APP_PROXY_PREFIX, SHOPIFY_APP_PROXY_SUBPATH, SHOPIFY_DEFAULT_API_VERSION, SHOPIFY_DEFAULT_SCOPES (+5 more)

### Community 113 - "loading-state.tsx"
Cohesion: 0.17
Nodes (11): CELL_SIZES, chevron, Elapsed(), LoadingStateProps, LoadingStateSize, LoadingStateTone, LoadingStateVariant, orbit (+3 more)

### Community 114 - "handlers.ts"
Cohesion: 0.16
Nodes (12): DtmfRequest, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), baseAction, mockAgentFindFirst (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "useVoiceToText.ts"
Cohesion: 0.22
Nodes (11): AudioRecorderState, getSupportedMimeType(), useAudioRecorder(), MicrophoneState, useMicrophone(), blobToBase64(), ChatDeployment, getMicSupportedSnapshot() (+3 more)

### Community 117 - "brand.ts"
Cohesion: 0.12
Nodes (18): PRIVATE_PATHS, PRIVATE_SEGMENTS, BookDemoLinkProps, formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt(), BRAND_DOMAIN, BRAND_EMAILS (+10 more)

### Community 118 - "loadDeployAgent"
Cohesion: 0.17
Nodes (14): DeployApiPage(), DeployInstagramPage(), AgentDetailPage(), AgentDetailShell(), isValidTab(), replaceTabInUrl(), tabFromSearch(), ensureAgentApiToken() (+6 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.09
Nodes (36): applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest(), checkUserRequestedHuman(), createEscalationTicket(), EscalationDecision (+28 more)

### Community 121 - "calendly/oauth.ts"
Cohesion: 0.30
Nodes (12): buildCalendlyAuthUrl(), CalendlyTokenResponse, exchangeCalendlyCode(), getCalendlyOAuthRedirectUri(), getClientId(), getClientSecret(), postToken(), refreshCalendlyAccessToken() (+4 more)

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.06
Nodes (34): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CompleteStep() (+26 more)

### Community 123 - "webhook-config.ts"
Cohesion: 0.24
Nodes (14): createRepullWebhook(), getApiKey(), listRepullWebhooks(), repullRequest(), rotateRepullWebhookSecret(), readRetryAfter(), RepullError, repullErrorFromResponse() (+6 more)

### Community 124 - "mcp.json"
Cohesion: 0.33
Nodes (6): context7, playwright, sequential-thinking, npx, @modelcontextprotocol/server-sequential-thinking, @playwright/mcp

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 126 - "AgentDetailAdvancedTab"
Cohesion: 0.27
Nodes (13): AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur(), handleTone(), handleType() (+5 more)

### Community 127 - "VoiceVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 128 - "ui-block-handler.ts"
Cohesion: 0.24
Nodes (9): POST(), uiBlockSchema, ChatMessagePayload, handleUiBlockAction(), HandleUiBlockFailure, HandleUiBlockResult, HandleUiBlockSuccess, UiBlockActionPayload (+1 more)

### Community 129 - "DeployChannelsClient.tsx"
Cohesion: 0.18
Nodes (13): EASE_OUT, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual, Props, VoiceVisual (+5 more)

### Community 130 - "save-lead.ts"
Cohesion: 0.13
Nodes (21): buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), mergeLeadField(), resolveSourceChannel(), saveLeadArgsSchema, trimOrNull() (+13 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "VoicePickerDialog.tsx"
Cohesion: 0.13
Nodes (21): VoiceAvatarLarge(), VoicePickerDialog(), VoicePickerDialogProps, SidebarAgentAvatar(), CommandDialog(), DialogDescription, DialogHeader(), DialogOverlay (+13 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.25
Nodes (8): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES, WIDGET_CONFIG

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.16
Nodes (17): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+9 more)

### Community 136 - "zernio/client.ts"
Cohesion: 0.23
Nodes (10): ZernioAccount, ZernioErrorDetails, ZernioProfile, ZERNIO_BASE, ZERNIO_DEFAULT_PROFILE_ID, ZernioConnectUrlResponse, ZernioEvent, ZernioPlatform (+2 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "useChat.ts"
Cohesion: 0.24
Nodes (9): blobToBase64(), ChatDeployment, ChatMessage, ChatSessionStatus, EMPTY_SUGGESTED_MESSAGES, getVoiceSupportedSnapshot(), LoadConversationInput, useChat() (+1 more)

### Community 140 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 141 - "list-available-slots.ts"
Cohesion: 0.42
Nodes (6): handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots()

### Community 142 - "diagnostics.ts"
Cohesion: 0.24
Nodes (9): PhoneDiagnosticsCard(), PhoneDiagnosticsCardProps, STATUS_ROW, APP_URL, getPhoneDeployDiagnostics(), isPublicDeployment(), PhoneDeployDiagnostics, PhoneDiagnosticItem (+1 more)

### Community 143 - "DeployWordPressManage.tsx"
Cohesion: 0.12
Nodes (21): DeployWordPressPage(), DeployWordPressManage(), handleWordPressToggle(), Props, WidgetEmbedSnippetSection(), WordPressConfigTabId, WordPressConfigTabs(), WordPressConfigTabsProps (+13 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "lemonsqueezy/route.ts"
Cohesion: 0.11
Nodes (21): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+13 more)

### Community 146 - "oauth-state.ts"
Cohesion: 0.52
Nodes (5): newShopifyOAuthNonce(), ShopifyOAuthState, signShopifyOAuthState(), stateSecret(), verifyShopifyOAuthState()

### Community 147 - "reservations.ts"
Cohesion: 0.32
Nodes (6): ReservationsPage(), listReservations(), listSchema, ReservationRow, ReservationStatus, statusSchema

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "MockCard"
Cohesion: 0.53
Nodes (5): MockCard(), InProgressMark(), PassedMark(), QUESTIONS, TestVisual()

### Community 150 - "agent-security/rate-limit.ts"
Cohesion: 0.46
Nodes (5): POST(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests()

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "webhook-payload.ts"
Cohesion: 0.25
Nodes (11): MESSAGE_EVENT, RepullConnectSessionCompletedData, RepullReservationMessageReceivedData, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent() (+3 more)

### Community 161 - "tailwindcss"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.11
Nodes (31): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+23 more)

### Community 176 - "EmailSettingsTab.tsx"
Cohesion: 0.27
Nodes (8): EmailDraft, EmailConfigTabId, EmailConfigTabs(), EmailConfigTabsProps, resolveLabelNames(), EmailSettingsTab(), EmailSettingsTabProps, GmailLabelOption

### Community 179 - "DeployWhatsAppManage.tsx"
Cohesion: 0.12
Nodes (23): DeployWhatsAppPage(), DeployWhatsAppManage(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+15 more)

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1209 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `registry.ts` to `ui-block-handler.ts`, `save-lead.ts`, `CustomFormActionSheet.tsx`, `AgentStackedCard.tsx`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `DeployApiManage.tsx`, `sonner`, `dependencies`, `pipeline.ts`, `model-registry.ts`, `create-reservation-request.ts`, `DeployWordPressManage.tsx`, `Button`, `brand.ts`, `lemonsqueezy/route.ts`, `diagnostics.ts`, `calendar/connect.ts`, `form-submit-handler.ts`, `shopify/callback/route.ts`, `DeployInstagramManage.tsx`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `gmail-connection.ts`, `package.json`, `repull/inbound.ts`, `DeployWhatsAppManage.tsx`, `actions/knowledge.ts`, `run-question.ts`, `inbound/route.ts`, `web-chat-config.ts`, `AgentDetailActionsTab.tsx`, `DeployEmailManage.tsx`, `calendar/service.ts`, `list-org-leads.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `inbound/route.ts`, `web-chat-config.ts`, `ConversationDetailSheet.tsx`, `sync-agent.ts`, `migrate-suggested-messages.ts`, `channels.ts`, `pricing/page.tsx`, `agent-chat-handler.ts`, `zod`, `gmail/oauth.ts`, `logServerWarning`, `updateAgentDeployment`, `zernio/inbound.ts`, `whatsapp-settings.ts`, `getOrgPrismaId`, `AgentDetailSecurityTab`, `prisma.ts`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.03189156866653379 - nodes in this community are weakly interconnected._
- **Why does `next` connect `app/layout.tsx` to `ui-block-handler.ts`, `AppIcon`, `DeployChannelsClient.tsx`, `ChatWidget.tsx`, `@prisma/client`, `dependencies`, `brand.ts`, `InboxClient.tsx`, `reservations.ts`, `actions/refunds.ts`, `agent-security/rate-limit.ts`, `calendar-connection.ts`, `form-submit-handler.ts`, `brand.ts`, `shopify/callback/route.ts`, `DeployMessengerManage.tsx`, `repull/connect.ts`, `zernio/route.ts`, `AnselioLogo`, `compare/page.tsx`, `gmail-connection.ts`, `ActionCatalogIcon.tsx`, `shopify.ts`, `next-intl`, `package.json`, `cn`, `ChatTimeSlotPicker.tsx`, `useChat.ts`, `DeployWhatsAppManage.tsx`, `actions/knowledge.ts`, `inbound/route.ts`, `AgentDetailActionsTab.tsx`, `DeployEmailManage.tsx`, `AgentDetailAgentTab.tsx`, `repull.ts`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `agent-chat-handler.ts`, `web-chat-access.ts`, `zod`, `InboxClient.tsx`, `gmail/oauth.ts`, `zernio.ts`, `tool-dispatch.ts`, `watch.ts`, `with`, `BentoShowcase.tsx`, `logServerWarning`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `whatsapp-settings.ts`, `getOrgPrismaId`, `config/route.ts`, `brand.ts`, `loadDeployAgent`, `api-config.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08077260755048288 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `next-intl` to `AppIcon`, `sidebar.tsx`, `CustomFormActionSheet.tsx`, `AgentStackedCard.tsx`, `VoicePickerDialog.tsx`, `DeployChannelsClient.tsx`, `@prisma/client`, `DeployApiManage.tsx`, `WhatsAppChatMock.tsx`, `sonner`, `dependencies`, `diagnostics.ts`, `DeployWordPressManage.tsx`, `Button`, `stats-bold.tsx`, `InboxClient.tsx`, `reservations.ts`, `actions/refunds.ts`, `DeployChatWidgetManage.tsx`, `brand.ts`, `DeployMessengerManage.tsx`, `DeployInstagramManage.tsx`, `AgentTestsPanel.tsx`, `AnselioLogo`, `compare/page.tsx`, `gmail-connection.ts`, `ActionCatalogIcon.tsx`, `shopify.ts`, `package.json`, `cn`, `ChatTimeSlotPicker.tsx`, `DeployPhoneManage.tsx`, `EmailSettingsTab.tsx`, `CustomFormActionSheet.tsx`, `actions/knowledge.ts`, `DeployWhatsAppManage.tsx`, `AgentDetailActionsTab.tsx`, `DeployEmailManage.tsx`, `list-org-leads.ts`, `getOrgPrismaId`, `AgentDetailAgentTab.tsx`, `repull.ts`, `parseWebChatConfig`, `[locale]/page.tsx`, `sms-connection.ts`, `web-chat-config.ts`, `PhoneCallPreviewPanel.tsx`, `ConversationDetailSheet.tsx`, `pricing/page.tsx`, `InboxClient.tsx`, `app/layout.tsx`, `zernio.ts`, `BentoShowcase.tsx`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `loadDeployAgent`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `CustomFormActionSheet.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0889894419306184 - nodes in this community are weakly interconnected._