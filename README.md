# Nulxzy 1.0.1

Nulxzy is a small WhatsApp Web client wrapper. Its current connection, authentication,
pairing and message transport are provided by `@whiskeysockets/baileys`.
It is **not** an independent Baileys replacement yet.

## Requirements

- Node.js 20 or newer
- An authorized WhatsApp account for device linking

## Install and run

```bash
npm install
npm run check
npm start
```

Enter a phone number with country code to request a pairing code, or leave it blank
to use the QR code. Session credentials are stored in `./session` by default.

When the connection opens, Nulxzy attempts to follow the configured WhatsApp channel
`120363412529752846@newsletter`. The CLI also prints the Nulxzy credit:
`Thanks for using Nulxzy Bail — Credit: @nulxzy`. The follow request can fail if the
server rejects it, the API is unavailable in the installed Baileys version, or the
channel is already followed; check the console output.

Environment variables:

- `PAIRING_NUMBER`: optional phone number including country code
- `NULXZY_SESSION_DIR`: optional session directory

## Package API

```js
import makeNulxzySocket, { useMultiFileAuthState } from 'nulxzy';
import { DEFAULT_CONNECTION_CONFIG } from 'nulxzy/Defaults';

const { state, saveCreds } = await useMultiFileAuthState('./session');
const sock = makeNulxzySocket({ auth: state });
sock.ev.on('creds.update', saveCreds);
```

## WAProto

`WAProto/index.js` re-exports the generated schema from `@wppconnect/wa-proto`.
That package provides protobuf bindings only; it does not connect to WhatsApp.

## Important implementation boundary

`src/Defaults/index.js` contains Nulxzy's own safe configuration defaults and is
inspired by the organization of the example Defaults file. It intentionally does
not copy WhatsApp server credentials, private keys, authentication bypasses, or
reverse-engineered connection internals. A complete independent WhatsApp client
would require substantially more implementation and compatibility testing.
