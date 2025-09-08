import React, { useState } from "react";

function Main11() {
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [open3, setOpen3] = useState(false);
    const [open4, setOpen4] = useState(false);
    const [open5, setOpen5] = useState(false);

    return (
        <div className="py-8">
            {/* Large screen layout */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
                {/* Support */}
                <div>
                    <h3 className="font-semibold mb-3">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-800">
                        <li>Coronavirus (COVID-19) FAQs</li>
                        <li>Manage your trips</li>
                        <li>Contact Customer Service</li>
                        <li>Safety Resource Center</li>
                    </ul>
                </div>

                {/* Discover */}
                <div>
                    <h3 className="font-semibold mb-3">Discover</h3>
                    <ul className="space-y-2 text-sm text-gray-800">
                        <li>Genius loyalty program</li>
                        <li>Seasonal and holiday deals</li>
                        <li>Travel articles</li>
                        <li>Booking.com for Business</li>
                        <li>Traveller Review Awards</li>
                        <li>Car rental</li>
                        <li>Flight finder</li>
                        <li>Restaurant reservations</li>
                        <li>Booking.com for Travel Agents</li>
                    </ul>
                </div>

                {/* Terms and settings */}
                <div>
                    <h3 className="font-semibold mb-3">Terms and settings</h3>
                    <ul className="space-y-2 text-sm text-gray-800">
                        <li>Privacy & cookies</li>
                        <li>Terms & conditions</li>
                        <li>Accessibility Statement</li>
                        <li>Partner dispute</li>
                        <li>Modern Slavery Statement</li>
                        <li>Human Rights Statement</li>
                    </ul>
                </div>

                {/* Partners */}
                <div>
                    <h3 className="font-semibold mb-3">Partners</h3>
                    <ul className="space-y-2 text-sm text-gray-800">
                        <li>Extranet login</li>
                        <li>Partner help</li>
                        <li>List your property</li>
                        <li>Become an affiliate</li>
                    </ul>
                </div>

                {/* About */}
                <div>
                    <h3 className="font-semibold mb-3 text-gray-800">About</h3>
                    <ul className="space-y-2 text-sm text-gray-800">
                        <li>About Booking.com</li>
                        <li>How We Work</li>
                        <li>Sustainability</li>
                        <li>Press center</li>
                        <li>Careers</li>
                        <li>Investor relations</li>
                        <li>Corporate contact</li>
                    </ul>
                </div>
            </div>

            {/* Mobile accordion layout */}
            <div className="md:hidden space-y-2">
                {/* Support */}
                <div className="border-b border-yellow-900">
                    <button onClick={() => setOpen1(!open1)} className="w-full py-3 flex justify-between font-semibold text-gray-400">
                        Support
                        <span className={`transform transition-transform ${open1 ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open1 && (
                        <ul className=" text-sm text-gray-800 space-y-2">
                            <li>Coronavirus (COVID-19) FAQs</li>
                            <li>Manage your trips</li>
                            <li>Contact Customer Service</li>
                            <li>Safety Resource Center</li>
                        </ul>
                    )}
                </div>

                {/* Discover */}
                <div className="border-b ">
                    <button onClick={() => setOpen2(!open2)} className="w-full py-3 flex justify-between font-semibold text-gray-400">
                        Discover
                        <span className={`transform transition-transform ${open2 ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open2 && (
                        <ul className=" text-sm text-gray-800 space-y-2">
                            <li>Genius loyalty program</li>
                            <li>Seasonal and holiday deals</li>
                            <li>Travel articles</li>
                            <li>Booking.com for Business</li>
                            <li>Traveller Review Awards</li>
                            <li>Car rental</li>
                            <li>Flight finder</li>
                            <li>Restaurant reservations</li>
                            <li>Booking.com for Travel Agents</li>
                        </ul>
                    )}
                </div>

                {/* Terms and settings */}
                <div className="border-b">
                    <button onClick={() => setOpen3(!open3)} className="w-full py-3 flex justify-between font-semibold text-gray-400">
                        Terms and settings
                        <span className={`transform transition-transform ${open3 ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open3 && (
                        <ul className=" text-sm text-gray-800 space-y-2">
                            <li>Privacy & cookies</li>
                            <li>Terms & conditions</li>
                            <li>Accessibility Statement</li>
                            <li>Partner dispute</li>
                            <li>Modern Slavery Statement</li>
                            <li>Human Rights Statement</li>
                        </ul>
                    )}
                </div>

                {/* Partners */}
                <div className="border-b">
                    <button onClick={() => setOpen4(!open4)} className="w-full py-3 flex justify-between font-semibold text-gray-400">
                        Partners
                        <span className={`transform transition-transform ${open4 ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open4 && (
                        <ul className=" text-sm text-gray-800 space-y-2">
                            <li>Extranet login</li>
                            <li>Partner help</li>
                            <li>List your property</li>
                            <li>Become an affiliate</li>
                        </ul>
                    )}
                </div>

                {/* About */}
                <div className="border-b">
                    <button onClick={() => setOpen5(!open5)} className="w-full py-3 flex justify-between font-semibold text-gray-400">
                        About
                        <span className={`transform transition-transform ${open5 ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open5 && (
                        <ul className=" text-sm text-gray-800 space-y-2">
                            <li>About Booking.com</li>
                            <li>How We Work</li>
                            <li>Sustainability</li>
                            <li>Press center</li>
                            <li>Careers</li>
                            <li>Investor relations</li>
                            <li>Corporate contact</li>
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Main11;
