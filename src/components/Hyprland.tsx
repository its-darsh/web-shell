import { LucideKeyboard } from "lucide-react";
import { useState, useEffect } from "react";

export function Workspaces() {
  const [activeWorkspace, setActiveWorkspace] = useState(0);
  const [workspaces, setWorkspaces] = useState<number[]>([]);

  function fetchWorkspaces() {
    // TODO: Replace with QuickShell bridge call
    // window.fabric.bridge.hyprlandSendCommand("j/workspaces")
    // window.fabric.bridge.hyprlandSendCommand("j/activeworkspace")
    setWorkspaces([1, 2, 3]);
    setActiveWorkspace(1);
    return;
  }

  useEffect(() => {
    fetchWorkspaces();
    window.addEventListener(
      "hyprlandActiveWorkspace",
      (e: { workspaceId: number }) => {
        setActiveWorkspace(e.workspaceId);
      },
    );
    window.addEventListener(
      "hyprlandCreateWorkspace",
      (e: { workspaceId: number }) => {
        setWorkspaces((prev) =>
          [...new Set([...prev, e.workspaceId])].sort((a, b) => a - b),
        );
      },
    );
    window.addEventListener(
      "hyprlandDestroyWorkspace",
      (e: { workspaceId: number }) => {
        setWorkspaces((prev) => prev.filter((id) => id !== e.workspaceId));
      },
    );
  }, []);

  return (
    <div
      onWheel={(e) => {
        // TODO: Replace with QuickShell bridge call
        // window.fabric.bridge.hyprlandSendCommand()
      }}
      className="workspaces flex flex-row"
    >
      {workspaces.map((workspaceId) => (
        <div
          key={workspaceId}
          className={`workspace-item text-center rounded-[2px] border-solid border border-primary transition-all m-[0.1rem] w-7 cursor-pointer ${
            workspaceId === activeWorkspace ? "bg-primary text-background" : ""
          }`}
          onClick={() => {
            // TODO: Replace with QuickShell bridge call
            // window.fabric.bridge.hyprlandSendCommand()
          }}
        >
          {workspaceId}
        </div>
      ))}
    </div>
  );
}

export const Language: React.FC<{
  keyboard: string;
  formatter: (language: string) => string;
}> = ({ keyboard = ".*", formatter = (lang) => lang }) => {
  const [language, setLanguage] = useState<React.ReactNode>(formatter(""));

  useEffect(() => {
    const re = new RegExp(keyboard);

    function onActiveLayout(e: { keyboard: string; language: string }) {
      if (
        !(
          typeof e.keyboard === "string" &&
          typeof e.language === "string" &&
          re.test(e.keyboard)
        )
      )
        return;
      setLanguage(formatter(e.language));
    }

    // TODO: Replace with QuickShell bridge call
    // window.fabric.bridge.hyprlandSendCommand("j/devices")

    window.addEventListener("hyprlandActiveLayout", onActiveLayout);

    return () => {
      window.removeEventListener("hyprlandActiveLayoutChanged", onActiveLayout);
    };
  }, []);

  return (
    <>
      <LucideKeyboard className="stroke-primary stroke-2" size={22} />
      <span className="font-mono">{language}</span>
    </>
  );
};
