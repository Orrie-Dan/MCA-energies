export type ListRow3Data = {
  href: string;
  label?: string;
  label2: string;
};
/** A list row. */
export default function ListRow3({ d }: { d: ListRow3Data }) {
  return (
    <li className="list-item mb-3 whitespace-nowrap text-nowrap max-md:[white-space:inherit] max-md:[text-wrap:initial]">
      <a className="inline max-w-full cursor-pointer" data-component="link" href={d.href} title={d.label}>
        {d.label2}
      </a>
    </li>
  );
}
