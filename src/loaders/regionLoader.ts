import type { LoaderFunctionArgs } from "react-router-dom";
import { provinces, regencies, districts } from "../data/regions";

export async function regionLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);

  const provinceId = Number(url.searchParams.get("province"));
  const regencyId = Number(url.searchParams.get("regency"));
  const districtId = Number(url.searchParams.get("district"));

  return {
    provinces,
    regencies: regencies.filter(r =>
      provinceId ? r.province_id === provinceId : false
    ),
    districts: districts.filter(d =>
      regencyId ? d.regency_id === regencyId : false
    ),
    selectedProvince: provinces.find(p => p.id === provinceId),
    selectedRegency: regencies.find(r => r.id === regencyId),
    selectedDistrict: districts.find(d => d.id === districtId),
  };
}