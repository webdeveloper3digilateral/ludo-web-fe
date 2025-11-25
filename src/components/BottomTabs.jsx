import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { IoHomeSharp, IoTrophy, IoCloudUpload } from "react-icons/io5";
import { FaFilePrescription } from "react-icons/fa6";
import { FaDice } from "react-icons/fa";

const BottomTabs = () => {
  const role = useMemo(() => {
    try {
      const storedUser =
        typeof globalThis.window !== "undefined"
          ? globalThis.localStorage.getItem("user")
          : null;
      const parsed = storedUser ? JSON.parse(storedUser) : null;
      return parsed?.role ?? null;
    } catch {
      return null;
    }
  }, []);

  const roleLower = role?.toLowerCase();
  const isFLM = roleLower === "flm";
  const isMR = roleLower === "mr";

  const tabs = [
    { path: "/home", icon: IoHomeSharp, label: "Home" },
    { path: "/play", icon: FaDice, label: "Play" },
    { path: "/leaderboard", icon: IoTrophy, label: "Leaderboard" },
  ];

  if (isFLM) {
    tabs.push({
      path: "/actions",
      icon: FaFilePrescription,
      label: "Review",
    });
  } else {
    tabs.push({
      path: "/upload",
      icon: IoCloudUpload,
      label: "Upload",
    });
    if (isMR) {
      tabs.push({
        path: "/rejected",
        icon: FaFilePrescription,
        label: "Rejected",
      });
    }
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-9999 bg-white">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 flex-1 mx-2 h-full transition-all duration-200 rounded-xl ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-full h-full p-1.5 mt-2 rounded-full transition-all  ${
                      isActive
                        ? "bg-yellow-300/60 text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                  <span className="text-xs font-medium">{tab.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabs;
