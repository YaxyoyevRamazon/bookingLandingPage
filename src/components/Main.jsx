import rasm1 from "../img/535341132.jpg";


function Main() {
    return (
        <div className="mt-[130px]">
            <h1 className="text-3xl text-black font-bold">Offers</h1>
            <p className="text-gray-800">Promotions, deals, and special offers for you</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                    className="rounded-xl overflow-hidden flex flex-col justify-end p-6 text-white shadow-lg h-[154px]"
                    style={{
                        backgroundImage: `url(${rasm1})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <p className="text-sm">Vacation rentals</p>
                    <h1 className="text-2xl font-bold">Live the dream in a vacation home</h1>
                    <p className="text-sm mb-4">Choose from houses, villas, cabins, and more</p>
                    <button
                        type="button"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 w-max"
                    >
                        Book yours
                    </button>
                </div>

                {/* Right small card */}
                <div className="bg-white rounded-xl border flex items-center justify-between p-6 shadow-sm h-[154px]">
                    <div>
                        <h1 className="text-xl font-bold">Quick escape, quality time</h1>
                        <p className="text-gray-700 text-sm mb-4">
                            Save up to 20% with a Getaway Deal
                        </p>
                        <button
                            type="button"
                            className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700"
                        >
                            Save on stays
                        </button>
                    </div>
                    <img
                        src={rasm1}
                        alt="offer"
                        className="w-24 h-24 rounded-md object-cover ml-4"
                    />
                </div>
            </div>
        </div>
    );
}

export default Main;
