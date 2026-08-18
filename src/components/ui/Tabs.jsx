export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex p-1 bg-[#EFE9DA] rounded-xl gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            active === tab.id
              ? "bg-white text-navy shadow-[0_1px_3px_rgba(44,62,80,0.15)]"
              : "text-grey hover:text-navy"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
