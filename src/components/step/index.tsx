interface Props {
  items: string[];
  currentItem: string;
}

export const Steps = ({ items, currentItem }: Props) => {
  const currentIndex = items.indexOf(currentItem);
  return (
    <nav className="my-2.5 mb-9 flex items-center justify-center max-[520px]:my-5 max-[520px]:mb-6.5 max-[520px]:justify-between" aria-label="Etapas do checkout">
      {items.map((item, index) => {
        const state =
          index < currentIndex
            ? "done"
            : index === currentIndex
              ? "active"
              : "idle";
        return (
          <div
            className={`relative flex items-center gap-2.25 whitespace-nowrap text-muted max-[520px]:flex-1 max-[520px]:basis-0 max-[520px]:flex-col max-[520px]:gap-1.25 ${state === "active" ? "font-bold text-ink" : ""}`}
            key={item}
            aria-current={state === "active" ? "step" : undefined}
          >
            <span className={`grid size-6.75 place-items-center rounded-full border border-line text-xs font-bold ${state === "active" || state === "done" ? "border-accent bg-accent text-white" : ""} max-[520px]:size-6.75`}>
              {state === "done" ? "✓" : index + 1}
            </span>
            <span className="text-[13px] max-[520px]:text-[9px]">{item}</span>
            {index < items.length - 1 && (
              <span className="mx-3.5 h-px w-[clamp(24px,5vw,66px)] bg-line max-[520px]:absolute max-[520px]:top-3.25 max-[520px]:left-[calc(50%+15px)] max-[520px]:m-0 max-[520px]:w-[calc(100%-30px)]" aria-hidden="true" />
            )}
          </div>
        );
      })}
    </nav>
  );
};
