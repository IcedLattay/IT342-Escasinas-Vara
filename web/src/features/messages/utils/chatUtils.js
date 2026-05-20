// utils/chatUtils.js

import { useEffect, useState } from "react";

const H = 3600000;
const D = 86400000;

/**
 * Formats a timestamp for the conversation list preview.
 * Updates automatically via the MessageTimestamp component below.
 */
export function formatPreviewTime(ts) {
  const date = new Date(ts);
  const now = new Date();
  const diff = now - date;

  if (diff < 60000) return "just now";
  if (diff < H) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 24 * H) return `${Math.floor(diff / H)}h ago`;
  if (date.toDateString() === now.toDateString())
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (diff < 7 * D)
    return date.toLocaleDateString([], { weekday: "short" });
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

/**
 * Auto-updating timestamp component for the conversation list.
 * Re-renders every 60 seconds so "2m ago" → "3m ago" stays live.
 */
export default function MessageTimestamp({ timestamp }) {
  const [timeAgo, setTimeAgo] = useState(() => formatPreviewTime(timestamp));

  useEffect(() => {
    setTimeAgo(formatPreviewTime(timestamp));
    const interval = setInterval(() => {
      setTimeAgo(formatPreviewTime(timestamp));
    }, 60000);
    return () => clearInterval(interval);
  }, [timestamp]);

  return <span>{timeAgo}</span>;
}

/**
 * Formats a timestamp for the separator label between message groups.
 * e.g. "Today at 3:45 PM", "Yesterday at 10:00 AM", "Mon at 2:30 PM"
 */
export function formatSeparatorTime(ts) {
  const date = new Date(ts);
  const now = new Date();
  const diff = now - date;
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (date.toDateString() === now.toDateString()) return `Today at ${time}`;
  if (diff < 2 * D) return `Yesterday at ${time}`;
  if (diff < 7 * D)
    return `${date.toLocaleDateString([], { weekday: "long" })} at ${time}`;
  return `${date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })} at ${time}`;
}

/**
 * Short time shown as a hover tooltip on a bubble. e.g. "3:45 PM"
 */
export function formatBubbleTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Two messages are in the same visual group if:
 * - Same sender AND
 * - Less than 1 hour apart
 * This single rule drives corner sharpening, avatar visibility, and separator injection.
 */
export function isSameGroup(msgA, msgB) {
  if (!msgA || !msgB) return false;
  if (msgA.sender !== msgB.sender) return false;
  return msgB.ts - msgA.ts < H;
}

/**
 * Returns the CSS border-radius string for a bubble.
 * Inner corners (right side for yours, left side for theirs) sharpen
 * when grouped with the message above or below.
 */
export function getBubbleRadius(msgs, index, isMine) {
  const prev = msgs[index - 1];
  const curr = msgs[index];
  const next = msgs[index + 1];

  const groupedWithPrev = isSameGroup(prev, curr);
  const groupedWithNext = isSameGroup(curr, next);

  const big = "18px";
  const small = "4px";

  if (isMine) {
    return `${big} ${groupedWithPrev ? small : big} ${groupedWithNext ? small : big} ${big}`;
  } else {
    return `${groupedWithPrev ? small : big} ${big} ${big} ${groupedWithNext ? small : big}`;
  }
}

/**
 * Whether to show a timestamp separator before this message.
 * Shows when the gap from the previous message is >= 1 hour.
 */
export function shouldShowSeparator(msgs, index) {
  if (index === 0) return true;
  return !isSameGroup(msgs[index - 1], msgs[index]) &&
    msgs[index].ts - msgs[index - 1].ts >= H;
}

/**
 * Whether to show the sender avatar for this message.
 * Avatar only shows on the last message of a group.
 */
export function shouldShowAvatar(msgs, index) {
  return !isSameGroup(msgs[index], msgs[index + 1]);
}