import { useState, useCallback } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const WEATHER_ICONS = {
    clear: "☀️",
    sunny: "☀️",
    cloudy: "☁️",
    overcast: "☁️",
    "partly cloudy": "⛅",
    "mostly cloudy": "🌥️",
    rain: "🌧️",
    drizzle: "🌦️",
    showers: "🌦️",
    thunderstorm: "⛈️",
    thunder: "⛈️",
    snow: "❄️",
    sleet: "🌨️",
    hail: "🌨️",
    fog: "🌫️",
    mist: "🌫️",
    haze: "🌫️",
    windy: "💨",
    storm: "🌪️",
};

function guessIcon(condition = "") {
    const lc = condition.toLowerCase();
    for (const [k, v] of Object.entries(WEATHER_ICONS)) {
        if (lc.includes(k)) return v;
    }
    return "🌤️";
}

function dayFromOffset(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return DAYS[d.getDay()];
}

function generateMockWeather(city) {
    const seed = city.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const base = 18 + (seed % 12);
    const conditions = ["clear", "cloudy", "rain", "sunny", "snow", "fog"];
    const condition = conditions[seed % conditions.length];
    const tempMax = base + 3 + (seed % 4);
    const tempMin = base - 4 - (seed % 3);
    const temps = [
        { high: tempMax, low: tempMin },
        { high: tempMax - 1, low: tempMin + 1 },
        { high: tempMax + 2, low: tempMin - 1 },
        { high: tempMax - 2, low: tempMin + 2 },
        { high: tempMax + 1, low: tempMin },
    ];

    return {
        city: city.trim() || "Your City",
        country: "US",
        temp_c: base,
        feels_like_c: base + 1,
        temp_max_c: tempMax,
        temp_min_c: tempMin,
        condition,
        humidity: 50 + (seed % 20),
        wind_kmh: 10 + (seed % 15),
        wind_dir: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][seed % 8],
        visibility_km: 8 + (seed % 6) + 0.5,
        pressure_hpa: 1008 + (seed % 7),
        cloud_cover: 20 + (seed % 60),
        insight: "A light jacket and a water bottle will be handy today.",
        forecast: temps.map((temp, index) => ({
            day: dayFromOffset(index + 1),
            high_c: temp.high,
            low_c: temp.low,
            condition: conditions[(seed + index) % conditions.length],
        })),
    };
}

function StatCard({ icon, label, value, unit }) {
    return (
        <div
            style={{
                background: "rgba(255,255,255,0.12)",
                borderRadius: 14,
                padding: "16px 18px",
                border: "1px solid rgba(255,255,255,0.18)",
            }}
        >
            <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>{value}</span>
                {unit && <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>{unit}</span>}
            </div>
        </div>
    );
}

function ForecastCard({ day, condition, high, low }) {
    return (
        <div
            style={{
                flex: 1,
                minWidth: 0,
                background: "rgba(255,255,255,0.10)",
                borderRadius: 12,
                padding: "12px 8px",
                border: "1px solid rgba(255,255,255,0.15)",
                textAlign: "center",
            }}
        >
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>{day}</div>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{guessIcon(condition)}</div>
            <div style={{ fontSize: 13 }}>
                <span style={{ color: "#fff", fontWeight: 600 }}>{high}°</span>
                <span style={{ color: "rgba(255,255,255,0.45)", marginLeft: 4 }}>{low}°</span>
            </div>
        </div>
    );
}

function getBackground(condition = "") {
    const lc = condition.toLowerCase();
    if (lc.includes("clear") || lc.includes("sunny")) return "linear-gradient(135deg, #1565C0 0%, #42A5F5 55%, #F9A825 100%)";
    if (lc.includes("rain") || lc.includes("drizzle") || lc.includes("shower")) return "linear-gradient(135deg, #1a2a4a 0%, #2e4a6e 60%, #4a6a8e 100%)";
    if (lc.includes("thunder") || lc.includes("storm")) return "linear-gradient(135deg, #0d0d1a 0%, #1a1a3a 60%, #2a2a5a 100%)";
    if (lc.includes("snow") || lc.includes("sleet") || lc.includes("hail")) return "linear-gradient(135deg, #2c4a6e 0%, #5b7fa8 50%, #c8d8e8 100%)";
    if (lc.includes("fog") || lc.includes("mist") || lc.includes("haze")) return "linear-gradient(135deg, #2a3a4a 0%, #5a6a7a 60%, #8a9aaa 100%)";
    if (lc.includes("cloud") || lc.includes("overcast")) return "linear-gradient(135deg, #2c5f8a 0%, #5b8cc7 60%, #8fb3e0 100%)";
    return "linear-gradient(135deg, #1565C0 0%, #3a8fef 55%, #6db3ff 100%)";
}

