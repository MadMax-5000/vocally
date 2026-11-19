# Graph Report - Vocally  (2026-11-14)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4164 nodes · 13408 edges · 170 communities (155 shown, 15 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `21eaaf91`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useRouter
- AppIcon
- cn
- react
- Button
- pricing/page.tsx
- calendly/client.ts
- ChatWidgetSettingRow
- logger.ts
- sync-agent.ts
- custom-form-action.ts
- getOrgPrismaId
- LeadsClient.tsx
- @prisma/client
- ChatWidget.tsx
- about/page.tsx
- AgentDetailAgentTab.tsx
- brand.ts
- phone-connection.ts
- logServerWarning
- registry.ts
- calendar/connect.ts
- agents.ts
- dependencies
- language-router.ts
- logServerError
- metadata.ts
- collect-leads-action.ts
- actions/knowledge.ts
- AgentStackedCard.tsx
- [locale]/page.tsx
- avatars.tsx
- vapi-sip.ts
- package.json
- web-chat-config.ts
- shopify/tools.ts
- KnowledgeBaseClient.tsx
- DeployHelpPageManage.tsx
- AgentDetailTabs.tsx
- gmail/oauth.ts
- shopify.ts
- InboxClient.tsx
- AgentDetailKnowledgeTab.tsx
- hostaway/inbound.ts
- parseWebChatConfig
- tts.ts
- loadDeployAgent
- useChat.ts
- agent-chat-handler.ts
- AgentDetailDeployTab.tsx
- updateAgentDeployment
- config/route.ts
- ConversationDetailSheet.tsx
- devDependencies
- lemonsqueezy/route.ts
- DashboardClient.tsx
- hostaway/client.ts
- DeployEmailManage.tsx
- SkeletonBlock
- shopify/auth.ts
- health-check.ts
- suggested-messages-action.ts
- gmail/inbound.ts
- connect/callback/route.ts
- localizedPageMetadata
- whatsapp-connection.ts
- agent-card-shared.tsx
- model-registry.ts
- hostaway.ts
- twilio/client.ts
- inbound/route.ts
- sms-connection.ts
- components.json
- ActionCatalogIcon.tsx
- CustomButtonsEditor.tsx
- DeploySmsManage.tsx
- MockCard
- process-message.ts
- agent-security/constants.ts
- hostaway/route.ts
- migrate-suggested-messages.ts
- ChatWidgetFloating.tsx
- gmail-connection.ts
- Anselio_Settings
- vitest
- whatsapp/connect.ts
- session-handler.ts
- book-appointment-action.ts
- ThreeWaysSection.tsx
- getAppOrigin
- list-org-leads.ts
- zernio/client.ts
- run-question.ts
- compilerOptions
- shopify/callback/route.ts
- DeployMessengerManage.tsx
- framer-motion
- stack-spread.tsx
- with
- whatsapp/service.ts
- zernio.ts
- IndustryStageClient.tsx
- vector-store.ts
- sms/service.ts
- calendar-connection.ts
- DeployWhatsAppManage.tsx
- shopify/client.ts
- scripts
- store-service.ts
- sessions.ts
- AgentDetailSecurityTab
- llm.ts
- seed.ts
- verify-ai-visibility.mjs
- AgentDetailAnalyticsTab.tsx
- DocActionsSelect
- ZernioOAuthButton.tsx
- AgentLifecycleClient.tsx
- channels.ts
- api-config.ts
- robots.ts
- whatsapp-settings.ts
- DeployChannelsClient.tsx
- middleware.ts
- assemblyai/tools.ts
- zernio/inbound.ts
- HostawayDeployPage.tsx
- PhoneCallPreviewPanel.tsx
- agent-tests.ts
- ChatVisual.tsx
- SuccessRateChart.tsx
- audit-dashboard-i18n.mjs
- shopify/context.ts
- [[...sign-in]]/page.tsx
- VoiceCallView.tsx
- errors/index.ts
- crawl-website.ts
- next.config.mjs
- seed-product-assistant.ts
- build-wordpress-plugin.mjs
- push/route.ts
- InstagramConfigTabs.tsx
- AgentLifecycle.tsx
- HeroVoiceSpheres.tsx
- callLLM
- anselio-widget.js
- pipeline.ts
- sendEmail
- stats-bold.tsx
- VoiceVisual.tsx
- session-title.ts
- env
- ugc-faces.ts
- @hugeicons/react
- tailwindcss
- blue-green.sh
- extends
- detect-currency.ts
- @clerk/localizations
- date-fns
- @radix-ui/react-label
- resend

## God Nodes (most connected - your core abstractions)
1. `cn()` - 336 edges
2. `AppIcon()` - 222 edges
3. `next-intl` - 172 edges
4. `react` - 151 edges
5. `getOrgPrismaId()` - 138 edges
6. `Button` - 135 edges
7. `next` - 110 edges
8. `Link` - 99 edges
9. `prisma` - 96 edges
10. `logServerWarning()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `SelectGroup()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectLabel()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `SelectSeparator()` --calls--> `cn()`  [EXTRACTED]
  components/ui/select.tsx → lib/utils.ts
- `POST()` --calls--> `validateTwilioWebhook()`  [EXTRACTED]
  app/api/webhooks/twilio/sms/route.ts → lib/twilio/validate.ts
- `handleWhatsappToggle()` --calls--> `updateAgentDeployment()`  [EXTRACTED]
  components/dashboard/agent-detail/deploy/DeployWhatsAppManage.tsx → lib/actions/agents.ts

