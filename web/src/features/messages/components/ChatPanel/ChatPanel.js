// components/ChatPanel/ChatPanel.jsx
import { useState, useRef, useEffect } from "react";
import styles from "./ChatPanel.module.css";
import {
  getBubbleRadius,
  formatBubbleTime,
  formatSeparatorTime,
  shouldShowSeparator,
  shouldShowAvatar,
} from "../../utils/chatUtils";
import { formatBigDecimal } from "../../../../shared/utils/FormatterFunctions";

// ─── Attachment ───────────────────────────────────────────────────────────────
// Non-clickable post reference card shown above the first message of a new convo.
function Attachment({ attachment }) {
  if (!attachment) return null;
  return (
    <div className={styles.attachment}>
      <svg height="8rem" viewBox="0 0 3497 3099" fill="none" xmlns="http://w3.org" style={{ overflow: 'visible' }}>
          <g style={{ filter: "drop-shadow(0px 40px 50px rgba(0, 0, 0, 0.25))" }}>
              <path 
              d="M1750.42 0H142.268C81.6115 -1.1709e-05 41.5084 23.5 13.4362 82.5C-12.9658 138 7.43219 215.668 63.5777 248L1686.75 1195C1710.19 1208.5 1733.37 1213.5 1750.42 1213.5C1767.42 1213.5 1790.54 1208.5 1813.92 1195L3432.92 248C3488.92 215.668 3509.26 138 3482.93 82.5C3454.93 23.5 3414.93 -1.1709e-05 3354.43 0H1750.42Z" 
              fill="#ECE9DD"
              />
              <path 
              d="M1753 1242.5C1770 1242.5 1793.12 1237.5 1816.51 1224L3496.79 241.611L3496.79 2969.5C3496.79 3050 3433.59 3098.5 3366.59 3098.5L1748.39 3098.5L130.202 3098.5C63.2019 3098.5 0 3050 0 2969.5L0.000732422 241.61L1680.29 1224C1703.67 1237.5 1726.79 1242.5 1743.79 1242.5L1748.4 1242.5L1753 1242.5Z" 
              fill="#ECE9DD"
              />
          </g>
      </svg>
      <div className={styles.attachmentInfo}>
        <p className={styles.attachmentTitle}>PHP {formatBigDecimal(attachment.loanOffer.loanAmount)}</p>
        <p className={styles.attachmentSubtitle}>for {attachment.loanOffer.loanTerm} months</p>
        <div className={styles.attachmentInterestRates}>
          <p>Interest Rates:</p>

          <div className={styles.attachmentInterestRatesList}>
            {attachment.loanOffer.interestRates.map((ir, i) => (
              <p className={styles.attachmentInterestRate}>{ir.rateInterval} {ir.value}%</p>
            ))}
          </div>
          
        </div>
        {/* <p className={styles.attachmentLabel}>Post reference</p>
        <p className={styles.attachmentTitle}>{attachment.title}</p>
        {attachment.subtitle && <p className={styles.attachmentSubtitle}>{attachment.subtitle}</p>}
        {attachment.meta && <p className={styles.attachmentMeta}>{attachment.meta}</p>} */}
      </div>
      
    </div>
  );
}

