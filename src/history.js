export class EditHistory {
  constructor(limit=80){this.past=[];this.future=[];this.limit=limit}
  record(state){this.past.push(structuredClone(state));if(this.past.length>this.limit)this.past.shift();this.future=[]}
  undo(current){if(!this.past.length)return null;this.future.push(structuredClone(current));return this.past.pop()}
  redo(current){if(!this.future.length)return null;this.past.push(structuredClone(current));return this.future.pop()}
  clear(){this.past=[];this.future=[]}
}
