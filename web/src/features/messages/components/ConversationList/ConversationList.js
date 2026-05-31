// components/ConversationList/ConversationList.jsx
import styles from "./ConversationList.module.css";
import MessageTimestamp from "../../utils/chatUtils";

export default function ConversationList({
  conversations,
  activeConvoId,
  currentUser,
  onSelectConvo,
  onSimulateIncoming,
  onStartConversation,
}) {
  if (!conversations) return null;

  // ── Empty state ──────────────────────────────────────────────────────────────
  if (conversations.length === 0) {
    return (
      <aside className={styles.sidebar}>
        <div className={styles.header}>
          <p className={styles.title}>Messages</p>
        </div>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>💬</span>
          <p className={styles.emptyTitle}>No conversations yet</p>
          <p className={styles.emptySubtitle}>
            When you express interest in a post, a conversation will appear here.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <p className={styles.title}>Messages</p>
      </div>

      <ul className={styles.list}>
        {conversations.map((convo) => {
          const { otherUser, messages, isUnread, hasOngoingLoan } = convo;
          const lastMsg = messages ? messages[messages.length - 1] : null;
          const isActive = activeConvoId === convo.id;
          const isFromMe = lastMsg ? lastMsg.sender === currentUser.id : null;

          return (
            <li key={convo.id}>
              <button
                className={`${styles.convoItem} ${isActive ? styles.active : ""}`}
                onClick={() => onSelectConvo(convo.id)}
              >
                {/* Avatar with online dot */}
                <div className={styles.avatarWrapper}>
                  <div className={`${styles.avatar} ${styles[otherUser.id]}`}>
                    <img src={otherUser.photoUrl} 
                      style={{height: "inherit", width: "inherit"}}
                    />
                  </div>
                  {/* {otherUser.isOnline && <span className={styles.onlineDot} />} */}
                </div>

                {/* Name + preview */}
                <div className={styles.info}>
                  <span className={styles.name}>{otherUser.name}</span>
                  <div className={styles.metaRow}>
                    <span className={`${styles.preview} ${isUnread ? styles.isUnread : ""}`}>
                      {isFromMe ? "You: " : ""}
                      {lastMsg ? lastMsg.text : ""}
                    </span>
                    <span className={`${styles.previewTime}  ${isUnread ? styles.isUnread : ""}`}>
                      · <MessageTimestamp timestamp={lastMsg ? lastMsg.ts : null} />
                    </span>
                  </div>
                </div>

                {/* Loan badge + unread dot */}
                <div className={styles.statusArea}>
                  {hasOngoingLoan && (
                    <span className={styles.loanBadge}>Has ongoing loan</span>
                  )}
                  {isUnread && <span className={styles.unreadDot} />}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
