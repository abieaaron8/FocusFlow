import { useState, useId } from 'react';
import { Activity, AlertCircle, RotateCcw } from 'lucide-react';
import { Card } from '../../common/Card.jsx';
import { Button } from '../../common/Button.jsx';
import './BMI.css';

const BMI_BANDS = [
  {
    key: 'underweight',
    label: 'Underweight',
    range: '< 18.5',
    badgeClass: 'ff-badge-warning',
    guidance: 'Below the healthy range. Consider balanced, nutrient-dense meals.',
  },
  {
    key: 'normal',
    label: 'Normal Weight',
    range: '18.5 – 24.9',
    badgeClass: 'ff-badge-success',
    guidance: 'Within the standard healthy range. Keep up consistent habits.',
  },
  {
    key: 'overweight',
    label: 'Overweight',
    range: '25.0 – 29.9',
    badgeClass: 'ff-badge-warning',
    guidance: 'Slightly above the standard range. Regular movement can help.',
  },
  {
    key: 'obese',
    label: 'Obese',
    range: '30.0+',
    badgeClass: 'ff-badge-danger',
    guidance: 'Above the standard range. Consult a healthcare professional for advice.',
  },
];

function classifyBmi(bmiValue) {
  if (bmiValue < 18.5) return BMI_BANDS[0];
  if (bmiValue < 25) return BMI_BANDS[1];
  if (bmiValue < 30) return BMI_BANDS[2];
  return BMI_BANDS[3];
}

export function BMI() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const heightId = useId();
  const weightId = useId();
  const errorId = useId();

  const handleHeightChange = (event) => {
    setHeight(event.target.value);
    if (error) setError('');
    if (bmi !== null) {
      setBmi(null);
      setCategory('');
    }
  };

  const handleWeightChange = (event) => {
    setWeight(event.target.value);
    if (error) setError('');
    if (bmi !== null) {
      setBmi(null);
      setCategory('');
    }
  };

  const handleCalculate = (event) => {
    event.preventDefault();

    const heightCm = Number.parseFloat(height);
    const weightKg = Number.parseFloat(weight);

    if (
      !Number.isFinite(heightCm) ||
      !Number.isFinite(weightKg) ||
      heightCm <= 0 ||
      weightKg <= 0
    ) {
      setBmi(null);
      setCategory('');
      setError('Please enter valid positive numbers for height (cm) and weight (kg).');
      return;
    }

    const heightMeters = heightCm / 100;
    const rawBmi = weightKg / (heightMeters * heightMeters);

    if (!Number.isFinite(rawBmi)) {
      setBmi(null);
      setCategory('');
      setError('Unable to calculate BMI with those values. Please check your inputs.');
      return;
    }

    const roundedBmi = Number(rawBmi.toFixed(1));
    const matchedBand = classifyBmi(roundedBmi);

    setError('');
    setBmi(roundedBmi);
    setCategory(matchedBand.label);
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
    setError('');
  };

  const activeBand =
    bmi !== null ? BMI_BANDS.find((band) => band.label === category) : null;

  return (
    <Card className="p-4 p-md-4 h-100 p2-bmi-card">
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div>
          <h3 className="h5 fw-semibold mb-1">BMI Calculator</h3>
          <p className="small text-body-secondary mb-0">
            Calculate Body Mass Index from height (cm) and weight (kg).
          </p>
        </div>
        <div className="ff-icon-badge" aria-hidden="true">
          <Activity size={18} strokeWidth={1.7} />
        </div>
      </div>

      <form onSubmit={handleCalculate} noValidate className="d-flex flex-column gap-3">
        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor={heightId} className="form-label small fw-medium">
              Height (cm)
            </label>
            <input
              id={heightId}
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              className="form-control ff-tabular"
              placeholder="e.g. 170"
              value={height}
              onChange={handleHeightChange}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor={weightId} className="form-label small fw-medium">
              Weight (kg)
            </label>
            <input
              id={weightId}
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              className="form-control ff-tabular"
              placeholder="e.g. 65"
              value={weight}
              onChange={handleWeightChange}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>
        </div>

        {error && (
          <div id={errorId} className="p2-bmi-alert" role="alert">
            <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="d-flex flex-wrap gap-2 pt-1">
          <Button type="submit" variant="primary">
            Calculate BMI
          </Button>
          {(height || weight || bmi !== null || error) && (
            <Button type="button" variant="secondary" onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              Reset
            </Button>
          )}
        </div>
      </form>

      {bmi !== null && activeBand ? (
        <div className="p2-bmi-result" role="status" aria-live="polite">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <div className="small text-body-secondary">Calculated BMI</div>
              <div className="p2-bmi-score ff-tabular">{bmi.toFixed(1)}</div>
            </div>
            <span className={`ff-badge ${activeBand.badgeClass}`}>
              {category}
            </span>
          </div>

          <div className="p2-bmi-scale" aria-label="BMI category reference scale">
            {BMI_BANDS.map((band) => {
              const isActive = band.key === activeBand.key;
              return (
                <div
                  key={band.key}
                  className={`p2-bmi-band is-${band.key} ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <div className="p2-bmi-band-bar" />
                  <span className="p2-bmi-band-label">{band.label}</span>
                  <span className="p2-bmi-band-range ff-tabular">{band.range}</span>
                </div>
              );
            })}
          </div>

          <p className="small text-body-secondary mb-0">{activeBand.guidance}</p>
        </div>
      ) : (
        <div className="p2-bmi-placeholder">
          Enter your height in centimeters and weight in kilograms, then select{' '}
          <strong className="text-body">Calculate BMI</strong> to view your score
          and category. Formula:{' '}
          <span className="ff-tabular">BMI = weight (kg) / (height (m))²</span>
        </div>
      )}
    </Card>
  );
}
