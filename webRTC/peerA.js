import { hostChatSectionDOM, sendMessage, receiveMessage} from "./peerAmessaging.js";


const createOfferBtn = document.getElementById('create-offer-btn');
const keyDisplay     = document.getElementById('key-from-host');
const answerInHost   = document.getElementById('answer-in-host');
const acceptAnswerandGoBtn = document.getElementById('go-btn');
const connectionStateDiv = document.getElementById('connectionState-div');


const encode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
const decode = str => JSON.parse(decodeURIComponent(escape(atob(str.trim()))));

// function waitForIceGathering(pc) {
//   if (pc.iceGatheringState === 'complete') return Promise.resolve();
//   return new Promise(resolve => {
//     const check = () => {
//       if (pc.iceGatheringState === 'complete') {
//         pc.removeEventListener('icegatheringstatechange', check);
//         resolve();
//       }
//     };
//     pc.addEventListener('icegatheringstatechange', check);
//   });
// }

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
        // We have at least one candidate; give a brief moment for others
        // then resolve. For localhost/host candidates you can resolve immediately.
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

function updateConnectionStateDiv(){
    connectionStateDiv.textContent = `connectionState: ${pc.connectionState}`
}


// createOfferBtn.addEventListener('click', async () => {
//   createOfferBtn.disabled = true;
//   copyBtn.disabled = true;
//   keyDisplay.value = 'gathering ICE… (few seconds)';

//   pc = new RTCPeerConnection({
//     iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
//   });
//   pc.onconnectionstatechange = () => {
//     console.log('connection:', pc.connectionState);
//     updateConnectionStateDiv();
//   };
//   pc.addEventListener('iceGatheringState', updateCopyBtn);

//   dataChannel = pc.createDataChannel('chat');
//   dataChannel.onopen    = () => console.log('data channel open');
//   dataChannel.onmessage = (e)  => {receiveMessage(hostChatSectionDOM.chatHistory, e)};

//   const offer = await pc.createOffer();
//   await pc.setLocalDescription(offer);
//   await waitForIceGathering(pc);

//   keyDisplay.value = encode({ type: 'offer', sdp: pc.localDescription.sdp });
//   console.log('OFFER CODE:', keyDisplay.value);
//   updateCopyBtn();
// });

createOfferBtn.addEventListener('click', async () => {
  createOfferBtn.disabled = true;
  copyBtn.disabled = true;
  keyDisplay.value = 'gathering ICE… (max 4s)';

  pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    iceCandidatePoolSize: 2,
    bundlePolicy: 'max-bundle'
  });
  pc.onconnectionstatechange = () => console.log('connection:', pc.connectionState);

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
    updateConnectionStateDiv();
    
    
    instructionPage.style.display = 'none';
    chat.style.setProperty('display', 'block', 'important');
})