import { AtticInput } from '../logic/atticCalculations';

interface InputCardProps {
    values: AtticInput;
    onChange: (values: AtticInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="atticSqFt">Attic Area (sq ft)</label>
                    <input
                        type="number"
                        id="atticSqFt"
                        min="100"
                        max="5000"
                        value={values.atticSqFt}
                        onChange={(e) => onChange({ ...values, atticSqFt: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label htmlFor="material">Insulation Type</label>
                    <select
                        id="material"
                        value={values.material}
                        onChange={(e) => onChange({ ...values, material: e.target.value as AtticInput['material'] })}
                    >
                        <option value="fiberglass-batts">Fiberglass Batts</option>
                        <option value="blown-fiberglass">Blown-in Fiberglass</option>
                        <option value="blown-cellulose">Blown-in Cellulose</option>
                        <option value="spray-foam-open">Spray Foam (Open-Cell)</option>
                        <option value="spray-foam-closed">Spray Foam (Closed-Cell)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="rValue">Desired R-Value</label>
                    <select
                        id="rValue"
                        value={values.rValue}
                        onChange={(e) => onChange({ ...values, rValue: e.target.value as AtticInput['rValue'] })}
                    >
                        <option value="R-30">R-30 (Minimum)</option>
                        <option value="R-38">R-38 (Standard)</option>
                        <option value="R-49">R-49 (Maximum)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="existingInsulation">Existing Insulation</label>
                    <select
                        id="existingInsulation"
                        value={values.existingInsulation}
                        onChange={(e) => onChange({ ...values, existingInsulation: e.target.value as AtticInput['existingInsulation'] })}
                    >
                        <option value="none">None</option>
                        <option value="partial">Partial (needs removal)</option>
                        <option value="adequate">Adequate (top-up only)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="accessibility">Attic Accessibility</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange({ ...values, accessibility: e.target.value as AtticInput['accessibility'] })}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="moderate">Moderate Access</option>
                        <option value="difficult">Difficult Access</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="climateZone">Climate Zone</label>
                    <select
                        id="climateZone"
                        value={values.climateZone}
                        onChange={(e) => onChange({ ...values, climateZone: e.target.value as AtticInput['climateZone'] })}
                    >
                        <option value="mild">Mild</option>
                        <option value="moderate">Moderate</option>
                        <option value="cold">Cold</option>
                        <option value="extreme">Extreme</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
