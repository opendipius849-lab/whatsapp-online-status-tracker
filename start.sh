#!/bin/bash
echo "Installing dependencies..."
pip install -r requirements.txt

echo "Starting WhatsApp Tracker..."
python app.py
