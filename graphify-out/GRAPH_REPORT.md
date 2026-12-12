# Graph Report - Anselio  (2026-12-12)

## Corpus Check
- 796 files · ~384,903 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .woff2 8, .ttf 7, (none) 3)

## Summary
- 4508 nodes · 14408 edges · 172 communities (155 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `16156df5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.ts
- Button
- cn
- useRouter
- AgentStackedCard.tsx
- ChatWidget.tsx
- engine.ts
- phone-connection.ts
- DeployApiManage.tsx
- WhatsAppChatMock.tsx
- LeadsClient.tsx
- package.json
- ChatWidgetFloating.tsx
- model-registry.ts
- create-reservation-request.ts
- sip.ts
- refunds/service.ts
- brand.ts
- button.tsx
- registry.ts
- actions/refunds.ts
- calendar/connect.ts
- calendar/service.ts
- dependencies
- form-submit-handler.ts
- DeployChatWidgetManage.tsx
- brand.ts
- collect-leads-action.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- repull/client.ts
- ZernioOAuthButton.tsx
- repull/connect.ts
- DotMatrixHands
- shopify/tools.ts
- AnselioLogo
- compare/page.tsx
- alerts/index.ts
- LiveMonitorClient.tsx
- @hugeicons/react
- shopify.ts
- AppIcon
- extract-text.ts
- ThreeWaysSection.tsx
- booking-block.ts
- VoiceCallView.tsx
- BillingView.tsx
- useChat.ts
- repull/inbound.ts
- llm.ts
- ChatFloating.tsx
- i18n/config.ts
- actions/knowledge.ts
- gmail/inbound.ts
- run-question.ts
- inbound/route.ts
- hostaway/client.ts
- DeployApiManage.tsx
- AgentDetailShell.tsx
- gmail-connection.ts
- DocActionsSelect
- wizard-types.ts
- custom-form-action.ts
- book-appointment-action.ts
- AgentDetailAgentTab.tsx
- repull.ts
- process-message.ts
- [locale]/page.tsx
- logServerWarning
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
- booking-flow.ts
- ToneStep.tsx
- pricing/page.tsx
- agent-chat-handler.ts
- whatsapp/connect.ts
- web-chat-access.ts
- zod
- SkeletonBlock
- app/layout.tsx
- crawl-website.ts
- zernio.ts
- run-question.ts
- tool-dispatch.ts
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- getOrgPrismaId
- watch.ts
- with
- whatsapp/service.ts
- checkout/route.ts
- DashboardClient.tsx
- prisma.ts
- blog/[slug]/page.tsx
- updateAgentDeployment
- DeployWhatsAppManage.tsx
- DeployHelpPageManage.tsx
- zernio/inbound.ts
- verticals/index.ts
- organization.ts
- AgentDetailSecurityTab
- llm.ts
- sendEmail
- PricingPage
- handlers.ts
- signature.ts
- InboxClient
- robots.ts
- loadDeployAgent
- api-config.ts
- prisma.ts
- [[...sign-in]]/page.tsx
- NewAgentWizard.tsx
- webhook-config.ts
- mcp.json
- zernio/inbound.ts
- AgentDetailAdvancedTab
- VoiceVisual.tsx
- AgentLifecycle.tsx
- DeployChannelsClient.tsx
- save-lead.ts
- audit-dashboard-i18n.mjs
- voice-catalog.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- @prisma/client
- LandingPricingSection.tsx
- next.config.mjs
- seed-product-assistant.ts
- push/route.ts
- pipeline.ts
- list-available-slots.ts
- CreativityStep.tsx
- WordPressSetupTab.tsx
- stats-bold.tsx
- billing/page.tsx
- TemplateStackedCard.tsx
- reservations.ts
- stats-bold.tsx
- server/index.ts
- agent-security/rate-limit.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- webhook-payload.ts
- widget-embed-snippets.ts
- next.config.mjs
- AgentTestsPanel.tsx
- localization.ts
- DeployWhatsAppManage.tsx
- indexnow.mjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 350 edges
2. `AppIcon()` - 226 edges
3. `next-intl` - 179 edges
4. `react` - 165 edges
5. `getOrgPrismaId()` - 144 edges
6. `Button` - 133 edges
7. `next` - 115 edges
8. `Link` - 111 edges
9. `logServerWarning()` - 105 edges
10. `prisma` - 97 edges

## Surprising Connections (you probably didn't know these)
- `handleHelpPageToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployHelpPageManage.tsx → lib/actions/agents.ts
- `handleToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployMessengerManage.tsx → lib/actions/agents.ts
- `handleInstagramToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployInstagramManage.tsx → lib/actions/agents.ts
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts
- `handleApiToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployApiManage.tsx → lib/actions/agents.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/refund-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/refund-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`

## Communities (172 total, 17 thin omitted)

### Community 0 - "auth.ts"
Cohesion: 0.11
Nodes (29): applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh(), postTokenRequest(), refreshShopifyAccessToken() (+21 more)

### Community 1 - "Button"
Cohesion: 0.04
Nodes (76): CompleteStep(), CompleteStepProps, KnowledgeDocRow, KnowledgeStep(), KnowledgeStepProps, KnowledgePage(), AddDocumentMenuContent(), AgentDetailKnowledgeTab() (+68 more)

### Community 2 - "cn"
Cohesion: 0.04
Nodes (93): DashboardLayout(), metadata, ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS (+85 more)

### Community 3 - "useRouter"
Cohesion: 0.05
Nodes (102): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+94 more)

