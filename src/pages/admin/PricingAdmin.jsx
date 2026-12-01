import ResourceCrud from "@/components/admin/ResourceCrud";
import { adminApi } from "@/lib/adminApi";

export default function PricingAdmin({ getToken }) {
  return (
    <ResourceCrud
      title="Цены"
      getToken={getToken}
      emptyForm={{ title: "", price: "", sortOrder: 0 }}
      list={adminApi.pricing.list}
      create={adminApi.pricing.create}
      update={adminApi.pricing.update}
      remove={adminApi.pricing.remove}
      fields={[
        { name: "title", label: "Название", required: true },
        { name: "price", label: "Цена", required: true },
        { name: "sortOrder", label: "Порядок", type: "number" },
      ]}
      columns={[
        { key: "title", label: "Название" },
        { key: "price", label: "Цена" },
        { key: "sortOrder", label: "Порядок" },
      ]}
    />
  );
}
