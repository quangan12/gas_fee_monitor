const rpc=process.env.RPC_URL;if(!rpc){console.log('Set RPC_URL in .env');process.exit(1);}
const r=await fetch(rpc,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_gasPrice',params:[]})});
if(!r.ok)throw new Error(`RPC HTTP ${r.status}`);const j=await r.json();if(j.error)throw new Error(j.error.message);
const wei=BigInt(j.result),gwei=Number(wei)/1e9;
console.log({timestamp:new Date().toISOString(),gasPriceWei:wei.toString(),gasPriceGwei:gwei});
const threshold=Number(process.env.ALERT_GWEI||0);if(threshold>0&&gwei<=threshold)console.log(`ALERT: gas is at or below ${threshold} gwei`);
