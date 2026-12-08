import { ChatSectionDOM, sendMessage, receiveMessage} from "./peerBmessaging.js";

const offerInput      = document.getElementById('key');
const joinBtn         = document.getElementById('join-btn');
const answerDisplay   = document.getElementById('answer-key'); // see HTML note below
const copybtn         = document.getElementById('copyBtn');
const instructionPage = document.getElementById('signaling');
const chat            = document.getElementById('chat');
const startChating    = document.getElementById('startChating');
const connectionStateTopBar = document.getElementById('connection-state-chat');

const encode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
const decode = str => JSON.parse(decodeURIComponent(escape(atob(str.trim()))));

function waitForIceGathering(pc) {
  if (pc.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise(resolve => {
    const check = () => {
      if (pc.iceGatheringState === 'complete') {
        pc.removeEventListener('icegatheringstatechange', check);
        resolve();
      }
    };
    pc.addEventListener('icegatheringstatechange', check);
  });
}

let pc = null;
let dataChannel = null;

joinBtn.addEventListener('click', async () => {
  const { type, sdp } = decode(offerInput.value);
  if (type !== 'offer') throw new Error('Not an offer code');

  pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
  });
  pc.onconnectionstatechange = () => {
      console.log('connection:', pc.connectionState); 
      connectionStateTopBar.innerHTML = `Connection State: ${pc.connectionState}`
    }

  pc.ondatachannel = e => {
    dataChannel = e.channel;
    dataChannel.onopen    = () => { console.log('open'); dataChannel.send('hello from B'); };
    dataChannel.onmessage = (ev) => { receiveMessage(ChatSectionDOM.chatHistory, ev); };
  };

  await pc.setRemoteDescription({ type: 'offer', sdp });

  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  await waitForIceGathering(pc);

  answerDisplay.value = encode({ type: 'answer', sdp: pc.localDescription.sdp });
  console.log('ANSWER CODE:', answerDisplay.value);
});

copybtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(answerDisplay.value);
});

startChating.addEventListener("click", () => {
  instructionPage.style.display = 'none';
  chat.style.setProperty('display', 'block', 'important');
  ChatSectionDOM.textMessage?.focus();
});


function trySendMessage() {
  const input = ChatSectionDOM.textMessage;
  if (!input) return;

  if (!input.value.trim()) return;

  if (!dataChannel || dataChannel.readyState !== 'open') {
    console.warn('Data channel is not open yet — message not sent.');
    return;
  }

  sendMessage(input, ChatSectionDOM.chatHistory, dataChannel);

  input.focus();
}

ChatSectionDOM.sendMessageBtn.onclick = trySendMessage;

ChatSectionDOM.textMessage.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  if (e.isComposing || e.keyCode === 229) return;

  if (e.shiftKey) return;

  e.preventDefault();
  trySendMessage();
});