### Community 4 - "AgentStackedCard.tsx"
Cohesion: 0.09
Nodes (33): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+25 more)

### Community 5 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (42): AiBotAvatar(), ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills() (+34 more)

### Community 6 - "engine.ts"
Cohesion: 0.08
Nodes (40): AiBotAvatarProps, Act, act(), AI_BOT_EMOTIONS, AI_BOT_MOTIONS, AI_BOT_SHAPES, AI_BOT_SVG, AiBot (+32 more)

### Community 7 - "phone-connection.ts"
Cohesion: 0.09
Nodes (41): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs(), PhoneConfigTabsProps (+33 more)

### Community 8 - "DeployApiManage.tsx"
Cohesion: 0.26
Nodes (11): DeployApiManage(), handleApiToggle(), handleRegenerateToken(), regenerateAgentApiToken(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage, buildApiCurlSample() (+3 more)

### Community 9 - "WhatsAppChatMock.tsx"
Cohesion: 0.07
Nodes (29): ChatTrace(), ChatTraceProps, humanTool(), Bubble(), DARK_MARKDOWN_VARS, formatClock(), SheetAction(), SheetState (+21 more)

### Community 10 - "LeadsClient.tsx"
Cohesion: 0.13
Nodes (20): LeadsPage(), LeadsPageProps, CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadDetailSheet(), LeadsClient() (+12 more)

### Community 11 - "package.json"
Cohesion: 0.03
Nodes (82): dependencies, class-variance-authority@^0.7.1, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @deepgram/sdk@^5.2.0, dotenv@^17.4.2 (+74 more)

### Community 12 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (19): useIsTopLevel(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetFloating(), ChatWidgetFloatingProps, ChatWidgetLauncherSize, ChatWidgetProps, DockStage (+11 more)

### Community 13 - "model-registry.ts"
Cohesion: 0.13
Nodes (23): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+15 more)

### Community 14 - "create-reservation-request.ts"
Cohesion: 0.18
Nodes (18): createWithUniqueReference(), handleCreateReservationRequest(), stringArg(), resolveVerticalPreset(), buildHotelBookingUrl(), computeNights(), formatIsoDate(), generateBookingReference() (+10 more)

### Community 15 - "sip.ts"
Cohesion: 0.42
Nodes (6): ASSEMBLYAI_SIP_HOST, ASSEMBLYAI_SIP_URI, ASSEMBLYAI_TERMINATION_URI, AssemblyAiSipStrategy, getAssemblyAiSipStrategy(), main()

### Community 16 - "refunds/service.ts"
Cohesion: 0.13
Nodes (21): handleRequestRefund(), ResolvedRefundAction, evaluateRefund(), RefundDecision, RefundOrderSnapshot, toCents(), executeRefundRequest(), fail() (+13 more)

### Community 17 - "brand.ts"
Cohesion: 0.05
Nodes (48): GET(), agentDetailInclude, AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow, collectLeadsFieldsSchema (+40 more)

### Community 18 - "button.tsx"
Cohesion: 0.07
Nodes (34): handleVisibility(), AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete(), handleSaveCustom() (+26 more)

### Community 19 - "registry.ts"
Cohesion: 0.08
Nodes (38): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, BuildBookAppointmentPromptOptions, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1() (+30 more)

