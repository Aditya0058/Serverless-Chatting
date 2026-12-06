import { ChatSectionDOM, sendMessage, receiveMessage} from "./peerBmessaging.js";

const offerInput    = document.getElementById('key');
const joinBtn       = document.getElementById('join-btn');
const answerDisplay = document.getElementById('answer-key'); // see HTML note below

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
  pc.onconnectionstatechange = () => console.log('connection:', pc.connectionState);

  pc.ondatachannel = e => {
    dataChannel = e.channel;
    dataChannel.onopen    = () => { console.log('open'); dataChannel.send('hello from B'); };
    dataChannel.onmessage = (ev) => {receiveMessage(ChatSectionDOM.chatHistory, ev)};
  };

  await pc.setRemoteDescription({ type: 'offer', sdp });

  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  await waitForIceGathering(pc);

  answerDisplay.value = encode({ type: 'answer', sdp: pc.localDescription.sdp });
  console.log('ANSWER CODE:', answerDisplay.value);
});

// chatting part

ChatSectionDOM.sendMessageBtn.onclick = () => {sendMessage(ChatSectionDOM.textMessage, ChatSectionDOM.chatHistory , dataChannel)};
