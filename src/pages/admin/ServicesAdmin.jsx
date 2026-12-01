import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Save, X, Car, Bus, Truck, Wrench, Bike, PackageSearch, MoveRight, MoveUpRight } from "lucide-react";

const icons = {
    Car, Bus, Truck, Wrench, Bike, PackageSearch, MoveRight, MoveUpRight
};

export default function ServicesAdmin({ setIsAuthenticated }) {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingService, setEditingService] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        slug: "",
        url: "",
        menu_title: "",
        title: "",
        metaTitle: "",
        metaDescription: "",
        preview: "",
        image: "",
        icon: Car,
        content: ""
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const res = await fetch("http://localhost:3001/api/admin/services");
            const data = await res.json();
            setServices(data || []);
        } catch (err) {
            console.error("Ошибка загрузки услуг:", err);
            // Используем mock-данные для демонстрации
            setServices([
                {
                    id: 1,
                    slug: "evakuator-legkovoy",
                    menu_title: "Легковые автомобили",
                    title: "Эвакуация легковых автомобилей",
                    icon: Car
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({
            slug: service.slug,
            url: service.url,
            menu_title: service.menu_title,
            title: service.title,
            metaTitle: service.metaTitle || service.title,
            metaDescription: service.metaDescription || "",
            preview: service.preview || "",
            image: service.image || "",
            icon: service.icon || Car,
            content: service.content || ""
        });
        setShowAddForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm("Удалить эту услугу?")) return;
        
        try {
            await fetch(`http://localhost:3001/api/admin/services/${id}`, {
                method: "DELETE"
            });
            fetchServices();
        } catch (err) {
            console.error("Ошибка удаления:", err);
        }
    };

    const handleSave = async () => {
        try {
            const url = editingService
                ? `http://localhost:3001/api/admin/services/${editingService.id}`
                : "http://localhost:3001/api/admin/services";
            
            const method = editingService ? "PUT" : "POST";
            
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                fetchServices();
                setShowAddForm(false);
                setEditingService(null);
                setFormData({
                    slug: "",
                    url: "",
                    menu_title: "",
                    title: "",
                    metaTitle: "",
                    metaDescription: "",
                    preview: "",
                    image: "",
                    icon: Car,
                    content: ""
                });
            }
        } catch (err) {
            console.error("Ошибка сохранения:", err);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    if (loading) return <div className="text-center py-10">Загрузка...</div>;

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Управление услугами</h2>
                <button
                    onClick={() => {
                        setEditingService(null);
                        setFormData({
                            slug: "",
                            url: "",
                            menu_title: "",
                            title: "",
                            metaTitle: "",
                            metaDescription: "",
                            preview: "",
                            image: "",
                            icon: Car,
                            content: ""
                        });
                        setShowAddForm(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    <Plus className="w-5 h-5" />
                    Добавить услугу
                </button>
            </div>

            {showAddForm && (
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">
                            {editingService ? "Редактировать услугу" : "Новая услуга"}
                        </h3>
                        <button onClick={() => setShowAddForm(false)} className="text-gray-500 hover:text-gray-700">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Slug</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={(e) => handleInputChange("slug", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="evakuator-legkovoy"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">URL</label>
                            <input
                                type="text"
                                value={formData.url}
                                onChange={(e) => handleInputChange("url", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="/uslugi/evakuaciya-avto/"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Заголовок меню</label>
                            <input
                                type="text"
                                value={formData.menu_title}
                                onChange={(e) => handleInputChange("menu_title", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="Легковые автомобили"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Заголовок</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => handleInputChange("title", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="Эвакуация легковых автомобилей"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Meta Title</label>
                            <input
                                type="text"
                                value={formData.metaTitle}
                                onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Meta Description</label>
                            <textarea
                                value={formData.metaDescription}
                                onChange={(e) => handleInputChange("metaDescription", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                rows={2}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Preview</label>
                            <input
                                type="text"
                                value={formData.preview}
                                onChange={(e) => handleInputChange("preview", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="Краткое описание услуги"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Изображение</label>
                            <input
                                type="text"
                                value={formData.image}
                                onChange={(e) => handleInputChange("image", e.target.value)}
                                className="w-full border rounded px-3 py-2"
                                placeholder="/images/services/legkovoy.jpg"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Иконка</label>
                            <select
                                value={formData.icon.name}
                                onChange={(e) => handleInputChange("icon", icons[e.target.value] || Car)}
                                className="w-full border rounded px-3 py-2"
                            >
                                {Object.entries(icons).map(([key, Icon]) => (
                                    <option key={key} value={key}>{Icon.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-sm font-medium mb-1">Контент</label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => handleInputChange("content", e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            rows={10}
                        />
                    </div>

                    <div className="mt-4 flex gap-2">
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                        >
                            <Save className="w-5 h-5" />
                            Сохранить
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                        >
                            <X className="w-5 h-5" />
                            Отмена
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Услуга</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Меню</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {services.map((service) => (
                            <tr key={service.id || service.slug}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <service.icon className="w-5 h-5 text-blue-500" />
                                        <span className="font-medium">{service.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{service.menu_title}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(service)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <Edit className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
```

Теперь обновлю роутинг, чтобы добавить маршрут для админки услуг:

```tool
TOOL_NAME: read_file
BEGIN_ARG: filepath
"src/App.jsx"