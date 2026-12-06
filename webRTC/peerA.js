// export async function PeerAConnection(){
//     const configuration = { iceServers: [{urls: 'stun:stun.l.google.com:19302'}] };

//     const peerA = new RTCPeerConnection(configuration);
//     // const peerB = new RTCPeerConnection(configuration);
    
//     const dataChannel = peerA.createDataChannel('chat');

//     const offer = await peerA.createOffer();
//     await peerA.setLocalDescription(offer);
    
//     console.log(peerA.localDescription.sdp);
//     // console.log(dataChannel);

// }

// getting all required dom

// 
const createOffer = document.getElementById('create-offer-btn');
const keyDisplay = document.getElementById('key-from-host');
const answerInHost = document.getElementById('answer-in-host');
const goBtn = document.getElementById('go-btn');

// creating peer connection first


const pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
});
console.log(pc.connectionState);

pc.onicecandidate = event => {
    if(event.candidate){
        sendMessage({ type: 'ice-candidate', candidate: event.candidate });
    }
}

pc.onconnectionstatechange = () => {console.log(pc.connectionState)};



let dataChannel = null;

// helper functions
function waitForIceGathering() {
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
const encode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
const decode = str => JSON.parse(decodeURIComponent(escape(atob(str.trim()))));


async function createOffeCode(){
    const dc = pc.createDataChannel('chat');
    dc.onopen = () => console.log('data channel open');
    dc.onmessage = e => console.log('got:', e.data);

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await waitForIceGathering();


    const code = encode({ type: 'offer', sdp: pc.localDescription.sdp });
    console.log(code);
    return code;
}


// making data channel
function setUpDataChannel(channel){
    dataChannel = channel;

    channel.onopen = () => {
        console.log('channel opened, now u can chat');
    };
    channel.onmessage = (event) => {
        console.log(event.data);
    };
    channel.onclose = () =>{
        console.log("channel CLOSED")
    };
}

createOffer.addEventListener("click", createOffeCode);


