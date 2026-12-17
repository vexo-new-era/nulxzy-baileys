
import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState
} from '@whiskeysockets/baileys';
import DEFAULT_CONNECTION_CONFIG, {
  DEFAULT_NEWSLETTER_JID,
  NULXZY_CREDIT
} from './Defaults/index.js';

const CYAN = '\x1b[36m';
const RESET = '\x1b[0m';

console.log(CYAN + `
███╗   ██╗██╗   ██╗██╗     ██╗  ██╗███████╗██╗   ██╗
████╗  ██║██║   ██║██║     ╚██╗██╔╝╚══███╔╝╚██╗ ██╔╝
██╔██╗ ██║██║   ██║██║      ╚███╔╝   ███╔╝  ╚████╔╝
██║╚██╗██║██║   ██║██║      ██╔██╗  ███╔╝    ╚██╔╝
██║ ╚████║╚██████╔╝███████╗██╔╝ ██╗███████╗   ██║
╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝╚══════╝   ╚═╝

██████╗  █████╗ ██╗██╗     ███████╗██╗   ██╗███████╗
██╔══██╗██╔══██╗██║██║     ██╔════╝╚██╗ ██╔╝██╔════╝
██████╔╝███████║██║██║     █████╗   ╚████╔╝ ███████╗
██╔══██║██╔══██║██║██║     ██╔══╝    ╚██╔╝  ╚════██║
██████╔╝██║  ██║██║███████╗███████╗   ██║   ███████║
╚═════╝ ╚═╝  ╚═╝╚═╝╚══════╝╚══════╝   ╚═╝   ╚══════╝

              NULXZY BAILEYS
          Thanks for using my bail

          DEVELOPER : @nulxzy

          CREDIT    : ${NULXZY_CREDIT}
` + RESET);

/** Create a Nulxzy socket using the Baileys transport implementation. */

console.log(`${CYAN}[Nulxzy] ${NULXZY_CREDIT}${RESET}`);

/** Create a Nulxzy socket using the Baileys transport implementation. */
export function makeNulxzySocket(options = {}) {
  const sock = makeWASocket({
    ...DEFAULT_CONNECTION_CONFIG,
    ...options,
    printQRInTerminal: false
  });

  let autoFollowAttempted = false;
  sock.ev.on('connection.update', async ({ connection }) => {
    if (connection !== 'open' || autoFollowAttempted) return;
    autoFollowAttempted = true;
    try {
      if (typeof sock.newsletterFollow !== 'function') {
        throw new Error('newsletterFollow tidak tersedia pada versi Baileys yang terpasang');
      }
      await sock.newsletterFollow(DEFAULT_NEWSLETTER_JID);
      console.log('[Nulxzy] Auto-follow channel berhasil:', DEFAULT_NEWSLETTER_JID);
    } catch (error) {
      console.warn('[Nulxzy] Auto-follow channel gagal:', error?.message || error);
    }
  });

  return sock;
}

export { DisconnectReason, useMultiFileAuthState };
export { DEFAULT_CONNECTION_CONFIG } from './Defaults/index.js';
export { proto, waproto } from '../WAProto/index.js';
export { normalizePhoneNumber, isValidPhoneNumber } from './Utils/phone.js';
export default makeNulxzySocket;
