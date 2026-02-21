from flask import Flask, request, jsonify
from flask_cors import CORS
from utils import predict_heart_disease, validate_input
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/', methods=['GET'])
def root():
    """Root endpoint with HTML interface."""
    return '''
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Heart Disease Prediction API</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 0;
                padding: 20px;
            }
            .container {
                background: white;
                border-radius: 20px;
                padding: 40px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                max-width: 600px;
                width: 100%;
            }
            h1 {
                color: #2C3E50;
                margin-bottom: 10px;
                text-align: center;
            }
            .subtitle {
                color: #7f8c8d;
                text-align: center;
                margin-bottom: 30px;
            }
            .status {
                display: inline-block;
                background: #2ECC71;
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 14px;
                margin-bottom: 20px;
            }
            .endpoints {
                background: #f8f9fa;
                border-radius: 12px;
                padding: 20px;
                margin-top: 20px;
            }
            .endpoint {
                padding: 12px;
                border-left: 3px solid #3498DB;
                background: white;
                margin: 10px 0;
                border-radius: 0 8px 8px 0;
            }
            .method {
                display: inline-block;
                background: #3498DB;
                color: white;
                padding: 4px 10px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: bold;
                margin-right: 10px;
            }
            .method.post {
                background: #2ECC71;
            }
            code {
                background: #ecf0f1;
                padding: 2px 6px;
                border-radius: 4px;
                font-size: 14px;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                color: #95a5a6;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>❤️ Heart Disease Prediction API</h1>
            <p class="subtitle">Machine Learning Powered Health Risk Assessment</p>
            
            <div style="text-align: center;">
                <span class="status">✅ API is Running</span>
            </div>
            
            <div class="endpoints">
                <h3 style="color: #2C3E50; margin-top: 0;">Available Endpoints</h3>
                
                <div class="endpoint">
                    <span class="method">GET</span>
                    <code>/health</code>
                    <p style="margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px;">Check API health status</p>
                </div>
                
                <div class="endpoint">
                    <span class="method post">POST</span>
                    <code>/predict</code>
                    <p style="margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px;">Make a prediction (requires JSON body)</p>
                </div>
                
                <div class="endpoint">
                    <span class="method">GET</span>
                    <code>/predict</code>
                    <p style="margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px;">View API documentation</p>
                </div>
            </div>
            
            <div class="footer">
                <p>Built with Flask + React + Machine Learning</p>
            </div>
        </div>
    </body>
    </html>
    '''

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({'status': 'healthy'})

@app.route('/predict', methods=['GET', 'POST'])
def predict():
    """
    Predict heart disease based on input features.
    
    GET: Returns usage instructions
    POST: Makes prediction
    
    Expected JSON payload for POST:
    {
        "age": int,
        "sex": int (0=female, 1=male),
        "cp": int (chest pain type),
        "trestbps": int (resting blood pressure),
        "chol": int (serum cholesterol),
        "fbs": int (fasting blood sugar),
        "restecg": int (resting electrocardiographic results),
        "thalach": int (maximum heart rate achieved),
        "exang": int (exercise induced angina),
        "oldpeak": float (ST depression induced by exercise),
        "slope": int (slope of peak exercise ST segment),
        "ca": int (number of major vessels colored by fluoroscopy),
        "thal": int (thalassemia)
    }
    """
    # Handle GET request - return usage instructions
    if request.method == 'GET':
        return jsonify({
            'message': 'Heart Disease Prediction API',
            'usage': 'Send a POST request with JSON data containing the following features:',
            'features': {
                'age': 'int (20-100)',
                'sex': 'int (0=female, 1=male)',
                'cp': 'int (chest pain type: 0-3)',
                'trestbps': 'int (resting blood pressure: 90-200)',
                'chol': 'int (serum cholesterol: 100-400)',
                'fbs': 'int (fasting blood sugar > 120: 0 or 1)',
                'restecg': 'int (resting ECG: 0-2)',
                'thalach': 'int (max heart rate: 70-200)',
                'exang': 'int (exercise induced angina: 0 or 1)',
                'oldpeak': 'float (ST depression: 0-6)',
                'slope': 'int (slope: 0-2)',
                'ca': 'int (major vessels: 0-4)',
                'thal': 'int (thalassemia: 1-3)'
            },
            'example': {
                'age': 55,
                'sex': 1,
                'cp': 2,
                'trestbps': 130,
                'chol': 250,
                'fbs': 0,
                'restecg': 1,
                'thalach': 150,
                'exang': 0,
                'oldpeak': 2.5,
                'slope': 2,
                'ca': 1,
                'thal': 2
            }
        })
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No input data provided'}), 400

        # Validate input
        validate_input(data)

        # Make prediction
        result = predict_heart_disease(data)

        logger.info(f"Prediction made: {result['prediction']} with probability {result['probability']}")

        return jsonify(result)

    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
