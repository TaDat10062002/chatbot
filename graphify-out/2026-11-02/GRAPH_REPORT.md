# Graph Report - frontend  (2026-11-02)

## Corpus Check
- 56 files · ~11,352 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 242 nodes · 593 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.55)
- Token cost: unavailable (host agent usage was not exposed)

## Community Hubs (Navigation)
- UI Primitives
- Conversation History
- Application State
- Chat Streaming
- Message Components
- Chat Screen and Routes
- Message History
- App Layout
- Integration Checks

## God Nodes (most connected - your core abstractions)
1. `cn()` - 34 edges
2. `Button()` - 23 edges
3. `ChatScreen()` - 16 edges
4. `ChatComposer()` - 13 edges
5. `useChat()` - 13 edges
6. `Message` - 11 edges
7. `ChatSidebarContent()` - 10 edges
8. `MobileChatSidebar()` - 10 edges
9. `useConversationHistory()` - 9 edges
10. `Textarea()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `CurrentChatPage()` --calls--> `ChatScreen()`  [EXTRACTED]
  src/app/chat/[id]/page.tsx → src/components/shared/chat-screen.tsx
- `ChatRouteLayout()` --calls--> `ChatLayout()`  [EXTRACTED]
  src/app/chat/layout.tsx → src/components/shared/chat-layout.tsx
- `NewChatPage()` --calls--> `ChatScreen()`  [EXTRACTED]
  src/app/chat/page.tsx → src/components/shared/chat-screen.tsx
- `Home()` --calls--> `ChatScreen()`  [EXTRACTED]
  src/app/page.tsx → src/components/shared/chat-screen.tsx
- `ChatComposer()` --calls--> `Button()`  [EXTRACTED]
  src/components/shared/chat-composer.tsx → src/components/ui/button.tsx

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "UI Primitives"
Cohesion: 0.09
Nodes (38): ChatComposerProps, Alert(), AlertAction(), AlertDescription(), AlertTitle(), alertVariants, Button(), buttonVariants (+30 more)

### Community 1 - "Conversation History"
Cohesion: 0.10
Nodes (22): Conversation history, Conversation deletion, Conversation pagination, Conversation selection, Conversation title management, Refresh history after chat activity, selectActiveConversationId(), ConversationListProps (+14 more)

### Community 2 - "Application State"
Cohesion: 0.09
Nodes (16): geistMono, geistSans, metadata, RootLayout(), StoreProvider(), chatSlice, ChatState, initialState (+8 more)

### Community 3 - "Chat Streaming"
Cohesion: 0.10
Nodes (13): Chat interactions, Edit completed user turn, Persistent new chat, Retry failed reply, Streamed assistant response, errorText(), inFlightConversations, useChat() (+5 more)

### Community 4 - "Message Components"
Cohesion: 0.12
Nodes (19): ActiveConversationPanel(), ActiveConversationPanelProps, selectChatConversations, ChatConversation, MessageItemProps, MessageList(), MessageListProps, messageApi (+11 more)

### Community 5 - "Chat Screen and Routes"
Cohesion: 0.15
Nodes (14): CurrentChatPage(), CurrentChatPageProps, NewChatPage(), ChatComposer(), handleKeyDown(), handleSubmit(), sendMessage(), ChatScreen() (+6 more)

### Community 6 - "Message History"
Cohesion: 0.13
Nodes (12): Conversation messages, Feature ownership, Preserve chat behavior, Initial message history, Older message pagination, Stable reading position, errorText(), fetchMessages() (+4 more)

### Community 7 - "App Layout"
Cohesion: 0.20
Nodes (13): ChatRouteLayout(), ChatRouteLayoutProps, Home(), ChatLayout(), ChatLayoutProps, ChatSidebarContent(), ChatSidebarContentProps, SideBarContext (+5 more)

## Knowledge Gaps
- **1 isolated node(s):** `Pending interactive checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 71 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `UI Primitives` to `Chat Screen and Routes`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `Pending interactive checks` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Primitives` be split into smaller, more focused modules?**
  _Cohesion score 0.09117475160724722 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `UI Primitives` to `Chat Screen and Routes`, `App Layout`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `Conversation History` be split into smaller, more focused modules?**
  _Cohesion score 0.10160427807486631 - nodes in this community are weakly interconnected._
- **Why does `ChatComposer()` connect `Chat Screen and Routes` to `UI Primitives`, `Chat Streaming`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Application State` be split into smaller, more focused modules?**
  _Cohesion score 0.09425287356321839 - nodes in this community are weakly interconnected._