### Community 20 - "actions/refunds.ts"
Cohesion: 0.27
Nodes (12): RefundsPage(), formatDate(), RefundsClient(), STATUS_ORDER, STATUS_PILLS, approveRefundRequest(), listRefundRequests(), listSchema (+4 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.10
Nodes (38): GET(), encryptCalcomApiKey(), getCalcomMe(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl(), CalendlyTokenResponse, decryptCalendlyToken() (+30 more)

### Community 22 - "calendar/service.ts"
Cohesion: 0.08
Nodes (37): baseAction, mockAgentFindFirst, mockBookExternalSlot, mockCreate, calcomApiBase(), CalcomEnvelope, CalcomEventType, calcomFetch() (+29 more)

### Community 23 - "dependencies"
Cohesion: 0.12
Nodes (23): "WhatsappPhoneNumber", WhatsappPhoneNumber_orgId_idx, WhatsappPhoneNumber_twilioNumber_idx, WhatsappPhoneNumber_twilioNumber_key, "AgentLead", AgentLead_agentId_createdAt_idx, AgentLead_agentId_sessionId_key, AgentLead_orgId_idx (+15 more)

### Community 24 - "form-submit-handler.ts"
Cohesion: 0.08
Nodes (29): formSubmitSchema, POST(), POST(), uiBlockSchema, ChatMessagePayload, handleFormSubmit(), HandleFormSubmitFailure, HandleFormSubmitInput (+21 more)

### Community 25 - "DeployChatWidgetManage.tsx"
Cohesion: 0.09
Nodes (38): DeployChatWidgetPage(), buildChatWidgetDraft(), ChatWidgetDraft, draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabId, ChatWidgetConfigTabs(), ChatWidgetConfigTabsProps (+30 more)

### Community 26 - "brand.ts"
Cohesion: 0.09
Nodes (35): GET(), revalidate, GET(), revalidate, LocaleLayout(), formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt() (+27 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.06
Nodes (50): load(), getWhatsappSettings(), HandoffAlertSettings, parseAlertLanguage(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG (+42 more)

### Community 28 - "shopify/callback/route.ts"
Cohesion: 0.10
Nodes (24): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), ShopifyTokenSet, __testing, newShopifyOAuthNonce() (+16 more)

### Community 29 - "DeployMessengerManage.tsx"
Cohesion: 0.14
Nodes (19): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabs(), Props (+11 more)

### Community 30 - "repull/client.ts"
Cohesion: 0.08
Nodes (35): disconnectRepullAccount(), getApiKey(), getRepullConnectionStatus(), getRepullProperty(), getRepullReservation(), listRepullConversationMessages(), repullConnectProviderPath(), repullRequest() (+27 more)

### Community 31 - "ZernioOAuthButton.tsx"
Cohesion: 0.14
Nodes (20): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps, Props, ZernioConnectButton() (+12 more)

### Community 32 - "repull/connect.ts"
Cohesion: 0.12
Nodes (25): deployPath(), dynamic, GET(), redirectToDeploy(), runtime, dynamic, POST(), runtime (+17 more)

### Community 33 - "DotMatrixHands"
Cohesion: 0.18
Nodes (14): DotMatrixHands(), drawHand(), frame(), onVisibility(), paint(), play(), resize(), stop() (+6 more)

### Community 34 - "shopify/tools.ts"
Cohesion: 0.10
Nodes (35): ToolContext, ShopifyStoreAuthFields, getShopifySessionStore(), fetchCustomerEmail(), fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult (+27 more)

### Community 35 - "AnselioLogo"
Cohesion: 0.14
Nodes (16): metadata, OnboardingPage(), AnselioLogo(), AnselioLogoProps, AnselioLogoSize, AnselioLogoVariant, LOGO_SOURCES, SIZE_CLASS (+8 more)

### Community 36 - "compare/page.tsx"
Cohesion: 0.11
Nodes (36): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+28 more)

### Community 37 - "alerts/index.ts"
Cohesion: 0.12
Nodes (24): AlertLanguage, buildDashboardConversationLink(), buildWhatsAppChatLink(), normalizeWhatsAppNumber(), parseLanguage(), resolveAlertSettings(), ResolvedAlertSettings, alertCopy() (+16 more)

### Community 38 - "LiveMonitorClient.tsx"
Cohesion: 0.16
Nodes (18): LiveMonitorPage(), CHANNEL_META, ChannelBadge(), formatDuration(), formatTime(), LiveMonitorClient(), scheduleRefetch(), RadioIcon() (+10 more)

### Community 39 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 40 - "shopify.ts"
Cohesion: 0.11
Nodes (35): CustomerRef, customerRefs(), POST(), redactCustomer(), runtime, ShopifyWebhookPayload, DeployShopifyPage(), DeployShopifyManage() (+27 more)

### Community 41 - "AppIcon"
Cohesion: 0.06
Nodes (61): AgentDetailError(), AgentNotFound(), StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage(), templateHref(), TemplatesClient() (+53 more)

### Community 42 - "extract-text.ts"
Cohesion: 0.17
Nodes (7): extractTextFromBuffer(), SUPPORTED_EXTENSIONS, SUPPORTED_MIME_TYPES, mammoth@^1.12.0, unpdf@^1.6.2, mammoth, unpdf

### Community 43 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 44 - "booking-block.ts"
Cohesion: 0.14
Nodes (36): handleBookAppointment(), bookingPickerStore, handleShowBookingPicker(), bookSlotFromPicker(), BookSlotFromPickerInput, BookSlotFromPickerResult, loadLocalBusyIntervals(), createGoogleCalendarClient() (+28 more)

### Community 45 - "VoiceCallView.tsx"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 46 - "BillingView.tsx"
Cohesion: 0.21
Nodes (13): PlanCtaButtonProps, PlanCtaInlineButton(), BillingView(), PAID_PLANS, EnterprisePlanCardProps, PhoneAddonCardProps, defaultLabelForPlan(), enterpriseCta() (+5 more)

### Community 47 - "useChat.ts"
Cohesion: 0.12
Nodes (25): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+17 more)

### Community 48 - "repull/inbound.ts"
Cohesion: 0.11
Nodes (31): normalizeRepullProvider(), REPULL_SUPPORTED_CHANNELS, repullAgentChannelForProvider(), repullAllowedProvidersForScope(), repullChannelForProvider(), repullChannelLabel(), RepullOtaChannel, getRepullConversation() (+23 more)

### Community 49 - "llm.ts"
Cohesion: 0.11
Nodes (27): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, buildChatBody(), callLLM() (+19 more)

### Community 50 - "ChatFloating.tsx"
Cohesion: 0.08
Nodes (34): ChatFloating(), ChatFloatingProps, formatDuration(), buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps() (+26 more)

### Community 51 - "i18n/config.ts"
Cohesion: 0.15
Nodes (15): defaultLocale, Locale, locales, routing, COMPARE_HUB, SOLUTIONS_HUB, config, handleI18nRouting (+7 more)

### Community 52 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (40): onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), onSubmit(), assertFolderInOrg() (+32 more)

### Community 53 - "gmail/inbound.ts"
Cohesion: 0.19
Nodes (20): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+12 more)

