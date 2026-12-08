import { hostChatSectionDOM, sendMessage, receiveMessage} from "./peerAmessaging.js";


const createOfferBtn = document.getElementById('create-offer-btn');
const keyDisplay     = document.getElementById('key-from-host');
const answerInHost   = document.getElementById('answer-in-host');
const acceptAnswerandGoBtn = document.getElementById('go-btn');
const connectionStateDiv = document.getElementById('connectionState-div');
const connectionStateTopBar = document.getElementById('connection-state-chat');


const encode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
const decode = str => JSON.parse(decodeURIComponent(escape(atob(str.trim()))));


function waitForIceGathering(pc, timeoutMs = 4000) {
  return new Promise((resolve) => {
    if (pc.iceGatheringState === 'complete') {
      resolve();
      return;
    }

    const timeout = setTimeout(() => {
      cleanup();
      resolve();
    }, timeoutMs);

    const onCandidate = (e) => {
      if (e.candidate) {
        setTimeout(() => {
          cleanup();
          resolve();
        }, 1500);
      }
    };

    const onStateChange = () => {
      if (pc.iceGatheringState === 'complete') {
        cleanup();
        resolve();
      }
    };

    const cleanup = () => {
      clearTimeout(timeout);
      pc.removeEventListener('icecandidate', onCandidate);
      pc.removeEventListener('icegatheringstatechange', onStateChange);
    };

    pc.addEventListener('icecandidate', onCandidate);
    pc.addEventListener('icegatheringstatechange', onStateChange);
  });
}



let pc = null;
let dataChannel = null;

const copyBtn = document.getElementById('copyBtn');
copyBtn.disabled = true;


function updateCopyBtn(){
    if(pc && pc.iceGatheringState === 'complete'){
        copyBtn.disabled = false;
    }else{
        copyBtn.disabled = true;
    }
}

function updateConnectionStateDiv(){
    connectionStateDiv.textContent = `connectionState: ${pc.connectionState}`
}


createOfferBtn.addEventListener('click', async () => {
  createOfferBtn.disabled = true;
  copyBtn.disabled = true;
  keyDisplay.value = 'gathering ICE… (max 4s)';

  pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    iceCandidatePoolSize: 2,
    bundlePolicy: 'max-bundle'
  });
    pc.onconnectionstatechange = () => {
      console.log('connection:', pc.connectionState); 
      connectionStateTopBar.innerHTML = `Connection State: ${pc.connectionState}`
    }


  dataChannel = pc.createDataChannel('chat');
  dataChannel.onopen    = () => console.log('data channel open');
  dataChannel.onmessage = (e) => receiveMessage(hostChatSectionDOM.chatHistory, e);

  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  await waitForIceGathering(pc, 4000);   // ← capped at 4 seconds

  keyDisplay.value = encode({ type: 'offer', sdp: pc.localDescription.sdp });
  copyBtn.disabled = false;
  console.log('OFFER CODE:', keyDisplay.value);
});

copyBtn.addEventListener("click", async ()=>{
    if(keyDisplay.value){
        await navigator.clipboard.writeText(keyDisplay.value);
    }
})

acceptAnswerandGoBtn.addEventListener('click', async () => {
  const { type, sdp } = decode(answerInHost.value);
  if (type !== 'answer') throw new Error('Not an answer code');
  
  await pc.setRemoteDescription({ type: 'answer', sdp });
  console.log('answer applied');
});


function trySendMessage() {
  const input = hostChatSectionDOM.textMessage;
  if (!input) return;

  if (!input.value.trim()) return;

  // make sure the channel is actually usable
  if (!dataChannel || dataChannel.readyState !== 'open') {
    console.warn('Data channel is not open yet — message not sent.');
    return;
  }

  sendMessage(input, hostChatSectionDOM.chatHistory, dataChannel);

  input.focus();
}

hostChatSectionDOM.sendMessageBtn.onclick = trySendMessage;

hostChatSectionDOM.textMessage.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  if (e.isComposing || e.keyCode === 229) return;

  if (e.shiftKey) return;

  e.preventDefault();
  trySendMessage();
});

const instructionPage = document.getElementById('signaling')
const chat = document.getElementById('chat');


acceptAnswerandGoBtn.addEventListener("click", async ()=>{
    await console.log(pc.connectionState);
    updateConnectionStateDiv();
    
    
    instructionPage.style.display = 'none';
    chat.style.setProperty('display', 'block', 'important');

    hostChatSectionDOM.textMessage?.focus();
})