export default function WeatherApp() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWeather = useCallback(async (e) => {
        e?.preventDefault();
        const q = city.trim();
        if (!q) return;

        setLoading(true);
        setError("");
        setWeather(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 700));
            const today = new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
            });
            const generated = generateMockWeather(q);
            setWeather({ ...generated, fetchedAt: today });
        } catch (err) {
            setError(err.message || "Something went wrong while loading weather.");
        } finally {
            setLoading(false);
        }
    }, [city]);

    const bg = weather ? getBackground(weather.condition) : "linear-gradient(135deg, #1565C0 0%, #3a8fef 55%, #6db3ff 100%)";

    return (
        <div
            style={{
                minHeight: "100vh",
                background: bg,
                transition: "background 1s ease",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "40px 20px",
            }}
        >
            <div style={{ width: "100%", maxWidth: 480 }}>
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#fff", margin: "0 0 4px", letterSpacing: "-0.02em" }}>
                        Weather
                    </h1>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", margin: 0 }}>
                        Local demo with mock weather data
                    </p>
                </div>

                <form onSubmit={fetchWeather} style={{ display: "flex", gap: 10, marginBottom: 24 }}>
                    <input
                        type="text"
                        placeholder="Search city…"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{
                            flex: 1,
                            padding: "13px 16px",
                            borderRadius: 12,
                            border: "1px solid rgba(255,255,255,0.3)",
                            background: "rgba(255,255,255,0.15)",
                            color: "#fff",
                            fontSize: 15,
                            outline: "none",
                            fontFamily: "inherit",
                        }}
                        onFocus={(e) => (e.target.style.border = "1px solid rgba(255,255,255,0.65)")}
                        onBlur={(e) => (e.target.style.border = "1px solid rgba(255,255,255,0.3)")}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "13px 22px",
                            borderRadius: 12,
                            border: "none",
                            background: "rgba(255,255,255,0.92)",
                            color: "#1565C0",
                            fontWeight: 700,
                            fontSize: 14,
                            cursor: loading ? "not-allowed" : "pointer",
                            opacity: loading ? 0.7 : 1,
                            fontFamily: "inherit",
                        }}
                    >
                        {loading ? "…" : "Search"}
                    </button>
                </form>

                {error && (
                    <div
                        style={{
                            background: "rgba(220,50,50,0.25)",
                            border: "1px solid rgba(255,120,120,0.4)",
                            borderRadius: 10,
                            padding: "11px 16px",
                            color: "#fff",
                            fontSize: 14,
                            marginBottom: 18,
                            textAlign: "center",
                        }}
                    >
                        {error}
                    </div>
                )}

                {loading && (
                    <div
                        style={{
                            background: "rgba(255,255,255,0.10)",
                            borderRadius: 20,
                            padding: "28px 24px",
                            marginBottom: 12,
                            textAlign: "center",
                            color: "rgba(255,255,255,0.5)",
                            fontSize: 15,
                        }}
                    >
                        Fetching weather…
                    </div>
                )}

                {weather && (
                    <>
                        <div
                            style={{
                                background: "rgba(255,255,255,0.13)",
                                borderRadius: 22,
                                padding: "26px 22px",
                                border: "1px solid rgba(255,255,255,0.2)",
                                marginBottom: 12,
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                                <div>
                                    <div style={{ fontSize: 24, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>
                                        {weather.city}, {weather.country}
                                    </div>
                                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>
                                        {weather.fetchedAt}
                                    </div>
                                </div>
                                <span style={{ fontSize: 52 }}>{guessIcon(weather.condition)}</span>
                            </div>

                            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, marginBottom: 6 }}>
                                <span style={{ fontSize: 68, fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: "-0.04em" }}>
                                    {weather.temp_c}°
                                </span>
                                <span style={{ fontSize: 24, color: "rgba(255,255,255,0.55)", fontWeight: 300, paddingBottom: 6 }}>C</span>
                            </div>
                            <div style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", textTransform: "capitalize", marginBottom: 4 }}>
                                {weather.condition}
                            </div>
                            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
                                Feels like {weather.feels_like_c}° · High {weather.temp_max_c}° · Low {weather.temp_min_c}°
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 10 }}>
                            <StatCard icon="💧" label="Humidity" value={weather.humidity} unit="%" />
                            <StatCard icon="💨" label="Wind" value={`${weather.wind_kmh} ${weather.wind_dir}`} />
                            <StatCard icon="👁️" label="Visibility" value={weather.visibility_km} unit="km" />
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                            <StatCard icon="🌡️" label="Pressure" value={weather.pressure_hpa} unit="hPa" />
                            <StatCard icon="☁️" label="Cloud cover" value={weather.cloud_cover} unit="%" />
                        </div>

                        {weather.insight && (
                            <div
                                style={{
                                    background: "rgba(255,255,255,0.13)",
                                    borderRadius: 16,
                                    padding: "16px 20px",
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    marginBottom: 12,
                                    display: "flex",
                                    gap: 12,
                                    alignItems: "flex-start",
                                }}
                            >
                                <span style={{ fontSize: 20, flexShrink: 0 }}>✨</span>
                                <div>
                                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 5 }}>
                                        Local tip
                                    </div>
                                    <p style={{ color: "#fff", fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                                        {weather.insight}
                                    </p>
                                </div>
                            </div>
                        )}

                        {weather.forecast && (
                            <div
                                style={{
                                    background: "rgba(255,255,255,0.10)",
                                    borderRadius: 18,
                                    padding: "18px 16px",
                                    border: "1px solid rgba(255,255,255,0.15)",
                                }}
                            >
                                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>
                                    5-day forecast
                                </div>
                                <div style={{ display: "flex", gap: 8 }}>
                                    {weather.forecast.map((day, i) => (
                                        <ForecastCard key={i} day={day.day} condition={day.condition} high={day.high_c} low={day.low_c} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}

                {!weather && !loading && !error && (
                    <div style={{ textAlign: "center", padding: "48px 20px", color: "rgba(255,255,255,0.45)" }}>
                        <div style={{ fontSize: 52, marginBottom: 14 }}>🌍</div>
                        <p style={{ fontSize: 16, margin: 0 }}>Search for any city to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
