// Send mono frames to the speech gate, never route the microphone to the speakers.
class VoiceFrames extends AudioWorkletProcessor {
  constructor(){
    super()
    this.port.onmessage=({data})=>{if(data==='stop')this.stopped=true}
  }
  frame=new Float32Array(Math.round(sampleRate/50))
  at=0
  process(inputs){
    if(this.stopped)return false
    const channel=inputs[0]?.[0]
    if(channel)for(let i=0;i<channel.length;i++){
      this.frame[this.at++]=channel[i]
      if(this.at===this.frame.length){this.port.postMessage(this.frame);this.at=0}
    }
    return true
  }
}
registerProcessor('vehi-voice',VoiceFrames)
