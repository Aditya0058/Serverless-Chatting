export const hostChatSectionDOM = {
    chatHistory: document.getElementById('messages-here'),   
    textMessage: document.getElementById('textMessage'),
    sendMessageBtn: document.getElementById('sendmessageBtn'),
}

export function sendMessage(messageTextArea, appendDiv, dataChannel){
    const text = messageTextArea.value.trim()
    if(!text || dataChannel?.readyState !== 'open') return;
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-to-peerB">${text}</div>`);
    messageTextArea.value = '';
    dataChannel.send(text);

}

export function receiveMessage(appendDiv, event){
    console.log(event.data)
    appendDiv.insertAdjacentHTML('beforeend', `<div class="message-from-peerB">${event.data}</div>`)
}