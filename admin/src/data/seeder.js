import dotenv from "dotenv";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import {
  initializeDatabase,
  writeCollection,
  generateSlug,
} from "./database.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../../..");

async function loadModule(relativeFromRoot) {
  const full = path.join(root, relativeFromRoot);
  return import(pathToFileURL(full).href);
}

function cleanService(service, index) {
  const slug = service.slug || generateSlug(service.title);
  return {
    id: index + 1,
    slug,
    url: service.url || `/uslugi/${slug}`,
    menu_title: service.menu_title || service.title,
    title: service.title,
    metaTitle: service.metaTitle || service.title,
    metaDescription: service.metaDescription || service.preview || "",
    preview: service.preview || "",
    image: service.image || "",
    icon: service.icon?.displayName || service.icon?.name || "",
    content: service.content || "",
    isActive: true,
    sortOrder: index,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function cleanRegion(region, index) {
  const slug = region.slug || generateSlug(region.title);
  return {
    id: index + 1,
    slug,
    url: region.url || `/regiony/${slug}`,
    title: region.title,
    metaTitle: region.metaTitle || region.title,
    metaDescription: region.metaDescription || region.preview || "",
    preview: region.preview || "",
    image: region.image || "",
    content: region.content || "",
    isActive: true,
    sortOrder: index,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const defaultPricing = [
  { title: "Эвакуация мототехники", price: "от 60 руб." },
  { title: "Легковое авто до 2т", price: "от 70 руб." },
  { title: "Легковое авто свыше 2т", price: "от 80 руб." },
  { title: "Микроавтобус до 3т", price: "от 110 руб." },
  { title: "Микроавтобус свыше 3т", price: "от 150 руб." },
  { title: "Эвакуация спецтехники", price: "от 140 руб." },
  { title: "Эвакуация джипа / минивена", price: "от 80 руб." },
  { title: "С манипулятором", price: "от 250 руб." },
  { title: "Надбавка при деформации", price: "60 руб." },
  { title: "Надбавка при подвеске (1 колесо)", price: "40 руб." },
  { title: "Холостой ход", price: "60 руб." },
  { title: "Простой эвакуатора 30 мин", price: "60 руб." },
  { title: "Прикуривание авто", price: "50 руб." },
  { title: "За пределами МКАД", price: "1.50 руб./км (в обе стороны)" },
  { title: "Вытягивание из кювета", price: "договорная" },
];

async function seed() {
  await initializeDatabase();

  const [
    { default: services },
    { default: regions },
    { default: infoItems },
    { default: articleContents },
    { default: defaultRusPage },
  ] = await Promise.all([
    loadModule("src/data/services.js"),
    loadModule("src/data/regions.js"),
    loadModule("src/data/infoitems.js"),
    loadModule("src/data/articleContents.js"),
    loadModule("src/data/defaultRusPage.js"),
  ]);

  const cleanedServices = services.map(cleanService);
  const cleanedRegions = regions.map(cleanRegion);
  const now = new Date().toISOString();

  const pricing = defaultPricing.map((item, index) => ({
    id: index + 1,
    ...item,
    sortOrder: index,
    createdAt: now,
    updatedAt: now,
  }));

  const articles = infoItems.map((item, index) => {
    const slug = String(item.link || "")
      .replace(/^\/info\//, "")
      .replace(/\/$/, "");
    return {
      id: index + 1,
      title: item.title,
      slug,
      subtitle: item.subtitle || "",
      author: item.author || "Evacuator7",
      image: item.image || "/images/info.jpg",
      metaTitle: item.title,
      metaDescription: item.subtitle || item.title,
      content: articleContents[slug] || "",
      isActive: true,
      sortOrder: index,
      createdAt: now,
      updatedAt: now,
    };
  });

  await writeCollection("services", cleanedServices);
  await writeCollection("regions", cleanedRegions);
  await writeCollection("pricing", pricing);
  await writeCollection("articles", articles);

  const pages = {
    [defaultRusPage.slug]: {
      ...defaultRusPage,
      createdAt: now,
      updatedAt: now,
    },
  };
  await writeCollection("pages", pages);

  const sampleRequests = [
    {
      id: 1,
      name: "Иван",
      phone: "+375291184848",
      message: "Нужен эвакуатор на МКАД",
      source: "seed",
      status: "new",
      createdAt: now,
      updatedAt: now,
    },
  ];
  await writeCollection("requests", sampleRequests);

  console.log(
    `Seeded services=${cleanedServices.length}, regions=${cleanedRegions.length}, pricing=${pricing.length}, articles=${articles.length}, pages=${Object.keys(pages).length}`
  );
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
