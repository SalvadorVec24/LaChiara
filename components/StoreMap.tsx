"use client";

import type { Map as LeafletMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { provincesOf, storeName, type Store } from "@/lib/stores";
import Nota from "./Nota";

const PIN = `<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true"><path d="M16 1.500C8 1.500 1.500 8 1.500 16c0 10 14.500 24.500 14.500 24.500S30.500 26 30.500 16C30.500 8 24 1.500 16 1.500Z" fill="#F02785" stroke="#fff" stroke-width="3"/><path d="M10.500 17h11L16 27Z" fill="#fff"/><circle cx="16" cy="13.500" r="5" fill="#fff"/></svg>`;

const directions = (s: Store) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address ? `${s.address}, ${s.city}, ${s.province}` : `Heladería La Chiara, ${s.city}, ${s.province}`)}`;

export default function StoreMap({ stores, onOrder }: { stores: Store[]; onOrder?: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const [activeId, setActiveId] = useState("");
  const active = stores.find((s) => s.id === activeId);

  useEffect(() => {
    const el = box.current!;
    const pins = markers.current;
    let gone = false;
    // El mapa se descarga recién cuando la persona se acerca a esta sección.
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const L = (await import("leaflet")).default;
      if (gone) return;
      const touch = window.matchMedia("(pointer: coarse)").matches;
      // Con un dedo se sigue bajando por la página; el mapa se mueve con dos o con los botones.
      const m = L.map(el, { scrollWheelZoom: false, dragging: !touch, zoomSnap: 0.25 });
      map.current = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);
      const icon = L.divIcon({ html: PIN, className: "pin", iconSize: [32, 42], iconAnchor: [16, 41] });
      for (const s of stores) {
        const name = storeName(s);
        pins.set(s.id, L.marker([s.lat, s.lng], { icon, title: name, alt: name }).on("click", () => setActiveId(s.id)).addTo(m));
      }
      m.fitBounds(L.latLngBounds(stores.map((s) => [s.lat, s.lng])), { paddingTopLeft: [24, 48], paddingBottomRight: [24, 16] });
    }, { rootMargin: "600px" });
    observer.observe(el);
    return () => {
      gone = true;
      observer.disconnect();
      map.current?.remove();
      map.current = null;
      pins.clear();
    };
  }, [stores]);

  useEffect(() => {
    for (const [id, marker] of markers.current) {
      marker.getElement()?.classList.toggle("pin-active", id === activeId);
      marker.setZIndexOffset(id === activeId ? 1000 : 0);
    }
  }, [activeId]);

  function select(s: Store) {
    setActiveId(s.id);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.current?.setView([s.lat, s.lng], s.address ? 14 : 12, { animate: !still });
  }

  return (
    <section id="locales" className="places">
      <div className="wrap">
        <h2>Dónde encontrarnos</h2>
        <div className="places-grid">
          <div className="places-map">
            <div ref={box} className="map" role="region" aria-label="Mapa de heladerías La Chiara" />
            {active && (
              <div className="place-card" role="status">
                <p><strong>{active.city}</strong> {active.address ?? "Dirección a confirmar"}</p>
                <p className="place-actions">
                  <a href={directions(active)} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
                  {onOrder && <button type="button" onClick={() => onOrder(active.id)}>Pedir a este local</button>}
                </p>
              </div>
            )}
          </div>
          <div className="places-list" tabIndex={0} role="region" aria-label="Lista de heladerías">
            {provincesOf(stores).map((p) => (
              <div key={p}>
                <h3>{p}</h3>
                <ul>
                  {stores.filter((s) => s.province === p).map((s) => (
                    <li key={s.id}>
                      <button type="button" aria-pressed={s.id === activeId} onClick={() => select(s)}>
                        <strong>{s.city}</strong>{s.address && <span>{s.address}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Nota>este listado es el que publicaba heladoslachiara.com.ar en 2021. Desde la administración se puede ocultar los que cerraron, sumar los nuevos y completar direcciones.</Nota>
      </div>
    </section>
  );
}
