import { useState, useEffect } from "react";

export const PlayerMetadata = () => {
  const [playerTitle, setPlayerTitle] = useState("Homanland");
  const [playerArtist, setPlayerArtist] = useState("Homan");

  const fetchMetadata = () => {
    // TODO: Replace with QuickShell bridge call
    // window.fabric.bridge.playerGetTitle()
    // window.fabric.bridge.playerGetArtist()
    // Using default placeholder values
    return;
  };

  useEffect(() => {
    window.addEventListener("playerMetadataChanged", fetchMetadata);
    fetchMetadata();
  }, []);

  return (
    <div className="player-metadata flex flex-col justify-center items-start">
      <div className="player-title text-[16px] -my-1  text-ellipsis max-w-32 text-nowrap overflow-hidden">
        {playerTitle}
      </div>
      <div className="player-artist text-[12px] -my-0.5 text-secondary  text-ellipsis max-w-32 text-nowrap overflow-hidden">
        {playerArtist}
      </div>
    </div>
  );
};
