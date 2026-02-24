import { useSubmit } from "react-router-dom";

type Props = {
  name: string;
  defaultValue?: number;
  options: { id: number; name: string }[];
};

export default function Combobox({ name, defaultValue, options }: Props) {
  const submit = useSubmit();

  return (
    <select
      name={name}
      defaultValue={defaultValue || ""}
      onChange={(e) => submit(e.currentTarget.form)}
      className="w-full h-12 px-4
    rounded-xl
    border border-slate-300
    bg-white
    text-slate-700
    focus:outline-none focus:ring-2 focus:ring-blue-500
    transition"
    >
      <option value="">Pilih</option>
      {options.map((o) => (
        <option key={o.id} value={o.id}>
          {o.name}
        </option>
      ))}
    </select>
  );
}