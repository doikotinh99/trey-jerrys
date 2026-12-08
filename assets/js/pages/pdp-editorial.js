"use strict";

/**
 * Generates localized Jerry's Heating & Cooling editorial content from a BE product.
 * @param {Object} p - Shared BE product record.
 * @returns {{ shortDesc: string, badges: Array<string>, sections: Array<{ heading: string, text: string }> }}
 */
export function getProductEditorial(p) {
  const brand = p.brand || "OEM Certified";
  const name = p.name || "HVAC Equipment";
  const cat = p.category || "";
  const eff = p.efficiency || "High Efficiency";

  if (cat === "systems" || cat === "furnaces" || /condenser|boiler|furnace/i.test(name)) {
    return {
      shortDesc: `${brand} ${name} is engineered for Northern Illinois climate swings—from -10°F Plainfield winter snaps to humid 95°F summer peaks—delivering quiet comfort and dependable utility savings.`,
      badges: ["AHRI & Code Compliant", "Illinois Climate Tested", "Factory Warranty Support", "ComEd / Nicor Rebate Guidance"],
      sections: [
        {
          heading: "1. Engineering & Mechanical Architecture",
          text: `The ${brand} ${name} pairs heavy-gauge cabinet construction with precision thermal exchange surfaces to hold room temperatures steady while minimizing electrical draw across Will County homes.`
        },
        {
          heading: "2. Efficiency & Real-World Operating Value",
          text: `Rated at ${eff}, upgrading from aging baseline HVAC equipment cuts seasonal natural gas and electric waste while improving indoor humidity balance across 1,200 to 4,500 sq ft floor plans.`
        },
        {
          heading: "3. Jerry's Certified Plainfield Installation Protocol",
          text: "Every installation includes ACCA Manual J load sizing, ductwork static pressure checks, nitrogen-purged brazing or combustion testing, and complete factory warranty registration."
        }
      ]
    };
  }

  if (cat === "filters" || /filter/i.test(name)) {
    return {
      shortDesc: `${brand} ${name} captures airborne dust, pollen, pet dander, and fine particulates without restricting furnace blower airflow across residential and light-commercial ductwork.`,
      badges: ["High-Capacity Pleated Media", "Low Static Pressure Drop", "Allergen & Dust Protection", "Blower Motor Safe"],
      sections: [
        {
          heading: "1. Filtration Efficiency & Airflow Balance",
          text: `Designed for modern ECM and PSC blowers, the ${name} traps fine indoor particulates while keeping return static pressure within manufacturer tolerances.`
        },
        {
          heading: "2. Recommended Illinois Replacement Schedule",
          text: "Inspect every 30 days during peak winter heating and summer cooling; replace every 60 to 90 days to prevent coil freeze-ups and protect energy efficiency."
        }
      ]
    };
  }

  if (cat === "thermostats" || /thermostat/i.test(name)) {
    return {
      shortDesc: `${brand} ${name} brings accurate 0.5°F temperature control, flexible scheduling, and remote smartphone access—professionally wired with C-wire verification by Jerry's technicians.`,
      badges: ["Precision 0.5°F Control", "Multi-Stage Compatible", "Pro C-Wire Verification", "Utility Rebate Ready"],
      sections: [
        {
          heading: "1. Smart Scheduling & Comfort Automation",
          text: `The ${name} prevents wasteful short-cycling and adjusts heating and cooling setbacks around your daily Plainfield household routine.`
        },
        {
          heading: "2. Professional Wiring & Staging Setup",
          text: "Our technicians verify 24V common wire power, configure multi-stage heat/cool lockouts, and walk you through mobile app controls before finishing."
        }
      ]
    };
  }

  return {
    shortDesc: `Genuine OEM ${name} manufactured by ${brand}. Built to exact electrical and mechanical tolerances to restore safe, reliable operation on residential and light-commercial HVAC systems.`,
    badges: ["Genuine OEM Component", "Factory Tolerance Match", "Technician Tested", "Plainfield Van Dispatch"],
    sections: [
      {
        heading: "1. OEM Fit & System Protection",
        text: `Using factory-matched ${brand} replacement components ensures proper amp draw, dielectric safety, and continued eligibility for manufacturer equipment warranties.`
      },
      {
        heading: "2. Stocked Plainfield & Joliet Service Trucks",
        text: "Jerry's Heating & Cooling carries common capacitors, contactors, ignitors, sensors, and pumps on our service vans for same-day diagnostic replacement. Call (815) 791-7447."
      }
    ]
  };
}
