# Serverless Chat App 
It basically connects two peers with direct connenction without requirement of any server running continuously.

Host starts server and follows instruction on screen and connects to another peer for chatting.


- This uses WebRTC for direct connection between two browsers
- It has cool interface for chating.
- ICE Gathering : It means first interactive connectivity establishment  ---- and that first connectivity is capped at ~4 seconds so the app never stucks if STUN server is slow or unreachable - so this makes appp functionality faster because we are no longer waiting for stun server to reply.

- And the offers/answers binary are in base64 code. So, the exchanging of this code becomes easier.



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



