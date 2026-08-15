import { useState } from "react";
export default function Tabs({ tabs, defaultTabId, onChange, className = "" }) {
  const [activeId, setActiveId] = useState(defaultTabId || tabs[0]?.id);

  const handleSelect = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    onChange?.(id);
  };

  const activeTab = tabs.find((tab) => tab.id === activeId);

  return (
    <div className={`w-full max-w-xl mx-auto ${className}`}>
      {/* Tab headers */}
      <div role="tablist" className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(tab.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
              {/* Animated underline */}
              <span
                className={`absolute left-0 right-0 -bottom-px h-0.5 bg-blue-600 transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Tab content with fade/slide transition */}
      <div className="relative mt-4 min-h-[100px]">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            hidden={tab.id !== activeId}
            className={`transition-all duration-300 ease-out ${
              tab.id === activeId
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1 absolute inset-0 pointer-events-none"
            }`}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}

