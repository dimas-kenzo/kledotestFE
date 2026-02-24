import { Form, useLoaderData } from "react-router-dom";
import Combobox from "../components/Combobox";
import Breadcrumb from "../components/Breadcrumb";

export default function FilterPage() {
  const data = useLoaderData() as any;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">

      {/* SIDEBAR */}
      <aside className="w-[320px] bg-[#F1F5F9] border-r px-8 py-10">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            FE
          </div>
          <h1 className="font-semibold text-slate-700">
            Frontend Assessment
          </h1>
        </div>

        <Form className="space-y-6">

          <p className="text-xs tracking-widest text-slate-400 font-semibold">
            FILTER WILAYAH
          </p>

          <div className="space-y-5">

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">
                PROVINSI
              </label>
              <Combobox name="province" options={data.provinces} />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">
                KOTA/KABUPATEN
              </label>
              <Combobox
                name="regency"
                options={data.regencies}
                disabled={!data.selectedProvince}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">
                KECAMATAN
              </label>
              <Combobox
                name="district"
                options={data.districts}
                disabled={!data.selectedRegency}
              />
            </div>

          </div>

          <button
            type="reset"
            onClick={() => (window.location.href = "/")}
            className="w-full mt-4 py-3 rounded-xl border-2 border-blue-500
                       text-blue-500 font-semibold
                       hover:bg-blue-50 transition"
          >
            Reset
          </button>

        </Form>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 flex flex-col">

        {/* ✅ BREADCRUMB TOP BAR */}
        <Breadcrumb
          province={data.selectedProvince?.name}
          regency={data.selectedRegency?.name}
          district={data.selectedDistrict?.name}
        />

        {/* ✅ CENTER CONTENT */}
        <div className="flex-1 flex items-center justify-center px-10">

          <div className="w-full max-w-3xl text-center space-y-12">

            {data.selectedProvince && (
              <div className="space-y-3">
                <p className="text-xs tracking-[0.2em] text-blue-400 font-semibold">
                  PROVINSI
                </p>
                <h1 className="text-6xl font-bold text-slate-800">
                  {data.selectedProvince.name}
                </h1>
              </div>
            )}

            {data.selectedRegency && (
              <div className="space-y-3">
                <p className="text-xs tracking-[0.2em] text-blue-400 font-semibold">
                  KOTA / KABUPATEN
                </p>
                <h1 className="text-5xl font-bold text-slate-800">
                  {data.selectedRegency.name}
                </h1>
              </div>
            )}

            {data.selectedDistrict && (
              <div className="space-y-3">
                <p className="text-xs tracking-[0.2em] text-blue-400 font-semibold">
                  KECAMATAN
                </p>
                <h1 className="text-4xl font-bold text-slate-800">
                  {data.selectedDistrict.name}
                </h1>
              </div>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}