function Main10() {
    return (
        <div className="my-10">
            {/* Title */}
            <h2 className="text-2xl font-bold mb-4">
                Popular with travelers from Uzbekistan
            </h2>

            {/* Tabs */}
            <div className="flex gap-6 overflow-x-auto lg:overflow-x-visible flex-nowrap hide-scrollbar text-sm font-medium text-gray-700 mb-6 ">
                <button className="border border-blue-500 text-blue-600 px-4 py-1 rounded-full whitespace-nowrap">
                    Domestic cities
                </button>
                <button className="hover:text-blue-600 whitespace-nowrap">International cities</button>
                <button className="hover:text-blue-600 whitespace-nowrap">Regions</button>
                <button className="hover:text-blue-600 whitespace-nowrap">Countries</button>
                <button className="hover:text-blue-600 whitespace-nowrap">Places to stay</button>
            </div>

            {/* City columns — horizontally scrollable on small screens */}
            <div className="overflow-x-auto lg:overflow-x-visible flex-nowrap hide-scrollbar">
                <div className="flex  justify-between  gap-[20px] min-w-[700px]">
                    {/* Col 1 */}
                    <div className="space-y-2 text-sm text-gray-800">
                        <p>Tashkent hotels</p>
                        <p>Andijon hotels</p>
                        <p>Navoiy hotels</p>
                        <p>Yunusobod hotels</p>
                        <p>Marghilon hotels</p>
                    </div>

                    {/* Col 2 */}
                    <div className="space-y-2 text-sm text-gray-800">
                        <p>Samarkand hotels</p>
                        <p>Fergana hotels</p>
                        <p>Chorwoq hotels</p>
                        <p>Chilanzar hotels</p>
                        <p>Shahrisabz hotels</p>
                    </div>

                    {/* Col 3 */}
                    <div className="space-y-2 text-sm text-gray-800">
                        <p>Bukhara hotels</p>
                        <p>Chimgan hotels</p>
                        <p>Jizzax hotels</p>
                        <p>Sergeli hotels</p>
                        <p>Yukary-Ukhum hotels</p>
                    </div>

                    {/* Col 4 */}
                    <div className="space-y-2 text-sm text-gray-800">
                        <p>Khiva hotels</p>
                        <p>Kokand hotels</p>
                        <p>Urganch hotels</p>
                        <p>Andijan hotels</p>
                        <p>Yangibod hotels</p>
                    </div>

                    {/* Col 5 */}
                    <div className="space-y-2 text-sm text-gray-800">
                        <p>Nukus hotels</p>
                        <p>Tashkent hotels</p>
                        <p>Termiz hotels</p>
                        <p>Kokand hotels</p>
                        <p>Stantsiya Karshi hotels</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Main10;
