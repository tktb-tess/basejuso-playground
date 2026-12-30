import { fromBasejuso, toBasejuso } from '@tktb-tess/basejuso';

export const encode = async (txt: string): Promise<string> => {
  const stre = new Blob([txt]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bin = await new Response(stre).bytes();
  return toBasejuso(bin);
};

export const decode = async (encoded: string): Promise<string> => {
  const bin = fromBasejuso(encoded);
  const st = new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Response(st).text();
};
