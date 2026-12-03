import { dom } from "./dom.js";
import { printInput } from "./sendingfuncitons.js";

let message = "";
dom.sendBtn.addEventListener("click", ()=>{printInput(dom.inputFieldMessage)});
