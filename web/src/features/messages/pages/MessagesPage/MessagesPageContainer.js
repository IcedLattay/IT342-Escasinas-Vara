// MessagesPageContainer.js
import MessagesPageView from './MessagesPageView';
import { useMessages } from '../../hooks/useMessages';
import { formatLoanAmount } from '../../../../shared/utils/FormatterFunctions';
import { useContext, useEffect } from 'react';
import { MessagesContext } from "../../../../shared/context/MessagesContext";


export default function MessagesPageContainer() {
  const {
    conversations,
    activeConvoId,
    activeConvo,
    currentUser,
    getConvosMessagesOnMount,
    openConvo,
    sendMessage,
    retryMessage,
    startConversation,
    simulateIncoming,
  } = useContext(MessagesContext);

  useEffect(() => {
    console.log("OVER HERE")
    getConvosMessagesOnMount();
  }, [getConvosMessagesOnMount]);

  const formattedActiveConvo = formatActiveConvo(activeConvo);

  function formatActiveConvo(convo) {
    if (!convo) return null;
    
    return {
      ...convo,
      loanDetails: convo.loanDetails ? {
        amount: `${formatLoanAmount(convo.loanDetails.loanAmount)} for ${convo.loanDetails.loanTerm} months`,
        dueDate: `Next installment is on ${convo.loanDetails.dueDate}`,
        status: convo.loanDetails.status,
      } : null,
    };
  }
  
  return (
    <MessagesPageView
      conversations={conversations}
      activeConvoId={activeConvoId}
      activeConvo={formattedActiveConvo}
      currentUser={currentUser}
      onSelectConvo={openConvo}
      onSend={sendMessage}
      onRetry={retryMessage}
      onStartConversation={startConversation}
      onSimulateIncoming={simulateIncoming}
    />
  );
}