import React from "react";
import rasm1 from "../img/FreeCancellation.png";
import rasm2 from "../img/TripsGlobe.png";
import rasm3 from "../img/CustomerSupport.png";

function Main6() {
    return (
        <div className="px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="flex items-start gap-4 border rounded-xl p-4">
                    <img src={rasm1} alt="Free Cancellation" className="w-14 h-14" />
                    <div>
                        <h3 className="font-semibold">Book now, pay at the property</h3>
                        <p className="text-sm text-gray-600">FREE cancellation on most rooms</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 border rounded-xl p-4">
                    <img src={rasm2} alt="2+ million properties" className="w-14 h-14" />
                    <div>
                        <h3 className="font-semibold">2+ million properties worldwide</h3>
                        <p className="text-sm text-gray-600">Hotels, guest houses, apartments, and more...</p>
                    </div>
                </div>


                <div className="flex items-start gap-4 border rounded-xl p-4">
                    <img src={rasm3} alt="24/7 Support" className="w-14 h-14" />
                    <div>
                        <h3 className="font-semibold">Trusted 24/7 customer service you can rely on</h3>
                        <p className="text-sm text-gray-600">We're always here to help</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Main6;
