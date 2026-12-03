
const configuration = { iceServers: [{urls: 'stun:stun.l.google.com:19302'}] };
const peerConnection = new RTCPeerConnection(configuration);

const dataChannel = peerConnection.createDataChannel('chat');

peerConnection.addEventListener('datachannel', (event) => {
    const dataChannel = event.channel;

});

export async function openChannel() {
    dataChannel.addEventListener('open', ()=>{
        console.log('Data channel is open and ready to be used.');  
    })
}
export async function sendMessage(message) {
    dataChannel.send(message);
}

export function receiveMessage(){
    dataChannel.addEventListener('message', (event) => {
        console.log('Received message:', event.data);
    })
}