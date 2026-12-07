const DELIVERED = {
  badge: "fill-chart-3",
  badgeText: "fill-background",
  chip: "fill-background",
  chipText: "fill-chart-3",
  chipEdge: "stroke-chart-3",
  zone: "stroke-chart-3",
};

const OPEN = {
  badge: "fill-primary",
  badgeText: "fill-background",
  chip: "fill-primary",
  chipText: "fill-background",
  chipEdge: "stroke-primary",
  zone: "stroke-primary",
};

function Villa({ x, y, w, h, n, tone, interactive, selected, hovered, onSelect, onHover, label, name }) {
  const hot = Boolean(interactive && (hovered || selected));

  return (
    <g
      className={interactive ? "cursor-pointer" : undefined}
      onClick={interactive ? () => onSelect(n) : undefined}
      onMouseEnter={interactive ? () => onHover(n) : undefined}
      onMouseLeave={interactive ? () => onHover(null) : undefined}
      onFocus={interactive ? () => onHover(n) : undefined}
      onBlur={interactive ? () => onHover(null) : undefined}
      onKeyDown={
        interactive
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(n);
              }
            }
          : undefined
      }
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? label : undefined}
      aria-pressed={interactive ? selected : undefined}
    >
      {interactive && <title>{label}</title>}

      <g className={`plan-villa ${hot ? "plan-villa--hot" : ""}`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="7"
          className={`transition-colors duration-300 ${
            hot ? "fill-accent stroke-primary" : "fill-muted stroke-border"
          }`}
          strokeWidth={hot ? 1.8 : 1.2}
        />

        <rect
          x={x + w - 46}
          y={y + h - 28}
          width="34"
          height="20"
          rx="3"
          className={`transition-opacity duration-300 ${hot ? "fill-primary" : "fill-chart-5"}`}
          fillOpacity={hot ? 0.85 : 0.55}
        />

        <circle cx={x + 20} cy={y + 19} r="12" className={tone.badge} />
        <text
          x={x + 20}
          y={y + 19}
          textAnchor="middle"
          dominantBaseline="central"
          className={`${tone.badgeText} text-[11px] font-medium`}
        >
          {n}
        </text>

        {name && (
          <>
            <text
              x={x + 12}
              y={y + h - 16}
              className={`text-[11.5px] font-medium transition-colors duration-300 ${
                hot ? "fill-primary" : "fill-foreground"
              }`}
            >
              {name}
            </text>
            <rect
              x={x + 12}
              y={y + h - 10}
              width={Math.max(24, name.length * 6.4)}
              height="1.6"
              className={`fill-primary transition-opacity duration-300 ${hot ? "opacity-100" : "opacity-0"}`}
            />
          </>
        )}
      </g>

      {selected && (
        <rect
          x={x - 3}
          y={y - 3}
          width={w + 6}
          height={h + 6}
          rx="9"
          className="fill-none stroke-primary"
          strokeWidth="2.5"
        />
      )}
    </g>
  );
}

function ZoneLabel({ x, y, label, tone }) {
  return (
    <g>
      <rect x={x} y={y} width="112" height="24" rx="12" className={`${tone.chip} ${tone.chipEdge}`} strokeWidth="1" />
      <text
        x={x + 56}
        y={y + 12}
        textAnchor="middle"
        dominantBaseline="central"
        className={`${tone.chipText} text-[10px] uppercase tracking-[0.14em]`}
      >
        {label}
      </text>
    </g>
  );
}

