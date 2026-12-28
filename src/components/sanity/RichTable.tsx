import { PortableText } from "next-sanity";

const th = "border border-slate-200 bg-slate-50 px-3 py-2 text-left font-semibold text-slate-900";
const td = "border border-slate-200 px-3 py-2 align-top text-slate-700";
const wrap = "my-8 overflow-x-auto";
const cellText =
  "[&_p]:m-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-indigo-600 [&_a]:underline";

// New tables (sanity-plugin-rich-table)
export function RichTable({ value }: { value: any }) {
  const { rows = [], columnHeaders = [], hasColumnTitles, hasRowTitles } = value;
  const headers = [...columnHeaders].sort((a, b) => a.cellIndex - b.cellIndex);

  return (
    <div className={wrap}>
      <table className="w-full border-collapse text-sm">
        {hasColumnTitles && headers.length > 0 && (
          <thead>
            <tr>
              {hasRowTitles && <th className={th} />}
              {headers.map((h) => (
                <th key={h._key} scope="col" className={th}>{h.title}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row: any) => (
            <tr key={row._key}>
              {hasRowTitles && <th scope="row" className={th}>{row.title}</th>}
              {row.cells?.map((cell: any) => (
                <td key={cell._key} className={`${td} ${cellText}`}>
                  <PortableText value={cell.content ?? []} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Old custom `table` type, for existing posts
export function LegacyTable({ value }: { value: any }) {
  return (
    <figure className={wrap}>
      {value.tableTitle && <p className="mb-2 font-semibold text-slate-900">{value.tableTitle}</p>}
      <table className="w-full border-collapse text-sm">
        <tbody>
          {value.rows?.map((row: any) => (
            <tr key={row._key}>
              {row.cells?.map((cell: any) => {
                const Tag = cell.isHeader ? "th" : "td";
                return (
                  <Tag
                    key={cell._key}
                    colSpan={cell.colspan || 1}
                    className={cell.isHeader ? th : td}
                    style={{ textAlign: cell.alignment || "left" }}
                  >
                    {cell.content}
                  </Tag>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {value.caption && <figcaption className="mt-2 text-sm text-slate-500">{value.caption}</figcaption>}
    </figure>
  );
}