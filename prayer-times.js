/* Pure client-side astronomical Prayer Times & Qibla calculation (zero tracking, works offline) */
(function () {
  "use strict";

  const STORAGE_LOC = "mizan_prayer_loc";
  const KAABA = { lat: 21.422487, lng: 39.826206 };

  const PRESET_CITIES = [
    { id: "dhaka", name: "Dhaka, Bangladesh", lat: 23.8103, lng: 90.4125, method: "karachi", asr: "hanafi" },
    { id: "chittagong", name: "Chittagong, Bangladesh", lat: 22.3569, lng: 91.7832, method: "karachi", asr: "hanafi" },
    { id: "sylhet", name: "Sylhet, Bangladesh", lat: 24.8949, lng: 91.8687, method: "karachi", asr: "hanafi" },
    { id: "kolkata", name: "Kolkata, India", lat: 22.5726, lng: 88.3639, method: "karachi", asr: "hanafi" },
    { id: "delhi", name: "New Delhi, India", lat: 28.6139, lng: 77.209, method: "karachi", asr: "hanafi" },
    { id: "mumbai", name: "Mumbai, India", lat: 19.076, lng: 72.8777, method: "karachi", asr: "hanafi" },
    { id: "hyderabad", name: "Hyderabad, India", lat: 17.385, lng: 78.4867, method: "karachi", asr: "hanafi" },
    { id: "lucknow", name: "Lucknow, India", lat: 26.8467, lng: 80.9462, method: "karachi", asr: "hanafi" },
    { id: "karachi", name: "Karachi, Pakistan", lat: 24.8607, lng: 67.0011, method: "karachi", asr: "hanafi" },
    { id: "lahore", name: "Lahore, Pakistan", lat: 31.5204, lng: 74.3587, method: "karachi", asr: "hanafi" },
    { id: "islamabad", name: "Islamabad, Pakistan", lat: 33.6844, lng: 73.0479, method: "karachi", asr: "hanafi" },
    { id: "makkah", name: "Makkah, Saudi Arabia", lat: 21.4225, lng: 39.8262, method: "makkah", asr: "standard" },
    { id: "madinah", name: "Madinah, Saudi Arabia", lat: 24.4672, lng: 39.6112, method: "makkah", asr: "standard" },
    { id: "riyadh", name: "Riyadh, Saudi Arabia", lat: 24.7136, lng: 46.6753, method: "makkah", asr: "standard" },
    { id: "dubai", name: "Dubai, UAE", lat: 25.2048, lng: 55.2708, method: "makkah", asr: "standard" },
    { id: "cairo", name: "Cairo, Egypt", lat: 30.0444, lng: 31.2357, method: "egypt", asr: "standard" },
    { id: "istanbul", name: "Istanbul, Turkey", lat: 41.0082, lng: 28.9784, method: "mwl", asr: "standard" },
    { id: "kualalumpur", name: "Kuala Lumpur, Malaysia", lat: 3.139, lng: 101.6869, method: "mwl", asr: "standard" },
    { id: "jakarta", name: "Jakarta, Indonesia", lat: -6.2088, lng: 106.8456, method: "mwl", asr: "standard" },
    { id: "london", name: "London, UK", lat: 51.5072, lng: -0.1276, method: "mwl", asr: "standard" },
    { id: "newyork", name: "New York, USA", lat: 40.7128, lng: -74.006, method: "isna", asr: "standard" },
    { id: "chicago", name: "Chicago, USA", lat: 41.8781, lng: -87.6298, method: "isna", asr: "standard" },
    { id: "toronto", name: "Toronto, Canada", lat: 43.6532, lng: -79.3832, method: "isna", asr: "standard" },
    { id: "sydney", name: "Sydney, Australia", lat: -33.8688, lng: 151.2093, method: "mwl", asr: "standard" }
  ];

  const METHODS = {
    karachi: { name: "Karachi (South Asia · 18°/18°)", fajr: 18, isha: 18 },
    mwl: { name: "Muslim World League (18°/17°)", fajr: 18, isha: 17 },
    isna: { name: "ISNA (North America · 15°/15°)", fajr: 15, isha: 15 },
    makkah: { name: "Umm al-Qura (Makkah · 18.5°/90m)", fajr: 18.5, ishaMin: 90 },
    egypt: { name: "Egyptian General Authority (19.5°/17.5°)", fajr: 19.5, isha: 17.5 }
  };

  const D2R = Math.PI / 180;
  const R2D = 180 / Math.PI;
  const dsin = (d) => Math.sin(d * D2R);
  const dcos = (d) => Math.cos(d * D2R);
  const dtan = (d) => Math.tan(d * D2R);
  const darcsin = (x) => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;
  const darccos = (x) => Math.acos(Math.max(-1, Math.min(1, x))) * R2D;
  const darccot = (x) => Math.atan(1 / x) * R2D;
  const fixAngle = (a) => ((a % 360) + 360) % 360;
  const fixHour = (h) => ((h % 24) + 24) % 24;

  function julianDate(year, month, day) {
    if (month <= 2) {
      year -= 1;
      month += 12;
    }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = (Math.atan2(dcos(e) * dsin(L), dcos(L)) * R2D) / 15;
    const decl = darcsin(dsin(e) * dsin(L));
    const eqT = q / 15 - fixHour(RA);
    return { decl, eqT };
  }

  function computeSunAngleTime(jd, lat, angle, ccw) {
    const { decl, eqT } = sunPosition(jd);
    const noon = fixHour(12 - eqT);
    const cosH = (-dsin(angle) - dsin(lat) * dsin(decl)) / (dcos(lat) * dcos(decl));
    if (cosH < -1 || cosH > 1) return NaN;
    const t = darccos(cosH) / 15;
    return noon + (ccw ? -t : t);
  }

  function computeAsrTime(jd, lat, factor) {
    const { decl, eqT } = sunPosition(jd);
    const noon = fixHour(12 - eqT);
    const angle = -darccot(factor + dtan(Math.abs(lat - decl)));
    const cosH = (-dsin(angle) - dsin(lat) * dsin(decl)) / (dcos(lat) * dcos(decl));
    if (cosH < -1 || cosH > 1) return NaN;
    return noon + darccos(cosH) / 15;
  }

  function computeTimes(date, lat, lng, tzOffsetHours, methodKey, asrMode) {
    const method = METHODS[methodKey] || METHODS.karachi;
    const asrFactor = asrMode === "hanafi" ? 2 : 1;
    const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    const { eqT } = sunPosition(jd + 0.5);

    const dhuhrBase = fixHour(12 - eqT);
    const sunriseBase = computeSunAngleTime(jd + 0.25, lat, 0.833, true);
    const sunsetBase = computeSunAngleTime(jd + 0.75, lat, 0.833, false);
    const fajrBase = computeSunAngleTime(jd + 0.2, lat, method.fajr, true);
    const asrBase = computeAsrTime(jd + 0.55, lat, asrFactor);
    const ishaBase = method.ishaMin
      ? sunsetBase + method.ishaMin / 60
      : computeSunAngleTime(jd + 0.8, lat, method.isha, false);

    const shift = tzOffsetHours - lng / 15;
    const fajr = fixHour(fajrBase + shift);
    const sunrise = fixHour(sunriseBase + shift);
    const ishraq = fixHour(sunrise + 15 / 60);
    const duha = fixHour(sunrise + 25 / 60);
    const zuhr = fixHour(dhuhrBase + shift + 1 / 60);
    const asr = fixHour(asrBase + shift);
    const maghrib = fixHour(sunsetBase + shift);
    const isha = fixHour(ishaBase + shift);

    // Last third of the night (between Maghrib and Fajr)
    const nightLen = fixHour(fajr - maghrib);
    const tahajjud = fixHour(fajr - nightLen / 3);

    return { fajr, sunrise, ishraq, duha, zuhr, asr, maghrib, isha, tahajjud };
  }

  function computeQibla(lat, lng) {
    const phi1 = lat * D2R;
    const phi2 = KAABA.lat * D2R;
    const dLng = (KAABA.lng - lng) * D2R;
    const y = Math.sin(dLng);
    const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dLng);
    const deg = fixAngle(Math.atan2(y, x) * R2D);
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const compass = dirs[Math.round(deg / 45) % 8];
    return { degrees: Math.round(deg), exact: deg, compass };
  }

  function formatHours(h) {
    if (!Number.isFinite(h)) return "--:--";
    const totalMin = Math.round(fixHour(h) * 60) % 1440;
    const hh24 = Math.floor(totalMin / 60);
    const mm = totalMin % 60;
    const suffix = hh24 >= 12 ? "PM" : "AM";
    const hh12 = hh24 % 12 || 12;
    return `${hh12}:${String(mm).padStart(2, "0")} ${suffix}`;
  }

  function formatCountdown(diffMinutes) {
    const m = Math.max(0, Math.round(diffMinutes));
    const hrs = Math.floor(m / 60);
    const mins = m % 60;
    if (hrs === 0) return `${mins}m`;
    return `${hrs}h ${mins}m`;
  }

  function loadLocation() {
    try {
      const raw = localStorage.getItem(STORAGE_LOC);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return { ...PRESET_CITIES[0], isDefault: true };
  }

  function saveLocation(loc) {
    try {
      localStorage.setItem(STORAGE_LOC, JSON.stringify(loc));
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent("mizan:locchange", { detail: loc }));
  }

  function getSnapshot(dateObj) {
    const now = dateObj || new Date();
    const loc = loadLocation();
    const tzHours = -now.getTimezoneOffset() / 60;
    const times = computeTimes(now, loc.lat, loc.lng, tzHours, loc.method || "karachi", loc.asr || "hanafi");
    const qibla = computeQibla(loc.lat, loc.lng);
    const nowHour = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;

    const schedule = [
      { id: "fajr", label: "Fajr", hour: times.fajr, targetType: "daily", targetId: "fajr" },
      { id: "sunrise", label: "Sunrise", hour: times.sunrise, targetType: "extra", targetId: "ishraq" },
      { id: "duha", label: "Duha", hour: times.duha, targetType: "extra", targetId: "duha" },
      { id: "zuhr", label: "Zuhr", hour: times.zuhr, targetType: "daily", targetId: "zuhr" },
      { id: "asr", label: "Asr", hour: times.asr, targetType: "daily", targetId: "asr" },
      { id: "maghrib", label: "Maghrib", hour: times.maghrib, targetType: "daily", targetId: "maghrib" },
      { id: "isha", label: "Isha", hour: times.isha, targetType: "daily", targetId: "isha" }
    ];

    // Five obligatory prayers for crisp "Next Prayer" countdown
    const fardList = [
      { id: "fajr", label: "Fajr", hour: times.fajr },
      { id: "zuhr", label: "Zuhr", hour: times.zuhr },
      { id: "asr", label: "Asr", hour: times.asr },
      { id: "maghrib", label: "Maghrib", hour: times.maghrib },
      { id: "isha", label: "Isha", hour: times.isha }
    ];

    let nextPrayer = fardList.find((p) => p.hour > nowHour);
    let diffHours = 0;
    if (nextPrayer) {
      diffHours = nextPrayer.hour - nowHour;
    } else {
      nextPrayer = fardList[0];
      diffHours = 24 - nowHour + nextPrayer.hour;
    }

    // Current active worship window
    let currentWindow = { id: "tahajjud", label: "Tahajjud (Last Third)", targetType: "extra", targetId: "tahajjud" };
    if (nowHour >= times.fajr && nowHour < times.sunrise) {
      currentWindow = { id: "fajr", label: "Fajr Window", targetType: "daily", targetId: "fajr" };
    } else if (nowHour >= times.sunrise && nowHour < times.ishraq) {
      currentWindow = { id: "ishraq", label: "Post-Sunrise · Ishraq Soon", targetType: "extra", targetId: "ishraq" };
    } else if (nowHour >= times.ishraq && nowHour < times.zuhr - 0.15) {
      currentWindow = { id: "duha", label: "Salatul Duha Window", targetType: "extra", targetId: "duha" };
    } else if (nowHour >= times.zuhr && nowHour < times.asr) {
      currentWindow = { id: "zuhr", label: "Zuhr Window", targetType: "daily", targetId: "zuhr" };
    } else if (nowHour >= times.asr && nowHour < times.maghrib) {
      currentWindow = { id: "asr", label: "Asr Window", targetType: "daily", targetId: "asr" };
    } else if (nowHour >= times.maghrib && nowHour < times.isha) {
      currentWindow = { id: "maghrib", label: "Maghrib Window", targetType: "daily", targetId: "maghrib" };
    } else if (nowHour >= times.isha || nowHour < times.tahajjud) {
      currentWindow = { id: "isha", label: "Isha & Witr Window", targetType: "daily", targetId: "isha" };
    }

    return {
      loc,
      times,
      formatted: {
        fajr: formatHours(times.fajr),
        sunrise: formatHours(times.sunrise),
        ishraq: formatHours(times.ishraq),
        duha: formatHours(times.duha),
        zuhr: formatHours(times.zuhr),
        asr: formatHours(times.asr),
        maghrib: formatHours(times.maghrib),
        isha: formatHours(times.isha),
        tahajjud: formatHours(times.tahajjud)
      },
      qibla,
      schedule,
      currentWindow,
      nextPrayer: {
        ...nextPrayer,
        timeFormatted: formatHours(nextPrayer.hour),
        countdown: formatCountdown(diffHours * 60)
      }
    };
  }

  window.MIZAN_PRAYER_TIMES = {
    PRESET_CITIES,
    METHODS,
    loadLocation,
    saveLocation,
    computeTimes,
    computeQibla,
    formatHours,
    getSnapshot
  };
})();
