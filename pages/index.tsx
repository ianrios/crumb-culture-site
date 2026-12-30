"use client";

import CookieConsent from "../components/cookie-consent";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Crumb Culture</h1>
      <div className="border-2 border-white">
        <p>
          <span>icon</span>
          <span>link name</span>
        </p>
      </div>
      <p>info</p>
      <CookieConsent />
    </main>
  );
}
