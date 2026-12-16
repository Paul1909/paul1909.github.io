// The background worker paints textures into plain arrays; it only needs these names, not the engine.
class Tex { constructor(data, w, h, d) { this.image = { data, width: w, height: h, depth: d }; } }
export { Tex as DataTexture, Tex as DataArrayTexture, Tex as CanvasTexture };
export const RepeatWrapping = 0, LinearFilter = 0, LinearMipmapLinearFilter = 0, RGBAFormat = 0, UnsignedByteType = 0, SRGBColorSpace = '', NoColorSpace = '';