### Community 54 - "run-question.ts"
Cohesion: 0.15
Nodes (19): AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply(), JudgeResult, parseJudgeJson(), loadKnowledgeContext(), runAgentTestQuestion() (+11 more)

### Community 55 - "inbound/route.ts"
Cohesion: 0.15
Nodes (17): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+9 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tailwindcss@^3.4.17 (+21 more)

### Community 57 - "DeployApiManage.tsx"
Cohesion: 0.15
Nodes (12): ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiResponse, ApiTryPanel() (+4 more)

### Community 58 - "AgentDetailShell.tsx"
Cohesion: 0.23
Nodes (12): AgentDetailPage(), AnalyticsPage(), AgentDetailShell(), AgentDetailShellProps, isValidTab(), replaceTabInUrl(), tabFromSearch(), AGENT_DETAIL_TAB_IDS (+4 more)

### Community 59 - "gmail-connection.ts"
Cohesion: 0.11
Nodes (36): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+28 more)

### Community 60 - "DocActionsSelect"
Cohesion: 0.20
Nodes (12): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+4 more)

### Community 61 - "wizard-types.ts"
Cohesion: 0.17
Nodes (12): getInitialWizardState(), initialWizardState, ONBOARDING_STEP_ORDER, OnboardingStep, WizardFormState, wizardStateFromTemplate(), AGENT_TEMPLATE_CATEGORIES, AGENT_TEMPLATES (+4 more)

### Community 62 - "custom-form-action.ts"
Cohesion: 0.06
Nodes (47): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), listOrgLeadsSchema (+39 more)

### Community 63 - "book-appointment-action.ts"
Cohesion: 0.20
Nodes (15): BookAppointmentActionDraft, validateBookAppointmentDraft(), BookAppointmentActionConfig, BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE, DEFAULT_DURATION_MINUTES, DEFAULT_MAX_DAYS_AHEAD (+7 more)

### Community 64 - "AgentDetailAgentTab.tsx"
Cohesion: 0.06
Nodes (54): AgentDetailTabId, AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar() (+46 more)

### Community 65 - "repull.ts"
Cohesion: 0.12
Nodes (30): DeployAirbnbPage(), DeployBookingPage(), DeployRepullManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleRefresh(), handleSaveSettings() (+22 more)

### Community 66 - "process-message.ts"
Cohesion: 0.10
Nodes (29): buildCustomFormActionDraft(), handleSave(), RefundActionDraft, updateCustomFormActionSettings(), executeOneTool(), executeToolCalls(), processMessage(), ProcessMessageInput (+21 more)

### Community 67 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (30): HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview(), navigation, FaqItem (+22 more)

