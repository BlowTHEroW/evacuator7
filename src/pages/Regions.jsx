import PageHeader from "@/components/PageHeader";
import React from "react";
import ByMap from '@/components/ByMap';  // SVG как компонент
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function Regions() {
    const navigate = useNavigate();

    const handleClick = (regionId) => {
        navigate(`/regions/${regionId}`);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 w-full">
            <PageHeader
                title="Эвакуатор по всей Беларуси 24/7"
                subtitle="Круглосуточная служба по всей Беларуси: Минск, Гомель, Брест, Витебск, Гродно, Могилёв и другие города, фиксированные цены."
            />
            <div className="max-w-7xl mx-auto px-4"><Breadcrumbs /></div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="relative w-full max-w-6xl mx-auto">
                    {/*<h2 className="text-2xl font-bold text-center mb-6">Выберите регион</h2>*/}
                    <ByMap
                        className="w-full h-auto [&>path]:cursor-pointer [&>path]:transition-colors"
                        onClick={(e) => {
                            const id = e.target.id;
                            if (id) handleClick(id);
                        }}
                        onMouseOver={(e) => {
                            if (e.target.tagName === "path") e.target.style.fill = "#f97316";
                        }}
                        onMouseOut={(e) => {
                            if (e.target.tagName === "path") e.target.style.fill = "#6f9c76";
                        }}
                    />
                </div>
            </div>
            <div className="relative w-full max-w-6xl mx-auto pb-4">
                <p><p>Если ваш автомобиль забуксовал, сломался на трассе или попал в ДТП, не теряйте время и нервы.
                    Наша служба эвакуации работает по всей территории Беларуси 24 часа в сутки, 7 дней в неделю. Мы
                    готовы прийти на помощь в любой ситуации и доставить ваш автомобиль в нужную точку с
                    максимальной бережностью и в кратчайшие сроки.</p>
                    <h2 className="text-2xl font-bold mb-6 mt-6"><span>Что делать при поломке автомобиля?</span>
                    </h2>
                    <p><span>Наши операторы работают круглосуточно, чтобы ваша помощь была максимально оперативной. Для этого при звонке нам важно получить четкую информацию. Действуйте по плану:</span>
                    </p>
                    <ol className="list-decimal mt-6 mb-6 px-4">
                        <li>
                            <p><strong>Обеспечьте безопасность.</strong><span> Включите аварийную сигнализацию и выставьте знак аварийной остановки.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Позвоните нам.</strong><span> Наберите нам по номеру <a href="tel:+375291184848" className="text-orange-500 hover:underline">+375 (29) 118-48-48</a>, чтобы вызвать эвакуатор.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Сообщите данные.</strong><span> Укажите ваше точное местоположение, марку и модель автомобиля, а также характер неисправности.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Ждите прибытия.</strong><span> Наш диспетчер сообщит ориентировочное время, а эвакуатор оперативно прибудет к вам.</span>
                            </p>
                        </li>
                    </ol>
                    <p><span>Не оставайтесь один на один с проблемой. Доверьте транспортировку вашего автомобиля профессионалам, и мы оперативно решим вашу проблему на дороге.</span>
                    </p>
                    <h2 className="text-2xl font-bold mb-6 mt-6"><span>Почему выбирают нашу службу эвакуации?</span>
                    </h2>
                    <p><span>Когда сломался автомобиль, важно доверить его перевозку надежной компании. Мы не просто приезжаем по вызову — мы предлагаем комплекс преимуществ, которые гарантируют вам спокойствие и уверенность на дороге в любой ситуации.</span>
                    </p>
                    <ol className="list-decimal mt-6 mb-6  px-4">
                        <li>
                            <p><strong>Круглосуточно без выходных.</strong><span> Помощь на дороге когда бы она ни понадобилась – днем, ночью, в праздники.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Современные эвакуаторы.</strong><span> Мы используем оборудованные машины с надежными креплениями, что гарантирует безопасную перевозку вашего авто.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Работа по всей Беларуси.</strong><span> Где бы вы ни находились – в столице или в небольшом населенном пункте, мы постараемся быстро доставить к вам помощь.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Быстрое прибытие.</strong><span> Среднее время подачи эвакуатора в черте города – от 30 минут.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Профессионализм и опыт.</strong><span> Наши водители – опытные специалисты, которые аккуратно и надежно закрепят и перевезут ваш автомобиль.</span>
                            </p>
                        </li>
                        <li>
                            <p><strong>Доступные цены.</strong><span> Мы предлагаем честную и прозрачную стоимость услуг без скрытых доплат.</span>
                            </p>
                        </li>
                    </ol>
                    <p><span>Выбирая нас, вы выбираете не просто услугу, а надежного партнера, который вернет вас и ваш автомобиль к нормальной жизни в кратчайшие сроки. Ваше спокойствие - наша работа.</span>
                    </p>
                    <p></p></p>
            </div>
        </div>
    );
}
