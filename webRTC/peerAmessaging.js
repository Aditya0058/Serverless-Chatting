export const hostChatSectionDOM = {
    chatHistory: document.getElementById('chat-history'),   
    textMessage: document.getElementById('textMessage'),
    sendMessageBtn: document.getElementById('sendmessageBtn'),
}

export function sendMessage(messageTextArea, appendDiv){
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-from-peerA">${messageTextArea.value}</div>`);
    messageTextArea.value = "";
}