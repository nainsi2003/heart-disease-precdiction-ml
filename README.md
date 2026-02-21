# Heart Disease Prediction App

A full-stack web application for predicting heart disease risk using machine learning. Built with Flask backend and React + Vite frontend.

## Features

- **Machine Learning Model**: Random Forest classifier trained on heart disease dataset
- **SHAP Explanations**: Understand model predictions with feature importance
- **Medical UI**: Clean, responsive interface with medical theme
- **Real-time Prediction**: Instant risk assessment based on health data
- **Input Validation**: Comprehensive validation for all health parameters

## Tech Stack

### Backend
- **Flask**: REST API with CORS support
- **Scikit-learn**: Machine learning model
- **SHAP**: Model interpretability
- **Joblib**: Model serialization

### Frontend
- **React**: UI components with hooks
- **Vite**: Fast development and build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Medical Theme**: Custom color scheme for healthcare

## Project Structure

```
heart-disease-prediction/
├── backend/
│   ├── app.py              # Flask application
│   ├── preprocessing.py    # Data preprocessing utilities
│   ├── train_model.py      # Model training script
│   ├── utils.py            # Prediction and SHAP utilities
│   ├── requirements.txt    # Python dependencies
│   └── model/              # Trained model files
│       ├── model.pkl
│       └── scaler.pkl
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Form.jsx
│   │   │   ├── Result.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js      # API service
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── README.md
└── TODO.md
```

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 16+
- pip
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Train the model (optional, pre-trained model included):
   ```bash
   python train_model.py
   ```

5. Run the Flask server:
   ```bash
   python app.py
   ```

   The backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## API Endpoints

### POST /api/predict
Predict heart disease risk based on health parameters.

**Request Body:**
```json
{
  "age": 45,
  "sex": 1,
  "cp": 2,
  "trestbps": 130,
  "chol": 250,
  "fbs": 0,
  "restecg": 1,
  "thalach": 150,
  "exang": 0,
  "oldpeak": 1.2,
  "slope": 1,
  "ca": 0,
  "thal": 2
}
```

**Response:**
```json
{
  "prediction": 1,
  "probability": 0.85,
  "shap_explanation": {
    "age": 0.123,
    "sex": -0.045,
    ...
  }
}
```

### GET /api/health
Health check endpoint.

## Deployment

### Backend (Render)

1. Create a new web service on Render
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python app.py`
5. Add environment variable: `FLASK_ENV=production`

### Frontend (Vercel)

1. Create a new project on Vercel
2. Connect your GitHub repository
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add environment variable for production API URL

## Usage

1. Fill out the health information form with your medical data
2. Click "Get Prediction" to analyze your data
3. View your risk assessment and feature importance explanations
4. Review recommendations for maintaining heart health

## Model Information

- **Algorithm**: Random Forest Classifier
- **Dataset**: Cleveland Heart Disease Dataset (UCI)
- **Accuracy**: ~88% on test set
- **Features**: 13 health parameters
- **Target**: Binary classification (heart disease present/absent)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

This application is for educational and informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical concerns.