### Community 68 - "logServerWarning"
Cohesion: 0.09
Nodes (52): register(), moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), bindPhoneNumberAgent(), importPhoneNumber(), ASSEMBLYAI_BYOC_VARS, ASSEMBLYAI_PHONE_VARS (+44 more)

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
Cohesion: 0.16
Nodes (19): POST(), maybeRedactPii(), redactPii(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact (+11 more)

### Community 73 - "web-chat-config.ts"
Cohesion: 0.15
Nodes (18): resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonItem, CustomButtonKind, isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS (+10 more)

### Community 74 - "pbxme/client.ts"
Cohesion: 0.18
Nodes (18): apiPost(), assignDid(), formatPbxmeNetworkError(), getInitialAuthToken(), getPbxmeCredentials(), isPbxmeRateLimited(), listDids(), login() (+10 more)

### Community 75 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.27
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 76 - "MockCard"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 77 - "ConversationDetailSheet.tsx"
Cohesion: 0.10
Nodes (31): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+23 more)

### Community 78 - "sync-agent.ts"
Cohesion: 0.08
Nodes (50): prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings, buildGuardrailPromptSection(), getToolDefinitionsForAgent(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+42 more)

### Community 79 - "app-url.ts"
Cohesion: 0.24
Nodes (14): GET(), NO_STORE_HEADERS, runtime, getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl() (+6 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (15): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+7 more)

### Community 81 - "booking-flow.ts"
Cohesion: 0.24
Nodes (13): ZernioWhatsAppFlowMessage, asRecord(), BOOKING_FLOW_SCREEN, normalizeFlowTime(), parseJsonObject(), parseZernioFlowSubmission(), pickString(), readZernioBookingFlowId() (+5 more)

### Community 83 - "pricing/page.tsx"
Cohesion: 0.14
Nodes (23): PAID_CARD_PLANS, CONVERSATION_OVERAGE_MAD_PER_100, OVERAGE_RATES, isPhoneAddonEligible(), monthlyCallMinuteCap(), PHONE_ADDON_ELIGIBLE, PHONE_EXTRA_CONCURRENT_LINE_MONTHLY_MAD_CENTS, PHONE_EXTRA_SOCIAL_ACCOUNT_MONTHLY_MAD_CENTS (+15 more)

### Community 84 - "agent-chat-handler.ts"
Cohesion: 0.08
Nodes (35): chatRequestSchema, POST(), chatRequestSchema, POST(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload() (+27 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 86 - "web-chat-access.ts"
Cohesion: 0.32
Nodes (11): contextSecret(), hmacBase64(), hmacHex(), normalizeShopDomain(), safeEqual(), shopifySignedParamMessage(), signShopifyWidgetContext(), verifyShopifyAppProxySignature() (+3 more)

### Community 87 - "zod"
Cohesion: 0.10
Nodes (33): GET(), querySchema, GET(), paramsSchema, querySchema, POST(), transcribeRequestSchema, CONVERSATION_RETENTION_DAYS (+25 more)

### Community 88 - "SkeletonBlock"
Cohesion: 0.15
Nodes (19): DeployLoading(), AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), AnalyticsLoading(), SkeletonChartStatCard(), BillingLoading() (+11 more)

### Community 89 - "app/layout.tsx"
Cohesion: 0.07
Nodes (28): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, CONTENT_PATHS (+20 more)

### Community 90 - "crawl-website.ts"
Cohesion: 0.22
Nodes (12): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), fetchSitemapUrls() (+4 more)

### Community 91 - "zernio.ts"
Cohesion: 0.11
Nodes (24): handleConnect(), mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, existingProfileIdFromError(), getOrCreateZernioProfile(), initiateZernioOAuth() (+16 more)

### Community 92 - "run-question.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 93 - "tool-dispatch.ts"
Cohesion: 0.18
Nodes (18): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), getToolHandler(), AssemblyAiHttpTool, dispatchAssemblyAiTool() (+10 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 96 - "getOrgPrismaId"
Cohesion: 0.09
Nodes (40): buildBookAppointmentActionDraft(), draftsEqual(), BookAppointmentActionSheet(), handleCalendarIdChange(), handleConnectCalcom(), handleDisconnect(), handleSave(), formatAppointmentLabel() (+32 more)

### Community 97 - "watch.ts"
Cohesion: 0.16
Nodes (24): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+16 more)

### Community 98 - "with"
Cohesion: 0.39
Nodes (7): useTypewriter(), IndustryConversation(), IndustryStageClient(), Props, RevealHeading(), RevealWord(), AgentIcon()

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.15
Nodes (5): files, locales, missing, root, walk()

### Community 100 - "checkout/route.ts"
Cohesion: 0.21
Nodes (10): bodySchema, dynamic, POST(), createCheckout(), CreateCheckoutInput, getVariant(), headers(), JsonApiEnvelope (+2 more)

### Community 101 - "DashboardClient.tsx"
Cohesion: 0.06
Nodes (48): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, CHANNEL_COLORS, chartConfig, ChartKey, chartTabs (+40 more)

