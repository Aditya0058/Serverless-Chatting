import { hostChatSectionDOM, sendMessage, receiveMessage} from "./peerAmessaging.js";


const createOfferBtn = document.getElementById('create-offer-btn');
const keyDisplay     = document.getElementById('key-from-host');
const answerInHost   = document.getElementById('answer-in-host');
const acceptAnswerandGoBtn = document.getElementById('go-btn');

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

const copyBtn = document.getElementById('copyBtn');
copyBtn.disabled = true;

// acceptAnswerandGoBtn.disabled = true;

// function updateAcceptBtn(){
//     if(pc.onconnectionstatechange === 'connected'){
//         acceptAnswerandGoBtn.disabled = false;
//     }
// }

function updateCopyBtn(){
    if(pc && pc.iceGatheringState === 'complete'){
        copyBtn.disabled = false;
    }else{
        copyBtn.disabled = true;
    }
    // copyBtn.disabled = pc.iceGatheringState !== 'complete';
}


createOfferBtn.addEventListener('click', async () => {
  createOfferBtn.disabled = true;
  copyBtn.disabled = true;
  keyDisplay.value = 'gathering ICE… (few seconds)';

  pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
  });
  pc.onconnectionstatechange = () => console.log('connection:', pc.connectionState);
  pc.addEventListener('iceGatheringState', updateCopyBtn);

  dataChannel = pc.createDataChannel('chat');
  dataChannel.onopen    = () => console.log('data channel open');
  dataChannel.onmessage = (e)  => {receiveMessage(hostChatSectionDOM.chatHistory, e)};

  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  await waitForIceGathering(pc);

  keyDisplay.value = encode({ type: 'offer', sdp: pc.localDescription.sdp });
  console.log('OFFER CODE:', keyDisplay.value);
  updateCopyBtn();
});

copyBtn.addEventListener("click", async ()=>{
    if(pc && keyDisplay.value && pc.iceGatheringState === "complete"){
        await navigator.clipboard.writeText(keyDisplay.value);
    }
})

acceptAnswerandGoBtn.addEventListener('click', async () => {
  const { type, sdp } = decode(answerInHost.value);
  if (type !== 'answer') throw new Error('Not an answer code');
  
  await pc.setRemoteDescription({ type: 'answer', sdp });
  console.log('answer applied');
});

// chat dom variables below
hostChatSectionDOM.sendMessageBtn.onclick = () => {sendMessage(hostChatSectionDOM.textMessage, hostChatSectionDOM.chatHistory , dataChannel);};


const instructionPage = document.getElementById('signaling')
const chat = document.getElementById('chat');


acceptAnswerandGoBtn.addEventListener("click", async ()=>{
    await console.log(pc.connectionState);
    
    instructionPage.style.display = 'none';
    chat.style.setProperty('display', 'block', 'important');
})