// Live Chat Widget Functionality

document.addEventListener('DOMContentLoaded', () => {
  const chatButton = document.getElementById('chatButton');
  const chatWindow = document.getElementById('chatWindow');
  const closeChat = document.getElementById('closeChat');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  // Automated messages
  const automatedMessages = [
    "Are you interested in our services?",
    "We'll reply in under 2 minutes.",
    "Would you like a free consultation?"
  ];

  let messageIndex = 0;
  let userMessageCount = 0;

  // Open chat window
  chatButton.addEventListener('click', () => {
    chatWindow.classList.remove('hidden');
    chatButton.style.display = 'none';
  });

  // Close chat window
  closeChat.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
    chatButton.style.display = 'flex';
  });

  // Send message function
  function sendMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex items-start gap-2 ${isUser ? 'flex-row-reverse' : ''}`;
    
    if (!isUser) {
      const avatar = document.createElement('div');
      avatar.className = 'w-8 h-8 rounded-full flex items-center justify-center text-sm font-geist flex-shrink-0';
      avatar.style.background = 'linear-gradient(135deg, #dd9a28, #f5b041)';
      avatar.textContent = 'RP';
      messageDiv.appendChild(avatar);
    }

    const messageContent = document.createElement('div');
    messageContent.className = `flex-1 ${isUser ? 'text-right' : ''}`;
    
    const messageText = document.createElement('p');
    messageText.className = `text-sm font-geist ${isUser ? 'text-white bg-[#5b04e4] inline-block px-4 py-2 rounded-lg' : 'text-neutral-200'}`;
    messageText.textContent = message;
    
    messageContent.appendChild(messageText);
    messageDiv.appendChild(messageContent);

    if (isUser) {
      const userAvatar = document.createElement('div');
      userAvatar.className = 'w-8 h-8 rounded-full flex items-center justify-center text-sm font-geist flex-shrink-0 bg-neutral-700';
      userAvatar.textContent = 'You';
      messageDiv.appendChild(userAvatar);
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Handle user input
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && chatInput.value.trim()) {
      const userMessage = chatInput.value.trim();
      sendMessage(userMessage, true);
      chatInput.value = '';
      userMessageCount++;

      // Auto-reply after a short delay
      setTimeout(() => {
        if (messageIndex < automatedMessages.length) {
          sendMessage(automatedMessages[messageIndex]);
          messageIndex++;
        } else {
          sendMessage("Thank you for your interest! Our team will get back to you shortly. For immediate assistance, please call us or visit our contact page.");
        }
      }, 1000);
    }
  });

  // Initial greeting (already in HTML, but ensure it's visible)
  if (chatMessages.children.length === 0) {
    sendMessage("Hello! 👋 How can we help you today?");
  }
});

