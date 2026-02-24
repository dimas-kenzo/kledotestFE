type Props = {
  province?: string;
  regency?: string;
  district?: string;
};

export default function Breadcrumb({ province, regency, district }: Props) {
  const items = ["Indonesia", province, regency, district].filter(Boolean);

  return (
    <div className="breadcrumb w-full bg-white border-b px-10 py-4">
      <div className="text-sm text-slate-400 flex items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <div key={index} className="flex items-center gap-2">
              <span
                className={
                  isLast
                    ? "text-blue-500 font-medium"
                    : "text-slate-400"
                }
              >
                {item}
              </span>

              {!isLast && (
                <span className="text-slate-300">›</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}