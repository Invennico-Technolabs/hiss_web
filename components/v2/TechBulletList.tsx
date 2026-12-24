interface TechItem {
  title: string;
  description: string;
}

export default function TechBulletList({
  items,
  columns = 1,
}: {
  items: TechItem[];
  columns?: 1 | 2;
}) {
  return (
    <ul
      className={`m-0 grid list-none grid-cols-1 p-0 ${
        columns === 2 ? "mt-3 sm:grid-cols-2 sm:gap-x-11" : "mt-5"
      }`}
    >
      {items.map((item) => (
        <li
          key={item.title}
          className="relative border-b border-hiss-line py-3 pl-[26px] text-[16px] leading-[1.5] text-hiss-ink before:absolute before:left-0 before:font-bold before:text-hiss-blue before:content-['—']"
        >
          <strong>{item.title}</strong>
          <br />
          <span className="text-hiss-muted">{item.description}</span>
        </li>
      ))}
    </ul>
  );
}
