export function process(input) {
  const w=40;const words=input.split(/\s+/);const lines=[];let cur='';for(const wd of words){if(cur&&cur.length+1+wd.length>w){lines.push(cur);cur=wd;}else cur=cur?cur+' '+wd:wd;}if(cur)lines.push(cur);return lines.join('\n');
}

function main(argv) {
  const input = argv.join(' ');
  const out = process(input);
  console.log(out);
  return { out };
}

export { main };
export default main;
