import joblib
try:
    import shap
    SHAP_AVAILABLE = True
except ImportError:
    SHAP_AVAILABLE = False
import numpy as np

# Get the directory where this script is located
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def load_model_and_scaler():
    """Load the trained model and scaler."""
    # Look for model in backend/model/ first, then fall back to root model/
    backend_model_path = os.path.join(BASE_DIR, 'model', 'model.pkl')
    root_model_path = os.path.join(BASE_DIR, '..', 'model', 'model.pkl')
    
    backend_scaler_path = os.path.join(BASE_DIR, 'model', 'scaler.pkl')
    root_scaler_path = os.path.join(BASE_DIR, '..', 'model', 'scaler.pkl')
    
    # Try backend/model/ first
    if os.path.exists(backend_model_path):
        model_path = backend_model_path
        scaler_path = backend_scaler_path
    else:
        model_path = root_model_path
        scaler_path = root_scaler_path
    
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    return model, scaler

def preprocess_input(data):
    """
    Preprocess input data for prediction.
    """
    features = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal']
    input_array = np.array([data[feature] for feature in features]).reshape(1, -1)
    _, scaler = load_model_and_scaler()
    scaled_input = scaler.transform(input_array)
    return scaled_input

def predict_heart_disease(data):
    """
    Predict heart disease and provide SHAP explanations.
    """
    try:
        # Load model
        model, _ = load_model_and_scaler()

        # Preprocess input
        input_scaled = preprocess_input(data)

        # Make prediction
        prediction = model.predict(input_scaled)[0]
        
        # Get probability - ensure it's a float
        proba = model.predict_proba(input_scaled)[0][1]
        probability = float(proba)

        # SHAP explanation
        if SHAP_AVAILABLE:
            explainer = shap.TreeExplainer(model)
            shap_values = explainer.shap_values(input_scaled)
            feature_importance = dict(zip(
                ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal'],
                shap_values[1][0] if len(shap_values) > 1 else shap_values[0][0]
            ))
        else:
            feature_importance = {}

        # Calculate probability percentage as a string
        prob_percent = str(round(probability * 100, 1))
        
        # Determine risk level
        risk_level = "High Risk" if prediction == 1 else "Low Risk"
        
        # Generate explanation text
        if probability >= 0.7:
            explanation = "High risk of heart disease detected. The model predicts a " + prob_percent + "% probability of heart disease based on the provided medical parameters."
        elif probability >= 0.4:
            explanation = "Moderate risk of heart disease detected. The model predicts a " + prob_percent + "% probability of heart disease. Consider consulting a cardiologist for further evaluation."
        else:
            explanation = "Low risk of heart disease detected. The model predicts a " + prob_percent + "% probability of heart disease. Maintain a healthy lifestyle to keep the risk low."
        
        return {
            'prediction': risk_level,
            'probability': prob_percent + "%",
            'explanation': explanation,
            'shap_explanation': feature_importance
        }
    except Exception as e:
        raise ValueError("Prediction error: " + str(e))

def validate_input(data):
    """
    Validate input data.
    """
    required_features = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal']

    for feature in required_features:
        if feature not in data:
            raise ValueError("Missing required feature: " + feature)

        value = data[feature]
        if not isinstance(value, (int, float)):
            raise ValueError("Feature " + feature + " must be numeric")

    # Additional range checks
    if not (20 <= data['age'] <= 100):
        raise ValueError("Age must be between 20 and 100")
    if data['sex'] not in [0, 1]:
        raise ValueError("Sex must be 0 (female) or 1 (male)")
