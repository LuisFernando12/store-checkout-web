interface Props {
  itemCount: number;
  onBagClick: () => void;
}

export const Header = ({ itemCount, onBagClick }: Props) => (
  <header className="flex h-18 items-center justify-between border-b border-line bg-paper rounded-b-2xl shadow-2xs px-[max(28px,calc((100vw-1280px)/2))] max-[520px]:h-15.5 max-[520px]:px-4.5">
    <a
      className="font-display text-[21px] leading-none font-extrabold tracking-[-.06em] text-ink no-underline max-[520px]:text-[19px]"
      href="#top"
      onClick={(event) => {
        event.preventDefault();
        onBagClick();
      }}
    >
      Checkout Store<span className="text-accent">.</span>
    </a>
    <button
      className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-3.25 py-2 text-[13px] font-semibold text-ink"
      onClick={onBagClick}
    >
      Sacola{" "}
      <span className="grid size-5.5 place-items-center rounded-full bg-accent-soft text-[11px] text-accent">
        {itemCount}
      </span>
    </button>
  </header>
);
