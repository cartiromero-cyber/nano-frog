"use client";

import Script from "next/script";
import { useEffect } from "react";

const id = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;
const destination = process.env.NEXT_PUBLIC_ADS_LEAD_CONVERSION;
const enabled = id && /^AW-\d+$/.test(id) && destination?.startsWith(id + "/")
  && /^AW-\d+\/[\w-]+$/.test(destination);

export default function GoogleTag() {
  useEffect(() => {
    if (!enabled) return;
    const w = window as any;
    if (w.elytraAdsInitialized) return;
    w.dataLayer ||= [];
    w.gtag ||= function () { w.dataLayer.push(arguments); };
    w.gtag("js", new Date());
    w.gtag("config", id, {
      allow_enhanced_conversions: false,
      allow_ad_personalization_signals: false,
    });
    w.elytraAdsInitialized = true;
  }, []);

  if (!enabled) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />;
}
