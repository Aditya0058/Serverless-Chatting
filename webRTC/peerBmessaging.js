export const ChatSectionDOM = {
    chatHistory: document.getElementById('chat-history'),   
    textMessage: document.getElementById('textMessage'),
    sendMessageBtn: document.getElementById('sendmessageBtn'),
}

export function sendMessage(messageTextArea, appendDiv, dataChannel){
    const text = messageTextArea.value.trim()
    if(!text || dataChannel?.readyState !== 'open') return;
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-to-peerA">${text}</div>`);
    messageTextArea.value = '';
    dataChannel.send(text);

}

export function receiveMessage(appendDiv, event){
    console.log(event.data)
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-from-peerA">${event.data}</div>`)
}export const ChatSectionDOM = {
    chatHistory: document.getElementById('chat-history'),   
    textMessage: document.getElementById('textMessage'),
    sendMessageBtn: document.getElementById('sendmessageBtn'),
}

export function sendMessage(messageTextArea, appendDiv, dataChannel){
    const text = messageTextArea.value.trim()
    if(!text || dataChannel?.readyState !== 'open') return;
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-to-peerA">${text}</div>`);
    messageTextArea.value = '';
    dataChannel.send(text);

}

export function receiveMessage(appendDiv, event){
    console.log(event.data)
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-from-peerA">${event.data}</div>`)
}