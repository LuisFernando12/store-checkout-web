interface Props {
  title: string;
  description: string;
  price: number;
}
export const VerticalCardItem = ({ title, description, price }: Props) => {
  return (
    <div className="max-w-96 w-auto h-18 bg-white max-h-48 border-line rounded-2xl flex  justify-between gap-2 shadow-2xs ">
      <div className="w-auto flex flex-col justify-center items-center">
        <h2 className="text-sm font-bold text-ink w-full">{title}</h2>
        <p className="font-normal text-muted text-[12px]  w-full">
          {description}
        </p>
      </div>
      <div className="w-1/5 h-auto flex items-center mt-2">
        <p className="text-[1rem] font-bold text-ink">
          ${price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};
