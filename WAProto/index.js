/**
 * Nulxzy WAProto bridge.
 * The generated schema is supplied by the separately maintained
 * @wppconnect/wa-proto package; this bridge does not implement a socket.
 */
import { waproto } from '@wppconnect/wa-proto';

export const proto = waproto;
export { waproto };
export default proto;
