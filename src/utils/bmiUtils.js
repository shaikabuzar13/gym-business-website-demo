export function calculateBMI(height, weight, heightUnit = 'cm', weightUnit = 'kg') {
  // Convert to metric units for calculation
  let heightInMeters;
  let weightInKg;
  
  if (heightUnit === 'ft') {
    // Convert feet to meters (1 ft = 0.3048 m)
    heightInMeters = height * 0.3048;
  } else {
    // Convert cm to meters
    heightInMeters = height / 100;
  }
  
  if (weightUnit === 'lbs') {
    // Convert lbs to kg (1 lb = 0.453592 kg)
    weightInKg = weight * 0.453592;
  } else {
    weightInKg = weight;
  }
  
  // Calculate BMI: weight (kg) / height² (m²)
  const bmi = weightInKg / (heightInMeters * heightInMeters);
  
  // Determine category and properties
  let category, recommendation, color, barPercent;
  
  if (bmi < 18.5) {
    category = 'Underweight';
    recommendation = 'Your BMI suggests you may be underweight. Consider consulting with a nutritionist to develop a healthy weight gain plan.';
    color = '#4a9eff';
    barPercent = (bmi / 18.5) * 25; // Map to first quarter of scale
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal';
    recommendation = 'Great job! Your BMI is in the healthy range. Maintain your current lifestyle with regular exercise and balanced nutrition.';
    color = '#22c55e';
    barPercent = 25 + ((bmi - 18.5) / 6.5) * 25; // Map to second quarter
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    recommendation = 'Your BMI indicates you may be overweight. Consider incorporating more physical activity and dietary changes.';
    color = '#c9a84c';
    barPercent = 50 + ((bmi - 25) / 5) * 25; // Map to third quarter
  } else {
    category = 'Obese';
    recommendation = 'Your BMI suggests obesity. We strongly recommend consulting with healthcare professionals for personalized guidance.';
    color = '#e8003d';
    barPercent = 75 + ((bmi - 30) / 20) * 25; // Map to final quarter (capped at 100)
  }
  
  // Ensure barPercent is within 0-100 range
  barPercent = Math.max(0, Math.min(100, barPercent));
  
  return {
    bmi: Math.round(bmi * 10) / 10, // Round to 1 decimal place
    category,
    recommendation,
    color,
    barPercent
  };
}