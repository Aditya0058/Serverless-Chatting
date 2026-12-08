# Serverless Chat (WebRTC, manual signaling)

It is a broswer based chat-web-app through which u can talk directly to your friend without server, Which is possible becuase if WebRTC.

# Features
- Direct peer-to-peer chat over WebRTC RTCDataChannel

- No signaling server — offer/answer exchanged as base64 codes

- ICE gathering is capped at ~4s so you're never stuck waiting on a slow STUN server

- Enter to send, Shift+Enter for newline, IME-safe (won't fire mid-composition for CJK input)

- Auto-focus on the message box after sending and when the chat opens

- Copy-to-clipboard buttons for the offer/answer codes

- Two symmetrical sides: peerA (host, creates the offer) and peerB (guest, answers it)

- Zero dependencies, zero build


# How to use it
1. Go home page and you'll see two buttons 'Host a Chat' & 'Join a Chat'
2. Suppose you want to host a chat then u'll click on it
3. The instruction page will be opened
4. You can send Keys with pre-existing any signals like Whatsapp, Telegram, or whatever through which you can send text to your frined. 
5. By following that instruction you click on Go at the end 
6. And After succesfull connectoin you can enjoy chatting 


# How it works
1) Host creates RTC offer
2) Paste that offer into friend's offer key section
3) Friend's page will generate answer key 
4) Friend sends u that key throuh any messaging app
5) U paste that and start chatting


# Requirements 
1) A modern browser with WebRTC support (Chrome / Edge / Firefox / Safari)



# Running locally
1) Clone the repo

2) start with 'python3 -m http.server 8000'

3) python3 -m http.server 8000

4) Open two tabs:
http://localhost:8000/host.html (peer A)
http://localhost:8000/guest.html (peer B)

5) follow instructions show on page


# Why I built this project
1) I really wanted to learn and understand that how P2P connection works
2) But the most imp realization I had with after buiding this project is that that we can't scale this type of method of chatting cuz it increases cost.

# Screenshots

1) home page
![alt text](image.png)

2) Host instruction page 
![alt text](image-1.png)

3) Peer B instruction page
![alt text](image-2.png)

4) Chat interface 
![alt text](image-3.png)



