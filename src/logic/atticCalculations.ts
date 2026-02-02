export interface AtticInput {
    atticSqFt: number;
    material: 'fiberglass-batts' | 'blown-fiberglass' | 'blown-cellulose' | 'spray-foam-open' | 'spray-foam-closed';
    rValue: 'R-30' | 'R-38' | 'R-49';
    existingInsulation: 'none' | 'partial' | 'adequate';
    accessibility: 'easy' | 'moderate' | 'difficult';
    climateZone: 'mild' | 'moderate' | 'cold' | 'extreme';
}

export interface AtticResult {
    totalLow: number;
    totalHigh: number;
    materialCostLow: number;
    materialCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    prepCostLow: number;
    prepCostHigh: number;
    costPerSqFtLow: number;
    costPerSqFtHigh: number;
    energySavingsLow: number;
    energySavingsHigh: number;
    materialLabel: string;
    rValueLabel: string;
    climateNote: string;
}

export function calculateAtticCost(input: AtticInput): AtticResult {
    const sqFt = Math.max(1, input.atticSqFt);

    // Base material costs per sq ft
    const materialCosts: Record<string, { low: number; high: number }> = {
        'fiberglass-batts': { low: 1.50, high: 3.00 },
        'blown-fiberglass': { low: 1.75, high: 3.50 },
        'blown-cellulose': { low: 2.00, high: 4.00 },
        'spray-foam-open': { low: 3.50, high: 6.50 },
        'spray-foam-closed': { low: 5.50, high: 9.50 }
    };

    // Labor costs per sq ft by accessibility
    const laborCosts: Record<string, { low: number; high: number }> = {
        'easy': { low: 0.75, high: 1.75 },
        'moderate': { low: 1.50, high: 3.00 },
        'difficult': { low: 2.50, high: 4.50 }
    };

    // Existing insulation adjustment multipliers
    const existingMultipliers: Record<string, number> = {
        'none': 1.00,
        'partial': 1.10,
        'adequate': 1.05
    };

    // R-value multipliers
    const rValueMultipliers: Record<string, number> = {
        'R-30': 1.00,
        'R-38': 1.07,
        'R-49': 1.15
    };

    // Climate zone multipliers
    const climateMultipliers: Record<string, number> = {
        'mild': 1.00,
        'moderate': 1.05,
        'cold': 1.10,
        'extreme': 1.15
    };

    // Energy savings estimates (percentage) by R-value
    const energySavings: Record<string, { low: number; high: number }> = {
        'R-30': { low: 8, high: 12 },
        'R-38': { low: 12, high: 18 },
        'R-49': { low: 18, high: 25 }
    };

    // Get base costs
    const material = materialCosts[input.material];
    const labor = laborCosts[input.accessibility];
    const existingMult = existingMultipliers[input.existingInsulation];
    const rValueMult = rValueMultipliers[input.rValue];
    const climateMult = climateMultipliers[input.climateZone];

    // Calculate base material cost
    const materialCostLow = Math.round(material.low * sqFt);
    const materialCostHigh = Math.round(material.high * sqFt);

    // Calculate labor cost
    const laborCostLow = Math.round(labor.low * sqFt);
    const laborCostHigh = Math.round(labor.high * sqFt);

    // Calculate base subtotal
    const baseLow = materialCostLow + laborCostLow;
    const baseHigh = materialCostHigh + laborCostHigh;

    // Calculate prep/removal cost (part of existing multiplier)
    const prepCostLow = input.existingInsulation !== 'none' ? Math.round(baseLow * (existingMult - 1)) : 0;
    const prepCostHigh = input.existingInsulation !== 'none' ? Math.round(baseHigh * (existingMult - 1)) : 0;

    // Apply all multipliers
    const combinedMultiplier = existingMult * rValueMult * climateMult;
    const totalLow = Math.round(baseLow * combinedMultiplier);
    const totalHigh = Math.round(baseHigh * combinedMultiplier);

    // Cost per sq ft
    const costPerSqFtLow = Math.round((totalLow / sqFt) * 100) / 100;
    const costPerSqFtHigh = Math.round((totalHigh / sqFt) * 100) / 100;

    // Energy savings
    const savings = energySavings[input.rValue];

    // Labels
    const materialLabels: Record<string, string> = {
        'fiberglass-batts': 'Fiberglass Batts',
        'blown-fiberglass': 'Blown-in Fiberglass',
        'blown-cellulose': 'Blown-in Cellulose',
        'spray-foam-open': 'Spray Foam (Open-Cell)',
        'spray-foam-closed': 'Spray Foam (Closed-Cell)'
    };

    const rValueLabels: Record<string, string> = {
        'R-30': 'R-30',
        'R-38': 'R-38',
        'R-49': 'R-49'
    };

    const climateNotes: Record<string, string> = {
        'mild': 'Mild climate zone',
        'moderate': 'Moderate climate (+5% for thicker coverage)',
        'cold': 'Cold climate (+10% for higher R-value needs)',
        'extreme': 'Extreme climate (+15% for maximum insulation)'
    };

    return {
        totalLow,
        totalHigh,
        materialCostLow,
        materialCostHigh,
        laborCostLow,
        laborCostHigh,
        prepCostLow,
        prepCostHigh,
        costPerSqFtLow,
        costPerSqFtHigh,
        energySavingsLow: savings.low,
        energySavingsHigh: savings.high,
        materialLabel: materialLabels[input.material],
        rValueLabel: rValueLabels[input.rValue],
        climateNote: climateNotes[input.climateZone]
    };
}
