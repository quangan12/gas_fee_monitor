# Gas Fee Monitor

Read the current `eth_gasPrice` value from an EVM RPC endpoint.

## Setup
Set `RPC_URL` in `.env`, then:
```bash
npm start -- check
```
The tool reports the legacy gas price in gwei. It is a simple network reading, not a fee quote for every transaction type.