### Community 102 - "prisma.ts"
Cohesion: 0.10
Nodes (22): GET(), DEFAULT_SETTINGS, PhoneSettings, updatePhoneSettings(), maybeSyncAssemblyAiAgent(), prisma, APP_URL, getPhoneDeployDiagnostics() (+14 more)

### Community 103 - "blog/[slug]/page.tsx"
Cohesion: 0.07
Nodes (37): BlogIndexPage(), generateMetadata(), BlogPostPage(), generateMetadata(), generateMetadata(), BlogCard, BlogLayout(), BlogShare() (+29 more)

### Community 104 - "updateAgentDeployment"
Cohesion: 0.11
Nodes (29): DeployStubPage(), AgentDetailDeployTab(), handleFeaturedToggle(), handleIntegrationToggle(), buildIntegrationState(), Props, handleWebChatToggle(), DeployComingSoonPanel() (+21 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.11
Nodes (18): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, indexnow (+10 more)

### Community 106 - "DeployHelpPageManage.tsx"
Cohesion: 0.09
Nodes (34): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), handleHelpPageToggle() (+26 more)

### Community 107 - "zernio/inbound.ts"
Cohesion: 0.19
Nodes (17): POST(), deliverAlert(), wasRecentlyAlerted(), formatBookingBlockAsText(), sendZernioMessage(), sendZernioWhatsAppFlowMessage(), zernioFetch(), findOrCreateSession() (+9 more)

### Community 108 - "verticals/index.ts"
Cohesion: 0.17
Nodes (10): buildVerticalPromptSection(), CLINIC, GENERIC, HOTEL, PRESETS, REAL_ESTATE, STAY_TIMEZONE, BookingKind (+2 more)

### Community 109 - "organization.ts"
Cohesion: 0.21
Nodes (16): actionsRedirect(), GET(), actionsRedirect(), GET(), GET(), GET(), GET(), absoluteUrl() (+8 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 111 - "llm.ts"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 112 - "sendEmail"
Cohesion: 0.26
Nodes (8): companySizeSchema, POST(), salesContactSchema, AlertNotConfiguredError, sendAlertEmail(), getResendClient(), sendEmail(), notifyPropertyTeam()

### Community 113 - "PricingPage"
Cohesion: 0.20
Nodes (10): buildCtaLabels(), PricingPage(), buttonClassName(), PlanCtaButton(), EnterprisePlanCard(), PhoneAddonCard(), PlanPricingCard(), META_KEY_TO_PLAN (+2 more)

### Community 114 - "handlers.ts"
Cohesion: 0.19
Nodes (12): DtmfRequest, dtmfRequestStore, getMockAccount(), getMockOrder(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+4 more)

### Community 115 - "signature.ts"
Cohesion: 0.27
Nodes (7): ParsedSignature, parseRepullSignatureHeader(), REPULL_SIGNATURE_TOLERANCE_SECONDS, RepullSignatureFailure, RepullSignatureResult, safeEqualHex(), verifyRepullSignature()

### Community 116 - "InboxClient"
Cohesion: 0.24
Nodes (7): InboxPage(), formatDurationDisplay(), formatSessionDate(), InboxClient(), scheduleRefetch(), uniqSorted(), getInboxSessions()

### Community 117 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 118 - "loadDeployAgent"
Cohesion: 0.12
Nodes (20): DeployApiPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), metadata, WhatsAppPreviewPage() (+12 more)

### Community 119 - "api-config.ts"
Cohesion: 0.24
Nodes (11): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStepKey, OptimizeVisual, Props (+3 more)

### Community 120 - "prisma.ts"
Cohesion: 0.07
Nodes (50): EscalationsActionDraft, TRIGGER_FIELD_MAP, maskKeypadEntries(), applyEscalation(), buildTriggerLabels(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest() (+42 more)

### Community 121 - "[[...sign-in]]/page.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 122 - "NewAgentWizard.tsx"
Cohesion: 0.19
Nodes (16): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), NewAgentPage(), CreativityStep() (+8 more)

### Community 123 - "webhook-config.ts"
Cohesion: 0.32
Nodes (11): GET(), logServerError(), createRepullWebhook(), listRepullWebhooks(), rotateRepullWebhookSecret(), ensureRepullWebhook(), getEnvRepullWebhookSecret(), getRepullWebhookSecret() (+3 more)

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

### Community 128 - "AgentLifecycle.tsx"
Cohesion: 0.33
Nodes (7): AgentLifecycle(), AgentLifecycleClient, LifecycleStep, SectionPlaceholder(), SectionPlaceholderProps, StackSpread, StackSpreadSection()

### Community 129 - "DeployChannelsClient.tsx"
Cohesion: 0.14
Nodes (17): EASE_OUT, DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient() (+9 more)