## Import Cycles
- 2-file cycle: `lib/deploy/suggested-messages-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts`
- 2-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-form-action.ts`
- 2-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/escalation-action.ts`
- 2-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/custom-form-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-form-action.ts`
- 3-file cycle: `lib/deploy/collect-leads-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/collect-leads-action.ts`
- 3-file cycle: `lib/deploy/custom-button-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/custom-button-action.ts`
- 3-file cycle: `lib/deploy/book-appointment-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/book-appointment-action.ts`
- 3-file cycle: `lib/deploy/escalation-action.ts -> lib/deploy/web-chat-config.ts -> lib/deploy/suggested-messages-action.ts -> lib/deploy/escalation-action.ts`

## Communities (170 total, 15 thin omitted)

### Community 0 - "useRouter"
Cohesion: 0.06
Nodes (93): ChatInlineForm(), handleSubmit(), validate(), ChatInlineFormProps, isActionImplemented(), ActionSheetEmpty(), ActionSheetEnableRow(), ActionSheetEnableRowProps (+85 more)

### Community 1 - "AppIcon"
Cohesion: 0.07
Nodes (54): AgentDetailError(), AgentNotFound(), KnowledgeDocRow, KnowledgeStepProps, StartStep(), StartStepProps, AgentsPage(), AgentTemplatesPage() (+46 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (65): Bubble(), InstagramDmPreviewPanel(), InstagramDmPreviewPanelProps, PreviewViewport, AppSidebar(), operationsItems, SidebarBrand(), SidebarIcon (+57 more)

### Community 3 - "react"
Cohesion: 0.04
Nodes (47): AgentDetailSecurityTabProps, ApiConfigTabId, ApiConfigTabs(), ApiConfigTabsProps, ApiExamplesTab(), ApiExamplesTabProps, LANGUAGES, ApiSetupTab() (+39 more)

### Community 4 - "Button"
Cohesion: 0.06
Nodes (46): CompleteStep(), CompleteStepProps, AgentDetailTopbar(), AgentDetailTopbarProps, AgentPublishButton(), AgentVariablesSheet(), handleAdd(), handleDelete() (+38 more)

### Community 5 - "pricing/page.tsx"
Cohesion: 0.07
Nodes (52): buildCtaLabels(), PAID_CARD_PLANS, PricingPage(), buttonClassName(), PlanCtaButton(), PlanCtaButtonProps, PlanCtaInlineButton(), BillingPlan (+44 more)

### Community 6 - "calendly/client.ts"
Cohesion: 0.07
Nodes (56): dtmfRequestStore, getMockAccount(), getMockOrder(), handleBookAppointment(), handleCheckOrderStatus(), handleCreateTicket(), handleLookupAccount(), handleRequestSecureInput() (+48 more)

### Community 7 - "ChatWidgetSettingRow"
Cohesion: 0.05
Nodes (37): ChatWidgetDraft, ChatWidgetColorField(), ChatWidgetColorFieldProps, normalizeHex(), ChatWidgetConfigTabId, ChatWidgetConfigTabsProps, ChatWidgetContentTab(), ChatWidgetContentTabProps (+29 more)

### Community 8 - "logger.ts"
Cohesion: 0.07
Nodes (49): buildEscalationsActionDraft(), EscalationsActionDraft, TRIGGER_FIELD_MAP, maskKeypadEntries(), applyEscalation(), checkAiFailure(), checkNegativeSentiment(), checkUnsupportedRequest() (+41 more)

### Community 9 - "sync-agent.ts"
Cohesion: 0.08
Nodes (45): extractBearer(), GET(), handleToolRequest(), POST(), timingSafeEqualString(), AssemblyAiAgentPayload, AssemblyAiAgentRecord, AssemblyAiSessionArtifact (+37 more)

### Community 10 - "custom-form-action.ts"
Cohesion: 0.07
Nodes (47): CustomFormActionDraft, draftsEqual(), emptyFormField(), fieldsEqual(), newFieldId(), addField(), updateField(), CustomFormPreview() (+39 more)

### Community 11 - "getOrgPrismaId"
Cohesion: 0.10
Nodes (33): formSubmitSchema, querySchema, paramsSchema, querySchema, GET(), GET(), GET(), GET() (+25 more)

### Community 12 - "LeadsClient.tsx"
Cohesion: 0.08
Nodes (40): LeadsPage(), LeadsPageProps, LiveMonitorPage(), CAPTURE_TYPE_LABEL_KEYS, CAPTURE_TYPE_PILLS, CHANNEL_META, formatLeadDate(), LeadDetailSheet() (+32 more)

### Community 13 - "@prisma/client"
Cohesion: 0.06
Nodes (31): goToStep(), KnowledgeDocRow, NewAgentWizard(), stepIndex(), WizardAction, wizardReducer(), CreativityStep(), CreativityStepProps (+23 more)

### Community 14 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (36): ChatCustomButtonsRow(), ChatCustomButtonsRowProps, ChatComposerVoiceSlot, ChatMessageComposer(), ChatMessageComposerProps, formatDuration(), ChatSuggestionPills(), ChatSuggestionPillsLayout (+28 more)

### Community 15 - "about/page.tsx"
Cohesion: 0.09
Nodes (37): AboutPage(), AUDIENCE_ITEMS, CAPABILITY_ITEMS, COMPLIANCE_ITEMS, STEP_ITEMS, ComparePage(), CRITERIA, FIT_ITEMS (+29 more)

### Community 16 - "AgentDetailAgentTab.tsx"
Cohesion: 0.09
Nodes (43): AgentDetailAgentTab(), saveLanguage(), savePrompts(), saveVoice(), AgentDetailAgentTabProps, SelectRow(), VoiceAvatar(), VoiceAvatarLarge() (+35 more)

### Community 17 - "brand.ts"
Cohesion: 0.09
Nodes (36): GET(), revalidate, GET(), revalidate, LocaleLayout(), formatToolDefinitions(), ProductAssistantPromptContext, productAssistantSystemPrompt() (+28 more)

### Community 18 - "phone-connection.ts"
Cohesion: 0.09
Nodes (38): DeployPhonePage(), DeployPhoneManage(), refreshSettings(), isPhoneDeploymentEnabled(), Props, PhoneConfigTabId, PhoneConfigTabs(), PhoneConfigTabsProps (+30 more)

### Community 19 - "logServerWarning"
Cohesion: 0.10
Nodes (41): bindPhoneNumberAgent(), assertAssemblyAiByocEnv(), assertAssemblyAiPhoneEnv(), assertAssemblyAiSecretAndAppUrl(), assertPhoneDeployEnv(), logServerWarning(), apiPost(), assignDid() (+33 more)

### Community 20 - "registry.ts"
Cohesion: 0.09
Nodes (31): AgentPersonalityInput, buildAgentPersonalityPromptSection(), TONE_LABELS, TYPE_LABELS, buildBookAppointmentPromptSection(), ChatBotPromptInput, chatBotSystemPromptV1(), buildCustomFormPromptSection() (+23 more)

### Community 21 - "calendar/connect.ts"
Cohesion: 0.11
Nodes (37): actionsRedirect(), GET(), actionsRedirect(), GET(), absoluteUrl(), getCalendlyUserMe(), getValidCalendlyAccessToken(), buildCalendlyAuthUrl() (+29 more)

### Community 22 - "agents.ts"
Cohesion: 0.05
Nodes (43): NewAgentPage(), agentDetailInclude, ensureOrgDocsLoaded(), AgentAppointmentListItem, AgentLeadListItem, agentVariableUpsertSchema, agentVoiceSchema, AttachedAgentKnowledgeRow (+35 more)

### Community 23 - "dependencies"
Cohesion: 0.04
Nodes (45): dependencies, @clerk/nextjs@^6.33.0, clsx@^2.1.1, cmdk@^1.1.1, framer-motion@^12.38.0, geist@^1.7.2, googleapis@^172.0.0, lucide-react@^1.43.0 (+37 more)

### Community 24 - "language-router.ts"
Cohesion: 0.12
Nodes (33): buildGatherUrl(), buildTwiLResponse(), POST(), buildTwiLResponse(), POST(), prependRecordingConsent(), recordingConsentLine(), AgentGuardrailSettings (+25 more)

### Community 25 - "logServerError"
Cohesion: 0.11
Nodes (34): GET(), DtmfRequest, logServerError(), ws@^8.20.1, ws, app, handle, PORT (+26 more)

### Community 26 - "metadata.ts"
Cohesion: 0.08
Nodes (27): fontVariables, geist, instrumentSerif, inter, metadata, RootLayout(), metadata, metadata (+19 more)

### Community 27 - "collect-leads-action.ts"
Cohesion: 0.09
Nodes (33): buildCollectLeadsActionDraft(), CollectLeadsActionDraft, buildCollectLeadsPromptSection(), computeMissingRequired(), handleSaveLead(), isLeadComplete(), maybeNotifyCompleteLead(), mergeLeadField() (+25 more)

### Community 28 - "actions/knowledge.ts"
Cohesion: 0.09
Nodes (30): UrlDialog(), onSubmit(), chunkInsertRowsWithValidEmbeddings(), createFolderSchema, createKnowledgeFromUrl(), createTextSchema, createUrlSchema, isValidHttpUrl() (+22 more)

### Community 29 - "AgentStackedCard.tsx"
Cohesion: 0.10
Nodes (25): AgentMoreActionsMenu(), AgentMoreActionsMenuProps, copyShareableLink(), copyToClipboard(), AgentActionsMenu(), AgentActionsMenuProps, AgentAvatarWithStatus(), AgentCardData (+17 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (25): DashboardLayout(), metadata, HomePage(), DeferredProductAssistantWidget(), ProductAssistantWidget, FinalCtaSection(), conversations, InboxPreview() (+17 more)

### Community 31 - "avatars.tsx"
Cohesion: 0.08
Nodes (38): AgentCard(), ALL_AGENTS, AvatarShowcase(), CardProps, FARIS, FarisCard(), FarisIcon(), IconProps (+30 more)

### Community 32 - "vapi-sip.ts"
Cohesion: 0.13
Nodes (30): disconnectPhoneNumber(), moroccanE164Schema, importByocNumberToVapi(), removeByocNumberFromVapi(), isMoroccanE164(), normalizeE164(), normalizeMoroccanPhone(), toMoroccanUssdDestination() (+22 more)

### Community 33 - "package.json"
Cohesion: 0.05
Nodes (36): @deepgram/sdk@^5.2.0, dotenv@^17.4.2, g711@^1.0.1, node-wav@^0.0.2, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-popover@^1.1.15, @radix-ui/react-radio-group@^1.4.1 (+28 more)

### Community 34 - "web-chat-config.ts"
Cohesion: 0.11
Nodes (30): metadata, parseWidgetLayout(), WidgetPage(), WidgetPageClient(), WidgetPageClientProps, ChatWidgetEmbedSection(), ChatWidgetEmbedSectionProps, WidgetEmbedFromAgent() (+22 more)

### Community 35 - "shopify/tools.ts"
Cohesion: 0.11
Nodes (28): fetchProductByHandle(), listCustomerOrders(), OrdersQueryResult, ProductsQueryResult, searchOrders(), searchProducts(), ShopifyOrder, ShopifyProduct (+20 more)

### Community 36 - "KnowledgeBaseClient.tsx"
Cohesion: 0.11
Nodes (26): KnowledgePage(), TextDialog(), onSubmit(), ActionCard(), FilesDialog(), onSubmit(), FolderDialog(), onSubmit() (+18 more)

### Community 37 - "DeployHelpPageManage.tsx"
Cohesion: 0.11
Nodes (24): HelpPageFrameProps, HelpPagePreviewFrame(), HelpPageShell(), HelpPageShellProps, LogoMark(), NavLinkItem(), DeployHelpPageManage(), handleHelpPageToggle() (+16 more)

### Community 38 - "AgentDetailTabs.tsx"
Cohesion: 0.11
Nodes (29): AgentDetailPage(), AgentDetailTabId, AgentDetailAdvancedTab(), handleCreativity(), handleCustomRoleBlur(), handleCustomToneBlur(), handleDescriptionBlur(), handleNameBlur() (+21 more)

### Community 39 - "gmail/oauth.ts"
Cohesion: 0.15
Nodes (26): GET(), parseLabelIds(), getGmailClientByEmail(), getGmailClientForAgent(), getGmailConnectionForAgent(), connectGmailForAgent(), disconnectGmailForAgent(), getDefaultLabelIds() (+18 more)

### Community 40 - "shopify.ts"
Cohesion: 0.15
Nodes (29): DeployShopifyPage(), DeployShopifyManage(), handleConnect(), handleDisconnect(), handleRefreshPolicies(), handleToggle(), connectSchema, disconnectShopify() (+21 more)

### Community 41 - "InboxClient.tsx"
Cohesion: 0.10
Nodes (20): InboxPage(), AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), CHANNELS, DateFilterChip(), formatDurationDisplay(), formatSessionDate() (+12 more)

### Community 42 - "AgentDetailKnowledgeTab.tsx"
Cohesion: 0.11
Nodes (22): AddDocumentMenuContent(), AgentDetailKnowledgeTab(), attachIds(), onSelectOrgDoc(), AttachedDocRow, DocRowActions(), handleDetach(), FilesDialog() (+14 more)

### Community 43 - "hostaway/inbound.ts"
Cohesion: 0.13
Nodes (29): getHostawayConversation(), getHostawayListing(), hostawayRequest(), idPath(), listHostawayConversationMessages(), listHostawayConversationsByReservation(), sendHostawayConversationMessage(), conversationChannel() (+21 more)

### Community 44 - "parseWebChatConfig"
Cohesion: 0.15
Nodes (24): POST(), GET(), GET(), POST(), transcribeRequestSchema, POST(), handleSave(), updateCollectLeadsActionSettings() (+16 more)

### Community 45 - "tts.ts"
Cohesion: 0.12
Nodes (24): POST(), requestSchema, POST(), requestSchema, POST(), requestSchema, getApiKey(), normalizeFormat() (+16 more)

### Community 46 - "loadDeployAgent"
Cohesion: 0.11
Nodes (22): DeployApiPage(), DeployChatWidgetPage(), DeployHelpPagePage(), DeployInstagramPage(), DeployMessengerPage(), DeployWordPressPage(), DashboardPage(), DeployApiManage() (+14 more)

### Community 47 - "useChat.ts"
Cohesion: 0.11
Nodes (25): ChatFloating(), ChatFloatingProps, formatDuration(), AudioPlayerState, useAudioPlayer(), AudioRecorderState, getSupportedMimeType(), useAudioRecorder() (+17 more)

### Community 48 - "agent-chat-handler.ts"
Cohesion: 0.11
Nodes (25): maybeRedactPii(), redactPii(), ProcessMessageResult, AgentForApiAccess, ApiAccessError, buildEscalationPayload(), ChatDeployment, ChatReplySideEffects (+17 more)

### Community 49 - "AgentDetailDeployTab.tsx"
Cohesion: 0.14
Nodes (23): DeployStubPage(), AgentDetailDeployTab(), handleIntegrationToggle(), buildIntegrationState(), Props, DeployComingSoonPanel(), DeployComingSoonPanelProps, ChatWidgetHeroPreview() (+15 more)

### Community 50 - "updateAgentDeployment"
Cohesion: 0.14
Nodes (26): handleFeaturedToggle(), buildChatWidgetDraft(), draftsEqual(), draftToSavePayload(), ChatWidgetConfigTabs(), ChatWidgetPreviewPanel(), DeployChatWidgetManage(), handleWebChatToggle() (+18 more)

### Community 51 - "config/route.ts"
Cohesion: 0.15
Nodes (23): GET(), NO_STORE_HEADERS, runtime, CustomerRef, customerRefs(), POST(), redactCustomer(), runtime (+15 more)

### Community 52 - "ConversationDetailSheet.tsx"
Cohesion: 0.12
Nodes (24): AVATAR_PALETTE, CHANNEL_META, ChannelIcon(), ChatMessagesView(), ConversationDetailSheet(), handleClaim(), handleSaveSummary(), handleSend() (+16 more)

### Community 53 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, autoprefixer@^10.4.21, cross-env@^10.1.0, eslint@^8.57.1, eslint-config-next@^14.2.32, postcss@^8.5.6, prisma@^6.16.0, tsx@^4.19.2 (+20 more)

### Community 54 - "lemonsqueezy/route.ts"
Cohesion: 0.11
Nodes (21): bodySchema, dynamic, POST(), clerkOrgIdFromMeta(), dynamic, LemonMeta, parseSubscriptionPayload(), POST() (+13 more)

### Community 55 - "DashboardClient.tsx"
Cohesion: 0.13
Nodes (23): CHANNEL_COLORS, chartConfig, ChartKey, chartTabs, DashboardClient(), DetailArea(), formatDuration(), formatDurationCompact() (+15 more)

### Community 56 - "hostaway/client.ts"
Cohesion: 0.16
Nodes (18): getHostawayAccessToken(), HostawayConnectionAuthFields, isUsableCachedToken(), mintHostawayAccessToken(), refreshHostawayAccessToken(), revokeHostawayAccessToken(), sleep(), verifyHostawayCredentials() (+10 more)

### Community 57 - "DeployEmailManage.tsx"
Cohesion: 0.19
Nodes (20): DeployEmailPage(), DeployEmailManage(), handleDisconnected(), Props, buildEmailDraft(), draftsEqual(), draftToSavePayload(), EmailDraft (+12 more)

### Community 58 - "SkeletonBlock"
Cohesion: 0.20
Nodes (15): AgentDetailLoading(), AgentsLoading(), NewAgentLoading(), TemplatesLoading(), BillingLoading(), InboxLoading(), KnowledgeLoading(), LiveLoading() (+7 more)

### Community 59 - "shopify/auth.ts"
Cohesion: 0.16
Nodes (18): decryptToken(), getKey(), applyTokenSet(), canRefresh(), exchangeAuthorizationCode(), forceRefreshShopifyAccessToken(), getShopifyAccessToken(), isAccessTokenFresh() (+10 more)

### Community 60 - "health-check.ts"
Cohesion: 0.14
Nodes (19): GET(), summarizeSessionPrompt(), buildTranscript(), DEFAULT_RESULT, sentimentToFloat(), summarizeSession(), SummaryResult, updateDatabase() (+11 more)

### Community 61 - "suggested-messages-action.ts"
Cohesion: 0.14
Nodes (20): resolveSuggestedMessages(), CustomButtonActionConfig, CustomButtonKind, getVisibleCustomButtons(), isHttpsUrl(), MAX_CUSTOM_BUTTON_LABEL, MAX_CUSTOM_BUTTON_MESSAGE, MAX_CUSTOM_BUTTONS (+12 more)

### Community 62 - "gmail/inbound.ts"
Cohesion: 0.20
Nodes (19): InboundEmailPayload, ResolvedEmailSession, extractEmailAddress(), extractTextBody(), handleInboundEmail(), replySubject(), resolveFirstMatchingAddress(), resolveOrganization() (+11 more)

### Community 63 - "connect/callback/route.ts"
Cohesion: 0.18
Nodes (18): GET(), agentDetailPath(), agentsListPath(), CHANNEL_TO_SLUG, isZernioSocialChannel(), normalizeZernioChannel(), PLATFORM_TO_CHANNEL, resolveCallbackLocale() (+10 more)

### Community 64 - "localizedPageMetadata"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), CookiesPage(), generateMetadata(), generateMetadata() (+10 more)

### Community 65 - "whatsapp-connection.ts"
Cohesion: 0.21
Nodes (17): DeployWhatsAppPage(), handleDisconnect(), disconnectWhatsAppForAgent(), emptyAgentWhatsAppSettings(), getAgentWhatsAppSettings(), revalidateWhatsAppDeploy(), e164PhoneSchema, formatWhatsappDisplay() (+9 more)

### Community 66 - "agent-card-shared.tsx"
Cohesion: 0.15
Nodes (18): LanguagesStepProps, OPTIONS, AgentCardMetaFooter(), AgentCardMetaFooterProps, CARD_AVATAR_SIZE, enumTranslationKey(), humanizeEnum(), LANGUAGE_FLAG (+10 more)

### Community 67 - "model-registry.ts"
Cohesion: 0.15
Nodes (20): saveLlm(), updateAgentLlmSettings(), DEFAULT_LLM_MODEL, isKnownLlmModelId(), isModelAllowedForPlan(), LEGACY_LLM_MODEL_ALIASES, LLM_MODELS, LLM_PRICE_CEILING_USD_PER_MILLION (+12 more)

### Community 68 - "hostaway.ts"
Cohesion: 0.15
Nodes (21): DeployHostawayManage(), handleAutoReply(), handleConnect(), handleDisconnect(), handleSaveSettings(), connectHostaway(), ConnectHostawayInput, connectHostawaySchema (+13 more)

### Community 69 - "twilio/client.ts"
Cohesion: 0.20
Nodes (14): getTwilioClient(), getTwilioWhatsappNumber(), resolveWhatsappSendCredentials(), sendWhatsAppMessage(), getTwilioAccountSid(), getTwilioAuthToken(), getTwilioSmsNumber(), ensureOrgTwilioSubaccount() (+6 more)

### Community 70 - "inbound/route.ts"
Cohesion: 0.16
Nodes (16): getSvixHeaders(), POST(), plainTextFromInboundParts(), fetchResendReceivedEmail(), ResendReceivedEmailPayload, resendReceivingBodySchema, ResendEmailReceivedEvent, resendEmailReceivedSchema (+8 more)

### Community 71 - "sms-connection.ts"
Cohesion: 0.18
Nodes (19): DeploySmsPage(), DeploySmsManage(), handleSmsToggle(), refreshSettings(), isSmsDeploymentEnabled(), handleConnect(), handleDisconnect(), connectSchema (+11 more)

### Community 72 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 73 - "ActionCatalogIcon.tsx"
Cohesion: 0.12
Nodes (18): ACTION_CATALOG, ACTION_CATALOG_TYPE_LABEL_KEYS, ActionCatalogEntry, ActionCatalogType, ActionIconKey, IMPLEMENTED_ACTION_IDS, ImplementedActionId, ActionCatalogCard() (+10 more)

### Community 74 - "CustomButtonsEditor.tsx"
Cohesion: 0.16
Nodes (15): buildCustomButtonActionDraft(), buttonsEqual(), CustomButtonActionDraft, draftsEqual(), validateCustomButtonDraft(), CustomButtonActionSheet(), handleSave(), CustomButtonActionSheetProps (+7 more)

### Community 75 - "DeploySmsManage.tsx"
Cohesion: 0.16
Nodes (16): Props, SmsConfigTabId, SmsConfigTabs(), SmsConfigTabsProps, SmsConnectTab(), Bubble(), SmsPreviewPanel(), SmsPreviewPanelProps (+8 more)

### Community 76 - "MockCard"
Cohesion: 0.17
Nodes (17): BuildVisual(), ChevronDown(), LightningIcon(), PROCEDURE, StripeMark(), CHANNELS, DeployVisual(), BrandImg() (+9 more)

### Community 77 - "process-message.ts"
Cohesion: 0.17
Nodes (17): executeOneTool(), executeToolCalls(), invokeLlm(), processMessage(), ProcessMessageInput, ProcessStreamEvent, TEMPERATURE_MAP, voiceBotSystemPromptV1() (+9 more)

### Community 78 - "agent-security/constants.ts"
Cohesion: 0.17
Nodes (16): GET(), updateAgentSecuritySettings(), CONVERSATION_RETENTION_DAYS, ConversationRetentionDays, MAX_ALLOWED_HOSTNAMES, MAX_CHAT_RATE_LIMIT_PER_MINUTE, MIN_CHAT_RATE_LIMIT_PER_MINUTE, RATE_LIMIT_EXCEEDED_ERROR (+8 more)

### Community 79 - "hostaway/route.ts"
Cohesion: 0.17
Nodes (15): POST(), runtime, parseBasicAuthHeader(), safeEqual(), verifyHostawayWebhookAuth(), asRecord(), asString(), candidateRecords() (+7 more)

### Community 80 - "migrate-suggested-messages.ts"
Cohesion: 0.18
Nodes (16): HelpPageClient(), HelpPageClientProps, generateMetadata(), HelpPage(), loadPublicHelpPageData(), PublicHelpPageData, channelConfigToJson(), collectLegacyStaticStarters() (+8 more)

### Community 81 - "ChatWidgetFloating.tsx"
Cohesion: 0.13
Nodes (18): buildComponents(), ChatMarkdown(), ChatMarkdownProps, ChatMarkdownVariant, linkProps(), rootClassForVariant(), ChatWidgetFloating(), ChatWidgetFloatingProps (+10 more)

### Community 82 - "gmail-connection.ts"
Cohesion: 0.17
Nodes (17): EmailConnectionTab(), handleDisconnect(), handleTestEmail(), formatDate(), disconnectGmail(), ensurePlanAllowsEmail(), getGmailLabelOptions(), revalidateEmailDeploy() (+9 more)

### Community 83 - "Anselio_Settings"
Cohesion: 0.14
Nodes (3): anselio_init(), Anselio_Embed, Anselio_Settings

### Community 84 - "vitest"
Cohesion: 0.14
Nodes (13): buildDateTimeContextSection(), resolvePromptTimeZone(), mockAgentFindFirst, mockFormSubmissionCreate, mockMessageCreate, mockProcessMessage, mockSendEmail, mockSessionFindUnique (+5 more)

### Community 85 - "whatsapp/connect.ts"
Cohesion: 0.22
Nodes (19): getWhatsappWebhookUrl(), normalizeWhatsappSenderId(), completeWhatsappConnect(), CompleteWhatsappConnectInput, CompleteWhatsappConnectResult, connectSandboxWhatsapp(), enableWhatsappChannel(), refreshWhatsappConnectionStatus() (+11 more)

### Community 86 - "session-handler.ts"
Cohesion: 0.21
Nodes (15): POST(), handleAssemblyAiCallConnected(), handleAssemblyAiCallEnded(), handleAssemblyAiSessionCompleted(), resolveAgentByAssemblyAiId(), TimelineArtifact, TimelineTurn, AssemblyAiCallPayload (+7 more)

### Community 87 - "book-appointment-action.ts"
Cohesion: 0.18
Nodes (17): BookAppointmentActionDraft, buildBookAppointmentActionDraft(), validateBookAppointmentDraft(), handleSave(), updateBookAppointmentActionSettings(), BookAppointmentCalendarProvider, BookAppointmentWhenToOffer, DEFAULT_APPOINTMENT_TIMEZONE (+9 more)

### Community 88 - "ThreeWaysSection.tsx"
Cohesion: 0.22
Nodes (16): FrostedPanel(), HeroCopyReveal(), ScrollReveal(), ScrollRevealProps, StaggerGrid(), useArmedReveal(), AnselioAvatar(), Bubble() (+8 more)

### Community 89 - "getAppOrigin"
Cohesion: 0.21
Nodes (14): register(), getAppOrigin(), getRequestOrigin(), isLocalhostUrl(), isProductionRuntime(), isUsablePublicUrl(), resolveRedirectUri(), stripTrailingSlash() (+6 more)

### Community 90 - "list-org-leads.ts"
Cohesion: 0.15
Nodes (17): listOrgLeadsSchema, parseCustomFormActionConfig(), parseShowAfterUserMessages(), AgentFormConfig, buildAgentFormConfigMap(), extractFormContact(), formatCollectLeadLabel(), LeadCaptureType (+9 more)

### Community 91 - "zernio/client.ts"
Cohesion: 0.14
Nodes (16): mockCreateZernioProfile, mockListZernioProfiles, mockOrgFindUnique, mockOrgUpdate, getZernioConnectUrl(), ZernioAccount, ZernioError, ZernioErrorDetails (+8 more)

### Community 92 - "run-question.ts"
Cohesion: 0.17
Nodes (15): JUDGE_MODEL, MAX_AGENT_TEST_PROMPT_LENGTH, MAX_AGENT_TEST_QUESTIONS, PERSONA_VARIABLE_KEYS, AgentVariableLike, buildTestChatContext(), resolveTestingAsLabel(), judgeAgentTestReply() (+7 more)

### Community 93 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 94 - "shopify/callback/route.ts"
Cohesion: 0.20
Nodes (16): GET(), redirectToDeploy(), runtime, WEBHOOK_TOPICS, enableShopifyChannel(), encryptToken(), newShopifyOAuthNonce(), ShopifyOAuthState (+8 more)

### Community 95 - "DeployMessengerManage.tsx"
Cohesion: 0.18
Nodes (15): DeployMessengerManage(), handleSave(), handleToggle(), refreshSettings(), Props, MessengerConfigTabId, MessengerConfigTabId, MessengerManageHeader() (+7 more)

### Community 96 - "framer-motion"
Cohesion: 0.15
Nodes (13): LEARNINGS, OptimizeVisual(), ScoreGauge(), Sparkle(), STATS, TREND_TONE, useCountUp(), EASE_OUT (+5 more)

### Community 97 - "stack-spread.tsx"
Cohesion: 0.14
Nodes (17): Card(), CardFace(), CARDS, ICON, PARALLAX_SPRING, parallaxDepth(), RESPONSIVE, SCALE (+9 more)

### Community 98 - "with"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, runs-on, steps, jobs, deploy, name (+10 more)

### Community 99 - "whatsapp/service.ts"
Cohesion: 0.20
Nodes (14): POST(), isWithinBusinessHours(), createSession(), findActiveSession(), getWhatsappChannelConfig(), handleInboundMessage(), normalizePhoneNumber(), resolveAgentId() (+6 more)

### Community 100 - "zernio.ts"
Cohesion: 0.21
Nodes (16): Props, ZernioConnectButton(), handleDisconnect(), handleSelectAccount(), handleShowAccounts(), handleDisconnect(), existingProfileIdFromError(), getAvailableZernioAccounts() (+8 more)

### Community 101 - "IndustryStageClient.tsx"
Cohesion: 0.19
Nodes (14): INDUSTRY_CARDS, INDUSTRY_IDS, IndustryCardDef, IndustryCopy, IndustryId, useTypewriter(), IndustryStage(), IndustryStageClient (+6 more)

### Community 102 - "vector-store.ts"
Cohesion: 0.25
Nodes (12): embed(), EMBEDDING_DIMENSIONS, EmbeddingResult, generateEmbedding(), getApiKey(), retrieveKnowledgeContext(), searchVoiceKnowledge(), RetrievalResult (+4 more)

### Community 103 - "sms/service.ts"
Cohesion: 0.19
Nodes (11): POST(), createSession(), findActiveSession(), handleInboundMessage(), resolveActiveAgent(), resolveOrganization(), smsService, storeMessage() (+3 more)

### Community 104 - "calendar-connection.ts"
Cohesion: 0.18
Nodes (16): handleCalendarIdChange(), handleDisconnect(), AgentCalendarConnectionView, disconnectCalendar(), getAgentCalendarConnection(), listConnectedCalendlyEventTypes(), listConnectedGoogleCalendars(), revalidateAgent() (+8 more)

### Community 105 - "DeployWhatsAppManage.tsx"
Cohesion: 0.18
Nodes (14): DeployWhatsAppManage(), handleWhatsappToggle(), refreshSettings(), isWhatsAppDeploymentEnabled(), Props, WhatsAppConfigTabId, WhatsAppConfigTabs(), WhatsAppConfigTabsProps (+6 more)

### Community 106 - "shopify/client.ts"
Cohesion: 0.21
Nodes (14): isThrottled(), retryAfterMs(), ShopifyCostStatus, shopifyGraphql(), ShopifyGraphqlEnvelope, ShopifyGraphqlError, throttleWaitMs(), getShopifyApiVersion() (+6 more)

### Community 107 - "scripts"
Cohesion: 0.12
Nodes (17): scripts, build, build:wordpress-plugin, clean, db:seed, dev, dev:stable, lint (+9 more)

### Community 108 - "store-service.ts"
Cohesion: 0.15
Nodes (10): ShopifyStoreAuthFields, ShopifyTokenSet, __testing, policyBodyToPlainText(), ShopifyShopPolicy, buildShopifyPolicyContext(), markShopifyStoreError(), ShopifyInstallInput (+2 more)

### Community 109 - "sessions.ts"
Cohesion: 0.16
Nodes (13): AnalyticsPage(), AgentAnalytics, ConversationDetail, ConversationTicketSummary, DashboardStats, getConversationDetail(), getDashboardStats(), getSessionMessages() (+5 more)

### Community 110 - "AgentDetailSecurityTab"
Cohesion: 0.21
Nodes (13): AgentDetailSecurityTab(), handleHostnamesBlur(), handleRateLimitBlur(), handleRetention(), handleRotateToken(), handleVisibility(), save(), hostnamesToText() (+5 more)

### Community 111 - "llm.ts"
Cohesion: 0.24
Nodes (11): buildChatBody(), CallLLMOptions, CallLLMResult, consumeOpenRouterSseBuffer(), getApiKey(), LLMMessage, OpenRouterStreamAssembler, parseOpenRouterSseLine() (+3 more)

### Community 112 - "seed.ts"
Cohesion: 0.21
Nodes (14): CHANNELS, DEMO_AGENTS, DemoAgentSeed, generateMessageChain(), main(), pick(), prisma, randBetween() (+6 more)

### Community 113 - "verify-ai-visibility.mjs"
Cohesion: 0.13
Nodes (9): ANSWER_AGENTS, BASE, blocked, failed, faqTypes, groups, homeTypes, LOCALES (+1 more)

### Community 114 - "AgentDetailAnalyticsTab.tsx"
Cohesion: 0.23
Nodes (12): AgentDetailAnalyticsTab(), formatDuration(), MetricCard(), Props, StatCard(), Card, CardContent, CardDescription (+4 more)

### Community 115 - "DocActionsSelect"
Cohesion: 0.24
Nodes (10): DocActionsSelect(), handleDelete(), deleteKnowledgeDoc(), removeKnowledgeObject(), sanitizeKnowledgeFileName(), uploadKnowledgeObject(), UploadKnowledgeResult, deleteChunksByDocId() (+2 more)

### Community 116 - "ZernioOAuthButton.tsx"
Cohesion: 0.24
Nodes (10): MessengerConfigTabs(), Props, MessengerConnectionTab(), Props, Props, ZernioOAuthButton(), handleConnect(), checkSocialChannelsEnabled() (+2 more)

### Community 117 - "AgentLifecycleClient.tsx"
Cohesion: 0.22
Nodes (12): AgentLifecycleClient(), BACKGROUNDS, BuildVisual, CROPS, DeployVisual, LifecycleStep, LifecycleStepKey, OptimizeVisual (+4 more)

### Community 118 - "channels.ts"
Cohesion: 0.27
Nodes (10): HOSTAWAY_CHANNEL_IDS, HostawayChannel, hostawayChannelLabel(), normalizeName(), resolveHostawayChannel(), buildHostawayAiContext(), buildPropertyContext(), line() (+2 more)

### Community 119 - "api-config.ts"
Cohesion: 0.27
Nodes (10): POST(), extractBearerToken(), verifyAgentApiAccess(), buildAgentChatApiUrl(), isApiDeploymentEnabled(), ApiSampleLanguage, buildApiCurlSample(), buildApiFetchSample() (+2 more)

### Community 120 - "robots.ts"
Cohesion: 0.23
Nodes (9): PRIVATE_PATHS, PRIVATE_SEGMENTS, AI_AGENTS, AiAgent, AiAgentRole, ALLOW_AI_TRAINING, allowedAiTokens(), answerAgents() (+1 more)

### Community 121 - "whatsapp-settings.ts"
Cohesion: 0.27
Nodes (10): load(), getWhatsappSettings(), revalidateWhatsAppDeploy(), updateWhatsappSettings(), dayScheduleSchema, DEFAULT_WHATSAPP_CHANNEL_CONFIG, defaultDay, parseWhatsappChannelConfig() (+2 more)

### Community 122 - "DeployChannelsClient.tsx"
Cohesion: 0.27
Nodes (10): DeployChannels(), DeployChannelsClient, ChannelStep, ChannelStepKey, ChannelVisual(), ChatVisual, DeployChannelsClient(), EmailVisual (+2 more)

### Community 123 - "middleware.ts"
Cohesion: 0.17
Nodes (11): defaultLocale, routing, config, handleI18nRouting, isApiRoute, isI18nRoute, isLocalizedDashboardRoute, isLocalizedEmbedRoute (+3 more)

### Community 124 - "assemblyai/tools.ts"
Cohesion: 0.33
Nodes (10): AssemblyAiHttpTool, assemblyAiToolUrl(), buildAssemblyAiHttpTools(), buildSearchKnowledgeTool(), buildTransferToHumanTool(), mapToolDefinitionToHttp(), SEARCH_KNOWLEDGE_DEFINITION, SEARCH_KNOWLEDGE_TOOL_NAME (+2 more)

### Community 125 - "zernio/inbound.ts"
Cohesion: 0.29
Nodes (7): POST(), sendZernioMessage(), findOrCreateSession(), handleZernioInbound(), PLATFORM_TO_CHANNEL, ZernioWebhookPayload, verifyZernioSignature()

### Community 126 - "HostawayDeployPage.tsx"
Cohesion: 0.29
Nodes (7): DeployAirbnbPage(), DeployBookingPage(), DeployHostawayPage(), HostawayDeployChannel, HostawayDeployPage(), Props, HOSTAWAY_SUPPORTED_CHANNELS

### Community 127 - "PhoneCallPreviewPanel.tsx"
Cohesion: 0.24
Nodes (5): AudioWaveform(), CallTimer(), PhoneCallPreviewPanel(), PhoneCallPreviewPanelProps, WaveformBar()

### Community 128 - "agent-tests.ts"
Cohesion: 0.29
Nodes (10): AgentTestsPanel(), rowFromPersisted(), statusFromRun(), addAgentTestQuestion(), AgentTestQuestionRow, deleteAgentTestQuestion(), listAgentTestQuestions(), promptSchema (+2 more)

### Community 129 - "ChatVisual.tsx"
Cohesion: 0.33
Nodes (10): AnselioMark(), BackIcon(), ChatVisual(), GlobeIcon(), PhoneIcon(), SmsIcon(), SparkleMark(), THREAD (+2 more)

### Community 130 - "SuccessRateChart.tsx"
Cohesion: 0.24
Nodes (10): clamp(), CustomTooltip(), CustomTooltipProps, data, formatShortDate(), generateSeries(), SuccessRateChart(), TooltipPayloadEntry (+2 more)

### Community 131 - "audit-dashboard-i18n.mjs"
Cohesion: 0.18
Nodes (5): files, locales, missing, root, walk()

### Community 132 - "shopify/context.ts"
Cohesion: 0.27
Nodes (8): chatRequestSchema, POST(), ShopifyChatBinding, buildShopifyStorefrontContext(), formatMoney(), ShopifySessionStore, ShopifyStorefrontContextInput, ShopifyWidgetContext

### Community 133 - "[[...sign-in]]/page.tsx"
Cohesion: 0.36
Nodes (5): SignInPage(), SignUpPage(), AuthPageShell(), AuthPageShellProps, authClerkAppearance

### Community 134 - "VoiceCallView.tsx"
Cohesion: 0.33
Nodes (8): AudioPlayer(), formatDuration(), MetricBadge(), parseTranscript(), sentimentLabel(), TranscriptLine(), TranscriptLineData, VoiceCallView()

### Community 135 - "errors/index.ts"
Cohesion: 0.40
Nodes (7): ErrorCode, ErrorCodes, ActionResult, err(), ErrorResult, ok(), SuccessResult

### Community 136 - "crawl-website.ts"
Cohesion: 0.31
Nodes (9): CrawlOptions, CrawlResult, crawlWebsite(), fetchLinks(), matchPattern(), normalizeUrl(), sameOrigin(), cheerio@^1.2.0 (+1 more)

### Community 137 - "next.config.mjs"
Cohesion: 0.20
Nodes (7): config, hasSentrySourcemapUpload, nextConfig, sentryOptions, withNextIntl, @sentry/nextjs@^8.55.2, @sentry/nextjs

### Community 138 - "seed-product-assistant.ts"
Cohesion: 0.22
Nodes (9): AGENT_FIELDS, CHANNEL_CONFIG, CUSTOM_BUTTONS, LEGACY_ASSISTANT_NAMES, main(), prisma, resolveTargetOrgId(), SUGGESTED_MESSAGES (+1 more)

### Community 139 - "build-wordpress-plugin.mjs"
Cohesion: 0.20
Nodes (5): __dirname, outDir, outFile, pluginDir, root

### Community 140 - "push/route.ts"
Cohesion: 0.36
Nodes (6): POST(), PubSubEnvelope, decodePubSubData(), handleGmailPubSubNotification(), getPushAudience(), verifyPubSubPushToken()

### Community 141 - "InstagramConfigTabs.tsx"
Cohesion: 0.33
Nodes (6): InstagramConfigTabs(), InstagramConfigTabsProps, InstagramSetupTab(), InstagramSetupTabProps, InstagramTestTab(), InstagramTestTabProps

### Community 142 - "AgentLifecycle.tsx"
Cohesion: 0.39
Nodes (6): AgentLifecycle(), AgentLifecycleClient, SectionPlaceholder(), SectionPlaceholderProps, StackSpread, StackSpreadSection()

### Community 143 - "HeroVoiceSpheres.tsx"
Cohesion: 0.25
Nodes (4): BASE_SPHERES, HeroVoiceSpheres(), SlotValues, slotValues()

### Community 144 - "callLLM"
Cohesion: 0.39
Nodes (7): buildTranscript(), generateDynamicSuggestedMessages(), GenerateSuggestedMessagesInput, normalizeSuggestions(), parseSuggestionsFromContent(), suggestionsResponseSchema, callLLM()

### Community 145 - "anselio-widget.js"
Cohesion: 0.44
Nodes (8): buildContext(), compactCart(), currency(), currentProductHandle(), fetchCartContext(), init(), log(), mount()

### Community 146 - "pipeline.ts"
Cohesion: 0.43
Nodes (6): hasArabic(), normalizePhoneLanguage(), PipelineInput, resolveVoicePipeline(), usesAssemblyAiVoicePipeline(), VoicePipeline

### Community 147 - "sendEmail"
Cohesion: 0.43
Nodes (5): companySizeSchema, POST(), salesContactSchema, getResendClient(), sendEmail()

### Community 148 - "stats-bold.tsx"
Cohesion: 0.38
Nodes (5): BoldStatsSection(), BoldStat, BoldStats(), BoldStatsProps, DEFAULT_STATS

### Community 149 - "VoiceVisual.tsx"
Cohesion: 0.53
Nodes (5): BARS, EndIcon(), MicIcon(), VoiceVisual(), Waveform()

### Community 150 - "session-title.ts"
Cohesion: 0.60
Nodes (4): sessionTitlePrompt(), fallbackSessionTitle(), generateSessionTitle(), normalizeSessionTitle()

### Community 151 - "env"
Cohesion: 0.33
Nodes (5): build, env, crons, NODE_OPTIONS, SENTRY_SUPPRESS_GLOBAL_ERROR_HANDLER_FILE_WARNING

### Community 152 - "ugc-faces.ts"
Cohesion: 0.40
Nodes (3): DEFAULT_UGC_FONT, UGC_FONTS, UgcFontKey

### Community 153 - "@hugeicons/react"
Cohesion: 0.50
Nodes (3): @hugeicons/core-free-icons/*, @hugeicons/react@^1.1.6, @hugeicons/react

### Community 154 - "tailwindcss"
Cohesion: 0.50
Nodes (3): tailwindcss@^3.4.17, tailwindcss, config

## Knowledge Gaps
- **6 isolated node(s):** `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE`, `NEGATIVE_SENTIMENT`, `UNSUPPORTED_REQUEST` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1082 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getOrgPrismaId` to `useRouter`, `AppIcon`, `cn`, `react`, `shopify/context.ts`, `ChatWidgetSettingRow`, `sync-agent.ts`, `push/route.ts`, `LeadsClient.tsx`, `ChatWidget.tsx`, `about/page.tsx`, `AgentDetailAgentTab.tsx`, `brand.ts`, `AgentLifecycle.tsx`, `sendEmail`, `HeroVoiceSpheres.tsx`, `calendar/connect.ts`, `agents.ts`, `dependencies`, `language-router.ts`, `logServerError`, `metadata.ts`, `actions/knowledge.ts`, `detect-currency.ts`, `[locale]/page.tsx`, `package.json`, `web-chat-config.ts`, `AgentDetailTabs.tsx`, `gmail/oauth.ts`, `shopify.ts`, `InboxClient.tsx`, `parseWebChatConfig`, `tts.ts`, `loadDeployAgent`, `AgentDetailDeployTab.tsx`, `config/route.ts`, `ConversationDetailSheet.tsx`, `DeployEmailManage.tsx`, `health-check.ts`, `connect/callback/route.ts`, `whatsapp-connection.ts`, `agent-card-shared.tsx`, `hostaway.ts`, `inbound/route.ts`, `sms-connection.ts`, `ActionCatalogIcon.tsx`, `agent-security/constants.ts`, `hostaway/route.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `session-handler.ts`, `ThreeWaysSection.tsx`, `shopify/callback/route.ts`, `DeployMessengerManage.tsx`, `whatsapp/service.ts`, `zernio.ts`, `IndustryStageClient.tsx`, `sms/service.ts`, `calendar-connection.ts`, `sessions.ts`, `ZernioOAuthButton.tsx`, `AgentLifecycleClient.tsx`, `robots.ts`, `whatsapp-settings.ts`, `DeployChannelsClient.tsx`, `zernio/inbound.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `NODE_OPTIONS`, `next/core-web-vitals`, `AI_FAILURE` to the rest of the system?**
  _6 weakly-connected nodes found - possible missing edges._
