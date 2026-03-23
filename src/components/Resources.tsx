"use client";

import { useState, useEffect } from "react";

const links = [
  {
    title: "Find an Immigration Attorney",
    description: "AILA Lawyer Directory",
    url: "https://www.aila.org/find-an-attorney",
  },
  {
    title: "USCIS Processing Times",
    description: "Check current processing times for your application",
    url: "https://egov.uscis.gov/processing-times/",
  },
  {
    title: "SEVP School Search",
    description: "Verify SEVP-certified schools",
    url: "https://studyinthestates.dhs.gov/school-search",
  },
];

export default function Resources() {
  const [nearbyLawyers, setNearbyLawyers] = useState<string | null>(null);
  const [locationDenied, setLocationDenied] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationDenied(true);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const query = encodeURIComponent("immigration attorney");
        const mapUrl = `https://www.google.com/maps/embed/v1/search?key=YOUR_GOOGLE_MAPS_KEY&q=${query}&center=${latitude},${longitude}&zoom=12`;
        setNearbyLawyers(mapUrl);
      },
      () => {
        setLocationDenied(true);
      }
    );
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-navy mb-4">Resources</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-200 rounded-lg p-4 hover:border-navy hover:shadow-sm transition-all group"
          >
            <h3 className="text-sm font-semibold text-navy group-hover:underline">
              {link.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{link.description}</p>
          </a>
        ))}
      </div>

      {/* Nearby lawyers section */}
      {nearbyLawyers && !nearbyLawyers.includes("YOUR_GOOGLE_MAPS_KEY") && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Immigration Attorneys Near You
          </h3>
          <iframe
            src={nearbyLawyers}
            className="w-full h-64 rounded-lg border border-gray-200"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}

      {(locationDenied || nearbyLawyers?.includes("YOUR_GOOGLE_MAPS_KEY")) && (
        <div className="mt-4 bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            Looking for an immigration attorney near you?{" "}
            <a
              href="https://www.aila.org/find-an-attorney"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy font-medium hover:underline"
            >
              Search the AILA directory
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
