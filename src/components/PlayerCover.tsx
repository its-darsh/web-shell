import { useState, useEffect } from "react";

export const PlayerCover = () => {
  const [playerCoverUrl, setPlayerCoverUrl] = useState("");

  function fetchMetadata() {
    // TODO: Replace with QuickShell bridge call
    // window.fabric.bridge.playerGetMetadata()
    setPlayerCoverUrl("");
  }

  useEffect(() => {
    window.addEventListener("playerMetadataChanged", fetchMetadata);
    fetchMetadata();
  }, []);

  return (
    <img
      className="player-cover w-8 bg-no-repeat bg-cover"
      src={playerCoverUrl}
    ></img>
  );
};