- **Should `useRouter` be split into smaller, more focused modules?**
  _Cohesion score 0.05817091454272864 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `@prisma/client` to `useRouter`, `agent-tests.ts`, `react`, `shopify/context.ts`, `pricing/page.tsx`, `calendly/client.ts`, `logger.ts`, `custom-form-action.ts`, `getOrgPrismaId`, `seed-product-assistant.ts`, `AgentDetailAgentTab.tsx`, `pipeline.ts`, `phone-connection.ts`, `registry.ts`, `calendar/connect.ts`, `agents.ts`, `dependencies`, `collect-leads-action.ts`, `actions/knowledge.ts`, `AgentStackedCard.tsx`, `package.json`, `web-chat-config.ts`, `shopify/tools.ts`, `AgentDetailTabs.tsx`, `gmail/oauth.ts`, `AgentDetailKnowledgeTab.tsx`, `hostaway/inbound.ts`, `agent-chat-handler.ts`, `AgentDetailDeployTab.tsx`, `updateAgentDeployment`, `lemonsqueezy/route.ts`, `DeployEmailManage.tsx`, `health-check.ts`, `suggested-messages-action.ts`, `connect/callback/route.ts`, `whatsapp-connection.ts`, `agent-card-shared.tsx`, `model-registry.ts`, `hostaway.ts`, `twilio/client.ts`, `inbound/route.ts`, `sms-connection.ts`, `process-message.ts`, `migrate-suggested-messages.ts`, `gmail-connection.ts`, `whatsapp/connect.ts`, `book-appointment-action.ts`, `list-org-leads.ts`, `whatsapp/service.ts`, `vector-store.ts`, `store-service.ts`, `sessions.ts`, `AgentDetailSecurityTab`, `seed.ts`, `api-config.ts`, `whatsapp-settings.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `AppIcon` be split into smaller, more focused modules?**
  _Cohesion score 0.07301231802911534 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `AppIcon` to `useRouter`, `cn`, `react`, `Button`, `[[...sign-in]]/page.tsx`, `pricing/page.tsx`, `ChatWidgetSettingRow`, `VoiceCallView.tsx`, `next.config.mjs`, `custom-form-action.ts`, `getOrgPrismaId`, `LeadsClient.tsx`, `@prisma/client`, `InstagramConfigTabs.tsx`, `about/page.tsx`, `AgentDetailAgentTab.tsx`, `brand.ts`, `phone-connection.ts`, `AgentLifecycle.tsx`, `stats-bold.tsx`, `HeroVoiceSpheres.tsx`, `dependencies`, `metadata.ts`, `AgentStackedCard.tsx`, `[locale]/page.tsx`, `package.json`, `web-chat-config.ts`, `KnowledgeBaseClient.tsx`, `DeployHelpPageManage.tsx`, `AgentDetailTabs.tsx`, `InboxClient.tsx`, `AgentDetailKnowledgeTab.tsx`, `loadDeployAgent`, `AgentDetailDeployTab.tsx`, `updateAgentDeployment`, `ConversationDetailSheet.tsx`, `DashboardClient.tsx`, `DeployEmailManage.tsx`, `localizedPageMetadata`, `agent-card-shared.tsx`, `ActionCatalogIcon.tsx`, `CustomButtonsEditor.tsx`, `DeploySmsManage.tsx`, `ChatWidgetFloating.tsx`, `ThreeWaysSection.tsx`, `DeployMessengerManage.tsx`, `zernio.ts`, `IndustryStageClient.tsx`, `DeployWhatsAppManage.tsx`, `sessions.ts`, `AgentDetailSecurityTab`, `AgentDetailAnalyticsTab.tsx`, `ZernioOAuthButton.tsx`, `DeployChannelsClient.tsx`, `middleware.ts`, `HostawayDeployPage.tsx`, `PhoneCallPreviewPanel.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.059917920656634746 - nodes in this community are weakly interconnected._