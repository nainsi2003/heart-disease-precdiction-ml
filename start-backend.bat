@echo off
echo Starting Flask Backend...
echo.
echo Installing backend dependencies if needed...
pip install -r backend/requirements.txt
echo.
echo Starting the backend server on http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python backend/app.py
