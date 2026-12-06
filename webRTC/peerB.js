export async function PeerBConnection(){
    const configuration  = { iceServers: [{urls: 'stun:stun.l.google.com:19302'}]};
    const peerB = new RTCPeerConnection(configuration);
    
    const hardcodeOffer = `
        v=0
        o=- 3703792276277281032 2 IN IP4 127.0.0.1
        s=-
        t=0 0
        a=group:BUNDLE 0
        a=extmap-allow-mixed
        a=msid-semantic: WMS
        m=application 9 UDP/DTLS/SCTP webrtc-datachannel
        c=IN IP4 0.0.0.0
        a=ice-ufrag:A7wc
        a=ice-pwd:+7L7Ttoe76KwUiOu52PA3hTr
        a=ice-options:trickle
        a=fingerprint:sha-256 18:EB:7A:35:C0:1E:5B:1B:D1:C5:0F:F5:4F:81:CF:C8:BD:EC:F3:85:A4:D4:2C:BE:17:3C:46:43:B8:07:A8:10
        a=setup:actpass
        a=mid:0
        a=sctp-port:5000
        a=max-message-size:262144
        `;

    peerB.setRemoteDescription(hardcodeOffer);

    
    await peerB.setLocalDescription({type: 'offer', sdp: hardcodeOffer});

    const answer = await peerB.createAnswer();
    await peerB.setLocalDescription(answer);
    
    

    console.log(peerB.localDescription.sdp);

    peerB.ondatachannel = (event) => {
        console.log('Data channel created:', event.channel);
    }
        


}