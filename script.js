import { dom } from "./dom.js";
import { printInput } from "./sendingfuncitons.js";
import { openChannel, sendMessage, receiveMessage } from "./webRTC/connection.js";

dom.sendBtn.addEventListener("click", ()=>{printInput(dom.inputFieldMessage)});
openChannel();
await sendMessage(dom.inputFieldMessage.value);
receiveMessage();
