// MessagesPageView.js
import styles from "./MessagesPage.module.css";
import ConversationList from "../../components/ConversationList/ConversationList";
import ChatPanel from "../../components/ChatPanel/ChatPanel";

export default function MessagesPageView({
  conversations,
  activeConvoId,
  activeConvo,
  currentUser,
  onSelectConvo,
  onSend,
  onRetry,
  onStartConversation,
  onSimulateIncoming,
}) {
  return (
    <div
      title="This is the messages page"
      className={styles.content}
    >
      <ConversationList
        conversations={conversations}
        activeConvoId={activeConvoId}
        currentUser={currentUser}
        onSelectConvo={onSelectConvo}
        onStartConversation={onStartConversation}
        onSimulateIncoming={onSimulateIncoming}
      />

      <ChatPanel
        activeConvo={activeConvo}
        currentUser={currentUser}
        onSend={onSend}
        onRetry={onRetry}
      />
    </div>
  );
}