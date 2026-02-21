import joblib
import numpy as np
import os

# Get the directory where this script is located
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

    Args:
        data (dict): Input features as dictionary.

    Returns:
        np.array: Scaled input array.
    """
    # Expected features in order
    features = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal']

    # Extract values in correct order
    input_array = np.array([data[feature] for feature in features]).reshape(1, -1)

    # Load scaler and transform
    _, scaler = load_model_and_scaler()
    scaled_input = scaler.transform(input_array)

    return scaled_input
