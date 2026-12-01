import ResourceCrud from "@/components/admin/ResourceCrud";
import { adminApi, mediaUrl } from "@/lib/adminApi";

export default function ArticlesAdmin({ getToken }) {
  return (
    <ResourceCrud
      title="Статьи"
      getToken={getToken}
      emptyForm={{
        title: "",
        slug: "",
        subtitle: "",
        author: "Evacuator7",
        image: "/images/info.png",
        metaTitle: "",
        metaDescription: "",
        content: "",
        isActive: true,
      }}
      list={adminApi.articles.list}
      create={adminApi.articles.create}
      update={adminApi.articles.update}
      remove={adminApi.articles.remove}
      fields={[
        { name: "title", label: "Заголовок", required: true },
        { name: "slug", label: "Slug", required: true },
        { name: "subtitle", label: "Подзаголовок / время чтения" },
        { name: "author", label: "Автор" },
        { name: "image", label: "Обложка", type: "image" },
        { name: "metaTitle", label: "SEO Title" },
        { name: "metaDescription", label: "SEO Description", type: "textarea", rows: 2 },
        { name: "content", label: "Контент (HTML)", type: "textarea", rows: 8, mono: true },
      ]}
      columns={[
        {
          key: "image",
          label: "Фото",
          render: (item) =>
            item.image ? (
              <img
                src={mediaUrl(item.image)}
                alt=""
                className="h-12 w-16 object-cover rounded border"
              />
            ) : (
              "—"
            ),
        },
        { key: "title", label: "Заголовок" },
        {
          key: "slug",
          label: "URL",
          render: (item) => (
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">
              /info/{item.slug}
            </code>
          ),
        },
      ]}
    />
  );
}