### Community 130 - "save-lead.ts"
Cohesion: 0.10
Nodes (29): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField(), resolveSourceChannel() (+21 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 132 - "voice-catalog.ts"
Cohesion: 0.22
Nodes (9): getVoicePersona(), getVoicePersonaDisplayName(), PERSONA_COPY, PERSONA_TTS_VOICE_MAP, VOICE_PERSONA_DETAILS, VOICE_PERSONAS, VOICE_PREVIEW_AUDIO_SRC, VoicePersona (+1 more)

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.25
Nodes (8): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES, WIDGET_CONFIG

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 135 - "@prisma/client"
Cohesion: 0.24
Nodes (10): LanguagesStepProps, OPTIONS, AgentCardMetaFooterProps, LANGUAGE_FLAG, LANGUAGE_ORDER, CHANNEL_META, ArabicFlag(), DarijaFlag() (+2 more)

### Community 136 - "LandingPricingSection.tsx"
Cohesion: 0.36
Nodes (7): LandingPricingSection(), yearlyPrice(), PricingCards(), PricingPlan, formatPrice(), getLocalizedPlanMeta(), PlanMeta

### Community 137 - "next.config.mjs"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.36
Nodes (7): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp()

### Community 139 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 140 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 141 - "list-available-slots.ts"
Cohesion: 0.31
Nodes (9): buildDateTimeContextSection(), resolvePromptTimeZone(), handleListAvailableSlots(), parseYmd(), addCivilDays(), resolveNaturalDate(), resolveNaturalTime(), listExternalSlots() (+1 more)

### Community 142 - "CreativityStep.tsx"
Cohesion: 0.25
Nodes (3): CreativityStepProps, LEVELS, SelectableCardProps

### Community 143 - "WordPressSetupTab.tsx"
Cohesion: 0.11
Nodes (18): HelpPageEmbedSectionProps, messagesByLocale, useDeploySitesMessages(), WidgetEmbedFromAgentProps, WidgetEmbedSnippetSection(), WidgetEmbedSnippetSectionProps, WordPressConfigTabId, WordPressConfigTabs() (+10 more)

### Community 144 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 145 - "billing/page.tsx"
Cohesion: 0.20
Nodes (13): clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST(), SubscriptionAttrs, syncSubscriptionToOrg(), BillingPage() (+5 more)

### Community 146 - "TemplateStackedCard.tsx"
Cohesion: 0.36
Nodes (7): AgentCardMetaFooter(), CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), TemplateAvatar(), TemplateStackedCard(), TemplateStackedCardProps

### Community 147 - "reservations.ts"
Cohesion: 0.26
Nodes (12): ReservationsPage(), formatDate(), ReservationsClient(), STATUS_ORDER, STATUS_PILLS, TableHeader, listReservations(), listSchema (+4 more)

### Community 148 - "stats-bold.tsx"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 149 - "server/index.ts"
Cohesion: 0.33
Nodes (3): app, handle, PORT

### Community 150 - "agent-security/rate-limit.ts"
Cohesion: 0.46
Nodes (5): POST(), clientIpFromHeaders(), consumeChatRateLimit(), hitsByKey, resetChatRateLimitForTests()

### Community 151 - "env"
Cohesion: 0.83
Nodes (3): "WhatsappMessageDedupe", WhatsappMessageDedupe_createdAt_idx, WhatsappMessageDedupe_messageId_key

### Community 155 - "webhook-payload.ts"
Cohesion: 0.31
Nodes (9): MESSAGE_EVENT, asNumber(), asRecord(), asString(), parseConnectSessionCompleted(), parseRepullWebhookEvent(), parseReservationMessageReceived(), RecordValue (+1 more)

### Community 160 - "widget-embed-snippets.ts"
Cohesion: 0.60
Nodes (4): buildWidgetEmbedSnippet(), buildWidgetFloatingSnippet(), buildWidgetIframeSnippet(), WidgetEmbedSnippetKind

### Community 162 - "AgentTestsPanel.tsx"
Cohesion: 0.16
Nodes (21): AgentTestsPanel(), FailedMark(), InProgressMark(), PanelRow, PassedMark(), Props, rowFromPersisted(), RowStatus (+13 more)

### Community 179 - "DeployWhatsAppManage.tsx"
Cohesion: 0.14
Nodes (20): DeployWhatsAppPage(), DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs() (+12 more)

