import { useEffect, useRef, useState, useCallback } from "react";
import type { DataPoint } from "../types/panel";

/* ================================================================
   Mock Data Service

   Generates realistic industrial mock values for data points and
   periodically updates them with small random changes.
   ================================================================ */

/** Infer a data-point category from its id/name/unit. */
type DataPointCategory = "temperature" | "pressure" | "level" | "status";

function inferCategory(dp: DataPoint): DataPointCategory {
  const id = dp.id.toLowerCase();
  const unit = dp.unit.toLowerCase();

  if (unit.includes("c") || unit.includes("f") || unit.includes("k") || id.includes("temp")) {
    return "temperature";
  }
  if (unit.includes("pa") || unit.includes("bar") || unit.includes("psi") || id.includes("press")) {
    return "pressure";
  }
  if (unit === "%" || id.includes("level") || id.includes("tank")) {
    return "level";
  }
  if (id.includes("status") || id.includes("state") || id.includes("alarm") || id.includes("indicator")) {
    return "status";
  }

  // Default: treat as level (%) when range is 0-100, otherwise temperature
  if (dp.min === 0 && dp.max === 100) return "level";
  return "temperature";
}

/** Generate a realistic starting value for a data point. */
function generateInitialValue(dp: DataPoint): number {
  const category = inferCategory(dp);

  switch (category) {
    case "temperature":
      return 20 + Math.random() * 60; // 20-80 deg C
    case "pressure":
      return 0.5 + Math.random() * 2.5; // 0.5-3.0 MPa
    case "level":
      return 30 + Math.random() * 40; // 30-70%
    case "status":
      return Math.floor(Math.random() * 4); // 0-3
  }
}

/** Generate a slightly changed value (drift), clamped to [min, max]. */
function driftValue(current: number, dp: DataPoint): number {
  const category = inferCategory(dp);
  const range = dp.max - dp.min || 100;

  // Drift magnitude as a fraction of the range
  switch (category) {
    case "temperature": {
      const drift = 0.02 * range;
      const delta = (Math.random() - 0.5) * 2 * drift;
      return Math.max(dp.min, Math.min(dp.max, Number((current + delta).toFixed(2))));
    }
    case "pressure": {
      const drift = 0.015 * range;
      const delta = (Math.random() - 0.5) * 2 * drift;
      return Math.max(dp.min, Math.min(dp.max, Number((current + delta).toFixed(2))));
    }
    case "level": {
      const drift = 0.01 * range;
      const delta = (Math.random() - 0.5) * 2 * drift;
      return Math.max(dp.min, Math.min(dp.max, Number((current + delta).toFixed(2))));
    }
    case "status":
      // Status changes less frequently
      if (Math.random() < 0.85) return current;
      return Math.max(dp.min, Math.min(dp.max, Math.floor(Math.random() * 4)));
  }
}

/**
 * React hook that returns live mock values for a list of DataPoints.
 *
 * The returned map (`values`) is keyed by `dataPoint.id` and refreshed
 * every ~1500 ms with small random drift.
 *
 * @param dataPoints  The data-point definitions from PanelData.
 * @returns           A `Map<string, number>` of current mock values.
 */
export function useMockData(dataPoints: DataPoint[]): Map<string, number> {
  const [values, setValues] = useState<Map<string, number>>(() => {
    const map = new Map<string, number>();
    for (const dp of dataPoints) {
      map.set(dp.id, generateInitialValue(dp));
    }
    return map;
  });

  // Keep a mutable ref so the interval callback always reads latest values
  const valuesRef = useRef(values);
  valuesRef.current = values;

  // Stable reference to dataPoints for the interval
  const dpsRef = useRef(dataPoints);
  dpsRef.current = dataPoints;

  const tick = useCallback(() => {
    const next = new Map(valuesRef.current);
    for (const dp of dpsRef.current) {
      const current = next.get(dp.id) ?? 0;
      next.set(dp.id, driftValue(current, dp));
    }
    setValues(next);
  }, []);

  useEffect(() => {
    const interval = setInterval(tick, 1500);
    return () => clearInterval(interval);
  }, [tick]);

  return values;
}
