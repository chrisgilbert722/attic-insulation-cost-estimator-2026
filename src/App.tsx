import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { AtticInput, calculateAtticCost } from './logic/atticCalculations';

const defaultValues: AtticInput = {
    atticSqFt: 1000,
    material: 'blown-cellulose',
    rValue: 'R-38',
    existingInsulation: 'none',
    accessibility: 'easy',
    climateZone: 'moderate'
};

export default function App() {
    const [values, setValues] = useState<AtticInput>(defaultValues);
    const result = calculateAtticCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