## Knowledge Gaps
- **8 isolated node(s):** `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST`, `USER_REQUESTED`, `@modelcontextprotocol/server-sequential-thinking` (+3 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1210 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `form-submit-handler.ts` to `Button`, `save-lead.ts`, `useRouter`, `AgentStackedCard.tsx`, `[[...sign-in]]/page.tsx`, `@prisma/client`, `DeployApiManage.tsx`, `package.json`, `pipeline.ts`, `model-registry.ts`, `CreativityStep.tsx`, `create-reservation-request.ts`, `refunds/service.ts`, `brand.ts`, `button.tsx`, `registry.ts`, `billing/page.tsx`, `calendar/connect.ts`, `calendar/service.ts`, `DeployChatWidgetManage.tsx`, `collect-leads-action.ts`, `shopify/callback/route.ts`, `repull/client.ts`, `repull/connect.ts`, `AgentTestsPanel.tsx`, `shopify/tools.ts`, `AppIcon`, `BillingView.tsx`, `repull/inbound.ts`, `DeployWhatsAppManage.tsx`, `actions/knowledge.ts`, `run-question.ts`, `inbound/route.ts`, `DeployApiManage.tsx`, `AgentDetailShell.tsx`, `gmail-connection.ts`, `wizard-types.ts`, `custom-form-action.ts`, `book-appointment-action.ts`, `AgentDetailAgentTab.tsx`, `process-message.ts`, `inbound/route.ts`, `web-chat-config.ts`, `ConversationDetailSheet.tsx`, `migrate-suggested-messages.ts`, `ToneStep.tsx`, `agent-chat-handler.ts`, `zod`, `getOrgPrismaId`, `watch.ts`, `prisma.ts`, `updateAgentDeployment`, `DeployHelpPageManage.tsx`, `zernio/inbound.ts`, `verticals/index.ts`, `AgentDetailSecurityTab`, `PricingPage`, `prisma.ts`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` to the rest of the system?**
  _8 weakly-connected nodes found - possible missing edges._
- **Should `auth.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10810810810810811 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Button`, `DeployChannelsClient.tsx`, `useRouter`, `AgentStackedCard.tsx`, `ChatWidget.tsx`, `LandingPricingSection.tsx`, `WhatsAppChatMock.tsx`, `LeadsClient.tsx`, `ChatWidgetFloating.tsx`, `CreativityStep.tsx`, `WordPressSetupTab.tsx`, `stats-bold.tsx`, `button.tsx`, `reservations.ts`, `actions/refunds.ts`, `DeployChatWidgetManage.tsx`, `DeployMessengerManage.tsx`, `AnselioLogo`, `compare/page.tsx`, `LiveMonitorClient.tsx`, `AppIcon`, `ThreeWaysSection.tsx`, `VoiceCallView.tsx`, `ChatFloating.tsx`, `DeployApiManage.tsx`, `AgentDetailAgentTab.tsx`, `[locale]/page.tsx`, `twilio/client.ts`, `PhoneCallPreviewPanel.tsx`, `ConversationDetailSheet.tsx`, `getOrgPrismaId`, `with`, `DashboardClient.tsx`, `blog/[slug]/page.tsx`, `DeployHelpPageManage.tsx`, `InboxClient`, `loadDeployAgent`, `api-config.ts`, `NewAgentWizard.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.03984980620155039 - nodes in this community are weakly interconnected._
- **Why does `next` connect `app/layout.tsx` to `AgentLifecycle.tsx`, `DeployChannelsClient.tsx`, `cn`, `useRouter`, `ChatWidget.tsx`, `@prisma/client`, `LeadsClient.tsx`, `push/route.ts`, `package.json`, `brand.ts`, `billing/page.tsx`, `button.tsx`, `actions/refunds.ts`, `calendar/connect.ts`, `agent-security/rate-limit.ts`, `reservations.ts`, `form-submit-handler.ts`, `server/index.ts`, `brand.ts`, `collect-leads-action.ts`, `shopify/callback/route.ts`, `DeployMessengerManage.tsx`, `ZernioOAuthButton.tsx`, `repull/connect.ts`, `AnselioLogo`, `compare/page.tsx`, `LiveMonitorClient.tsx`, `shopify.ts`, `AppIcon`, `ThreeWaysSection.tsx`, `useChat.ts`, `DeployWhatsAppManage.tsx`, `actions/knowledge.ts`, `i18n/config.ts`, `inbound/route.ts`, `AgentDetailShell.tsx`, `gmail-connection.ts`, `AgentDetailAgentTab.tsx`, `repull.ts`, `[locale]/page.tsx`, `inbound/route.ts`, `session-handler.ts`, `ConversationDetailSheet.tsx`, `app-url.ts`, `migrate-suggested-messages.ts`, `agent-chat-handler.ts`, `zod`, `zernio.ts`, `tool-dispatch.ts`, `getOrgPrismaId`, `watch.ts`, `with`, `DashboardClient.tsx`, `prisma.ts`, `blog/[slug]/page.tsx`, `updateAgentDeployment`, `zernio/inbound.ts`, `organization.ts`, `sendEmail`, `robots.ts`, `loadDeployAgent`, `api-config.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.04002278877652756 - nodes in this community are weakly interconnected._