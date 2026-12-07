export function getRadioSource() {
  const provider = process.env.NEXT_PUBLIC_RADIO_FORMAT || "mediacp";
  if (provider !== "centova" && provider !== "mediacp") {
    throw new Error(`Unsupported radio provider: ${provider}`);
  }

  const streamOverride = process.env.NEXT_PUBLIC_RADIO_STREAM_URL;
  const songsOverride = process.env.NEXT_PUBLIC_RADIO_SONGS_URL;
  const nowPlayingOverride = process.env.NEXT_PUBLIC_RADIO_NOW_PLAYING_URL;
  if (provider === "centova" && (!streamOverride || !songsOverride || !nowPlayingOverride)) {
    throw new Error("Centova requires radio stream, songs and now-playing URLs");
  }

  return {
    provider,
    streamUrl: streamOverride || process.env.NEXT_PUBLIC_STREAM_FALLBACK || "https://secure1.reliastream.com/Carnaval-Radio/;",
    songsUrl: songsOverride || "https://s20.reliastream.com:2020/json/stream/8010",
    nowPlayingUrl: nowPlayingOverride || songsOverride || "https://s20.reliastream.com:2020/json/stream/8010",
    useCmsStream: provider === "mediacp" && !streamOverride,
  };
}
