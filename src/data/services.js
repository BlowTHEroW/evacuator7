import {
    Car,
    Bus,
    Truck,
    Wrench,
    Bike,
    PackageSearch,
    MoveRight,
    MoveUpRight,
    Loader2
} from "lucide-react";
import services from "./services";

export default [
    {
        slug: "evakuator-legkovoy",
        menu_title: "Легковые автомобили",
        title: "Эвакуация легковых автомобилей в Минске и Беларуси",
        preview: "Круглосуточная эвакуация легковых машин от 70 руб.",
        image: "/images/services/legkovoy.jpg",
        icon: Car,
        content: `<p><em>Эвакуация легкового авто в Минске и Беларуси круглосуточно</em> может понадобится в различных ситуациях. Кому-то нужно доставить новую машину из автосалона, кому-то перевезти технику из гаража на СТО, а кому-то просто автопомощь для легкового авто на дороге. SPASMINSK выручит в любой ситуации! Сколько стоит <strong><em>эвакуировать легковой авто</em></strong>?</p>
            <p><strong><span style="color: #008000;">Стоимость эвакуации легкового автомобиля — от 70 белорусских рублей.</a></span></strong></p>
            <p><span style="color: #333333;">Как говаривал Остап Бендер: машина </span>– это, в первую очередь, не роскошь, а средство передвижения. Поэтому, если автомобиль в дороге заглох, попал в дорожно-транспортное происшествие, не нужно воспринимать это слишком эмоционально.</p>
            <p>Позвоните нам! <em>Эвакуатор для легкового авто</em> круглосуточно от SPASMINSK — это оперативное транспортирование вашей машины на СТО или в гараж. У нас большой автопарк эвакуаторов различной модификации, что позволяет работать с машинами различных габаритов, в том числе с легковыми авто с механической и автоматической коробкой передач.</p>
            <p>Если вам нужен <a href="https://spasminsk.by"><strong><em>дешевый эвакуатор в Минске и Беларуси</em></strong></a> — обращайтесь к нам! Стоимость наших услуг не кусается и доступна каждому.</p></div>
            </br></br>
            <strong>ПОЧЕМУ ВАМ СТОИТ РАБОТАТЬ СО SPASMINSK?</strong>
            </br></br>
            <ul>
                <li>У нас штат квалифицированных диспетчеров и профессиональных водителей, обладающих специальными разрешениями на работу с эвакуаторами.</li>
                <li>Исключительно уважительное отношение по отношению к каждому клиенту.</li>
                <li>Собственный автопарк эвакуаторов, где имеются модели для транспортировки любой техники.</li>
                <li>Широкий перечень услуг, в том числе эвакуация для авто в Минске и Беларуси на дальние расстояния (в пределах страны, ближнее и дальнее зарубежье).</li>
                <li>Круглосуточная связь с клиентом. Мы понимаем, что услуга эвакуатора может потребоваться в любое время.</li>
                <li>Время прибытия эвакуатора в Минске — от 15 минут после оформления заявки, в зависимости от района.</li>
            </ul>
            <a href="tel:+375291184848" class="block text-orange-600 font-semibold mt-4">Позвоните: +375 (29) 118-48-48</a>`
    },
    {
        slug: "evakuator-mikroavtobus",
        menu_title: "Микроавтобусы",
        title: "Эвакуация микроавтобусов",
        preview: "Услуги эвакуатора для микроавтобусов по всей Беларуси.",
        image: "/images/services/mikroavtobus.jpg",
        icon: Bus,
        content: `<p>...описание...</p>`
    },
    {
        slug: "evakuator-vnedorozhnik",
        menu_title: "Внедорожники",
        title: "Эвакуация внедорожников",
        preview: "Надёжная эвакуация джипов и SUV.",
        image: "/images/services/vnedorozhnik.jpg",
        icon: MoveRight,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-spectehnika",
        menu_title: "Спецтехника",
        title: "Эвакуация спецтехники",
        preview: "Эвакуируем краны, тракторы и другую технику.",
        image: "/images/services/spectehnika.jpg",
        icon: Wrench,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-moto",
        menu_title: "Мотоциклы",
        title: "Эвакуация мотоциклов",
        preview: "Аккуратный и безопасный перевоз мототехники.",
        image: "/images/services/moto.jpg",
        icon: Bike,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-avtobus",
        menu_title: "Автобусы",
        title: "Эвакуация автобусов",
        preview: "Перевозка пассажирского транспорта любых габаритов.",
        image: "/images/services/avtobus.jpg",
        icon: Bus,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-fury",
        menu_title: "Фуры",
        title: "Эвакуация фур",
        preview: "Профессиональный подход к крупному транспорту.",
        image: "/images/services/fura.jpg",
        icon: PackageSearch,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-gruzovoy",
        menu_title: "Грузовой",
        title: "Эвакуация грузовых авто",
        preview: "Для аварий и плановых перевозок по РБ.",
        image: "/images/services/gruzovoy.jpg",
        icon: Truck,
        content: `<p>...</p>`
    },
    {
        slug: "evakuator-manipulyator",
        menu_title: "С манипулятором",
        title: "Эвакуатор с манипулятором",
        preview: "Погрузка с подъёмом — аккуратно и надёжно.",
        image: "/images/services/manipulyator.jpg",
        icon: MoveUpRight,
        content: `<p>...</p>`
    }
];
export const breadcrumbLabels = {
    services: "Услуги",
    info: "Информация",
    pricing: "Стоимость",
    contacts: "Контакты",
    regions: "Регионы",

    // Регионы — можно оставить статично
    minsk: "Минский район",
    brest: "Брест и область",
    gomel: "Гомель и область",
    vitebsk: "Витебск и область",
    grodno: "Гродно и область",
    mogilev: "Могилев и область",
};
services.forEach((item) => {
    breadcrumbLabels[item.slug] = item.menu_title;
});