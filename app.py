if __name__ == '__main__':
    # This allows the app to work on both local machines and cloud hosts
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