// ─── LoanBar ─────────────────────────────────────────────────────────────────
// Pinned bar below the header when the two users have an ongoing loan together.
// hasOngoingLoan drives visibility. Loan details come from activeConvo.loanDetails
// (or whatever shape your backend returns — just add fields here as needed).
function LoanBar({ loanDetails, wallet }) {
  if (!loanDetails) return null;
  return (
    <div className={styles.loanBar}>
      <div className={styles.loanBarInner}>
        <div className={styles.loanBarText}>
          <p className={styles.loanBarTitle}>Ongoing Loan...</p>
          {loanDetails.amount && (
            <p className={styles.loanBarMeta}>
              {wallet ? wallet.currency : "PHP"} {loanDetails.amount}
              {loanDetails.dueDate && <> · {loanDetails.dueDate}</>}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
// Reusable avatar used beside message bubbles.
// Shows an online dot if isOnline is true. Hidden when hideAvatar is true
// (but still takes up space so bubbles stay aligned).
function MsgAvatar({ user, isOnline, hidden }) {
  return (
    <div className={`${styles.msgAvatarWrapper} ${hidden ? styles.invisible : ""}`}>
      <div className={`${styles.msgAvatar} ${styles[user?.id]}`}>
        <img src={user.photoUrl} 
          style={{height: "inherit", width: "inherit"}}
        />
      </div>
      {/* {isOnline && !hidden && <span className={styles.msgAvatarDot} />} */}
    </div>
  );
}

// ─── Bubble ───────────────────────────────────────────────────────────────────
function Bubble({ msgs, index, currentUserId, onRetry }) {
  const msg = msgs[index];
  const isMine = msg.sender === currentUserId;
  const borderRadius = getBubbleRadius(msgs, index, isMine);
  const isFailed = msg.status === "failed";
  const isPending = msg.status === "pending";

  return (
    <div className={styles.bubbleWrapper}>
      {msg.attachment && <Attachment attachment={msg.attachment} />}
      <div
        className={[
          styles.bubble,
          isMine ? styles.mine : styles.theirs,
          isFailed ? styles.failed : "",
          isPending ? styles.pending : "",
        ].join(" ")}
        style={{ borderRadius }}
        title={formatBubbleTime(msg.ts)}
      >
        {msg.text}
      </div>
      {isPending && <span className={styles.status}>Sending...</span>}
      {isFailed && (
        <button className={styles.retryBtn} onClick={() => onRetry?.(msg.id, msg.text)}>
          ⚠ Failed · Retry
        </button>
      )}
    </div>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
function Input({ onSend }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  function handleSend() {
    if (!text.trim()) return;
    onSend(text);
    setText("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  function handleInput(e) {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    setText(el.value);
  }

  return (
    <div className={styles.inputArea}>
      <div className={styles.inputWrapper}>
        <textarea
          ref={textareaRef}
          className={styles.input}
          placeholder="Aa"
          rows={1}
          value={text}
          onInput={handleInput}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      {text.trim() && (
        <button className={styles.sendBtn} onClick={handleSend} aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── ChatPanel ────────────────────────────────────────────────────────────────
export default function ChatPanel({ activeConvo, currentUser, onSend, onRetry }) {
  const bottomRef = useRef(null);
  const messages = activeConvo?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "instant" });
  }, [messages]);

  if (!activeConvo) {
    return (
      <div className={styles.panel}>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>💬</span>
          <p>Select a conversation to start chatting</p>
        </div>
      </div>
    );
  }

  const { otherUser, hasOngoingLoan, loanDetails } = activeConvo;

  function getSenderUser(senderId) {
    if (senderId === currentUser.id) return currentUser;
    return otherUser;
  }

  return (
    <div className={styles.panel}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerAvatarWrapper}>
            <div className={`${styles.headerAvatar} ${styles[otherUser.id]}`}>
              <img src={otherUser.photoUrl} 
                style={{height: "inherit", width: "inherit"}}
              />
            </div>
            {/* {otherUser.isOnline && <span className={styles.onlineDot} />} */}
          </div>
          <div>
            <p className={styles.name}>{otherUser.name}</p>
            {/* {otherUser.isOnline && <p className={styles.onlineLabel}>Active now</p>} */}
          </div>
        </div>
      </div>

      {/* ── Loan bar — only renders when hasOngoingLoan is true ── */}
      {hasOngoingLoan && <LoanBar loanDetails={loanDetails} />}

      {/* ── Message list ── */}
      <div className={styles.messageList}>
        {messages.map((msg, i) => {
          const isMine = msg.sender === currentUser.id;
          const senderUser = getSenderUser(msg.sender);
          const showSeparator = shouldShowSeparator(messages, i);
          const showAvatar = !isMine && shouldShowAvatar(messages, i);
          const hideAvatar = !isMine && !showAvatar;

          return (
            <div key={msg.id}>
              {showSeparator && (
                <div className={styles.separator}>
                  <span>{formatSeparatorTime(msg.ts)}</span>
                </div>
              )}
              <div className={`${styles.row} ${isMine ? styles.rowMine : styles.rowTheirs}`}>
                {!isMine && (
                  <MsgAvatar
                    user={senderUser}
                    // isOnline={otherUser.isOnline}
                    hidden={hideAvatar}
                  />
                )}
                <Bubble
                  msgs={messages}
                  index={i}
                  currentUserId={currentUser.id}
                  onRetry={onRetry}
                />
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <Input onSend={onSend} />
    </div>
  );
}