export default function MasterPlanMap({ active, t, selected, hovered, onHover, onSelect }) {
  const opacityFor = (zone) => (active === "all" || active === zone ? 1 : 0.2);

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 1000 760"
        className="h-auto w-full min-w-[700px]"
        role="img"
        aria-label={t("Plan du domaine Desa Laguna", "Desa Laguna estate plan")}
        onMouseLeave={() => onHover(null)}
      >
        {/* mer et plage */}
        <rect x="0" y="0" width="1000" height="62" className="fill-chart-5" />
        <rect x="0" y="62" width="1000" height="34" className="fill-secondary" />
        <path d="M0 20 H1000" className="stroke-background" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="12 14" />
        <path d="M0 44 H1000" className="stroke-background" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="8 16" />

        {/* accès plage */}
        {[180, 830].map((x) => (
          <g key={x}>
            <path d={`M${x} 58 V38`} className="stroke-background" strokeWidth="2" strokeLinecap="round" />
            <path d={`M${x - 7} 46 L${x} 37 L${x + 7} 46`} fill="none" className="stroke-background" strokeWidth="2" strokeLinecap="round" />
            <text x={x} y="84" textAnchor="middle" className="fill-foreground text-[10px] uppercase tracking-[0.22em]">
              {t("Accès plage", "Beach access")}
            </text>
          </g>
        ))}

        {/* boussole */}
        <g>
          <circle cx="944" cy="30" r="18" className="fill-background" fillOpacity="0.85" />
          <circle cx="944" cy="30" r="18" className="fill-none stroke-foreground" strokeOpacity="0.25" strokeWidth="1" />
          <path d="M944 19 L949 35 L944 31 L939 35 Z" className="fill-foreground" />
          <text x="944" y="12" textAnchor="middle" className="fill-foreground text-[9px] tracking-[0.14em]">
            N
          </text>
        </g>

        {/* terrain */}
        <rect x="40" y="96" width="920" height="628" rx="16" className="fill-card stroke-border" strokeWidth="1.5" />

        {/* chemin vers l'accès plage est */}
        <path d="M830 96 V452" className="stroke-secondary" strokeWidth="12" strokeLinecap="round" />
        <path d="M830 96 V452" className="stroke-border" strokeWidth="1" strokeDasharray="6 10" />

        {/* PHASE 1 — livrée */}
        <g style={{ opacity: opacityFor("p1"), transition: "opacity 300ms" }}>
          <rect
            x="60"
            y="112"
            width="520"
            height="230"
            rx="12"
            className={`fill-none ${DELIVERED.zone}`}
            strokeWidth="1.6"
            strokeDasharray="7 6"
          />
          <ZoneLabel x={72} y={122} label={t("Phase 1 · livrée", "Phase 1 · delivered")} tone={DELIVERED} />
          <Villa x={84} y={160} w={130} h={70} n="1" tone={DELIVERED} />
          <Villa x={254} y={160} w={130} h={70} n="2" tone={DELIVERED} />
          <Villa x={424} y={160} w={130} h={70} n="3" tone={DELIVERED} />
          <Villa x={84} y={254} w={130} h={70} n="4" tone={DELIVERED} />
          <Villa x={254} y={254} w={130} h={70} n="5" tone={DELIVERED} />
          <Villa x={424} y={254} w={130} h={70} n="6" tone={DELIVERED} />
        </g>

        {/* jardin */}
        <g>
          {[
            [690, 190],
            [770, 260],
            [870, 210],
            [800, 350],
            [900, 330],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="14" className="fill-chart-3" fillOpacity="0.28" />
              <path d={`M${cx} ${cy + 9} V${cy + 24}`} className="stroke-chart-3" strokeOpacity="0.5" strokeWidth="1.5" />
            </g>
          ))}
          <text x="790" y="152" textAnchor="middle" className="fill-muted-foreground text-[9px] uppercase tracking-[0.18em]">
            {t("Jardin", "Garden")}
          </text>
        </g>

        {/* espaces communs */}
        <g>
          <rect x="60" y="452" width="330" height="112" rx="8" className="fill-secondary stroke-border" strokeWidth="1" />
          <text x="225" y="470" textAnchor="middle" className="fill-foreground text-[9px] uppercase tracking-[0.16em]">
            {t("Padel", "Padel")}
          </text>
          <rect x="82" y="480" width="286" height="64" rx="3" className="fill-none stroke-foreground" strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M225 480 V544" className="stroke-foreground" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />

          <rect x="415" y="452" width="250" height="112" rx="8" className="fill-muted stroke-border" strokeWidth="1" />
          <text x="540" y="470" textAnchor="middle" className="fill-muted-foreground text-[9px] uppercase tracking-[0.16em]">
            {t("Pétanque", "Pétanque")}
          </text>
          <rect x="434" y="496" width="212" height="44" rx="22" className="fill-background stroke-foreground" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="540" cy="518" r="3.5" className="fill-primary" />

          <rect x="690" y="452" width="250" height="112" rx="8" className="fill-muted stroke-border" strokeWidth="1" />
          <text x="815" y="470" textAnchor="middle" className="fill-muted-foreground text-[9px] uppercase tracking-[0.14em]">
            {t("Lounge & barbecue", "Lounge & barbecue")}
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={748 + i * 67} cy="516" r="16" className="fill-background stroke-foreground" strokeOpacity="0.3" strokeWidth="1" />
              <path d={`M${748 + i * 67} 500 V532`} className="stroke-foreground" strokeOpacity="0.25" strokeWidth="1" />
            </g>
          ))}
        </g>

        {/* parking */}
        <g>
          <rect x="60" y="596" width="150" height="116" rx="8" className="fill-muted stroke-border" strokeWidth="1" />
          <text x="135" y="614" textAnchor="middle" className="fill-muted-foreground text-[9px] uppercase tracking-[0.16em]">
            {t("Parking", "Parking")}
          </text>
          {[0, 1].map((row) =>
            [0, 1].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={98 + col * 74}
                cy={652 + row * 32}
                r="9"
                className="fill-background stroke-foreground"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
            ))
          )}
        </g>

        {/* VILLAS 11 à 15 — disponibles */}
        <g style={{ opacity: opacityFor("open"), transition: "opacity 300ms" }}>
          <rect
            x="240"
            y="596"
            width="700"
            height="116"
            rx="12"
            className={`fill-none ${OPEN.zone}`}
            strokeWidth="1.8"
            strokeDasharray="7 6"
          />
          <ZoneLabel x={252} y={604} label={t("Villas 11 à 15", "Villas 11 to 15")} tone={OPEN} />
          <Villa
            x={264}
            y={640}
            w={115}
            h={62}
            n="11"
            tone={OPEN}
            interactive
            selected={selected === "11"}
            hovered={hovered === "11"}
            onSelect={onSelect}
            onHover={onHover}
            label={t("Villa 11 · Drift", "Villa 11 · Drift")}
            name="Drift"
          />
          <Villa
            x={404}
            y={640}
            w={115}
            h={62}
            n="12"
            tone={OPEN}
            interactive
            selected={selected === "12"}
            hovered={hovered === "12"}
            onSelect={onSelect}
            onHover={onHover}
            label={t("Villa 12 · Pearl", "Villa 12 · Pearl")}
            name="Pearl"
          />
          <Villa
            x={544}
            y={640}
            w={115}
            h={62}
            n="13"
            tone={OPEN}
            interactive
            selected={selected === "13"}
            hovered={hovered === "13"}
            onSelect={onSelect}
            onHover={onHover}
            label={t("Villa 13 · Azure", "Villa 13 · Azure")}
            name="Azure"
          />
          <Villa
            x={684}
            y={640}
            w={115}
            h={62}
            n="14"
            tone={OPEN}
            interactive
            selected={selected === "14"}
            hovered={hovered === "14"}
            onSelect={onSelect}
            onHover={onHover}
            label={t("Villa 14 · Breeze", "Villa 14 · Breeze")}
            name="Breeze"
          />
          <Villa
            x={824}
            y={640}
            w={115}
            h={62}
            n="15"
            tone={OPEN}
            interactive
            selected={selected === "15"}
            hovered={hovered === "15"}
            onSelect={onSelect}
            onHover={onHover}
            label={t("Villa 15 · Wave", "Villa 15 · Wave")}
            name="Wave"
          />
        </g>
      </svg>
    </div>
  );
}