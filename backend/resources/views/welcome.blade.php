<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>{{ config('app.name', 'Calendly API') }}</title>
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 800px;
                margin: 0 auto;
                padding: 2rem;
                background: #f8f9fa;
            }
            .api-info {
                background: white;
                border: 1px solid #dee2e6;
                border-radius: 8px;
                padding: 1.5rem;
                margin: 1rem 0;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .endpoint {
                background: #e9ecef;
                padding: 0.5rem;
                border-radius: 4px;
                font-family: 'Courier New', monospace;
                margin: 0.5rem 0;
            }
            h1 { color: #2c3e50; }
            h2 { color: #34495e; margin-top: 2rem; }
            .method {
                display: inline-block;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-weight: bold;
                margin-right: 0.5rem;
            }
            .get { background: #28a745; color: white; }
            .post { background: #007bff; color: white; }
            .put { background: #ffc107; color: black; }
            .delete { background: #dc3545; color: white; }
        </style>
    </head>
    <body>
        <div class="api-info">
            <h1>🚀 Calendly API Backend</h1>
            <p><strong>Welcome to the Calendly API backend!</strong></p>
            <p>This is a pure Laravel API backend. The frontend React application is located in the <code>calendly_ui</code> directory.</p>
            
            <h2>📡 API Endpoints</h2>
            <div class="endpoint">
                <span class="method get">GET</span> /api/events - List all events
            </div>
            <div class="endpoint">
                <span class="method post">POST</span> /api/events - Create new event
            </div>
            <div class="endpoint">
                <span class="method get">GET</span> /api/events/{id} - Get specific event
            </div>
            <div class="endpoint">
                <span class="method put">PUT</span> /api/events/{id} - Update event
            </div>
            <div class="endpoint">
                <span class="method delete">DELETE</span> /api/events/{id} - Delete event
            </div>

            <h2>🔧 How to Use</h2>
            <p><strong>Frontend:</strong> Navigate to <code>calendly_ui</code> directory and run:</p>
            <div class="endpoint">cd calendly_ui && npm run dev</div>
            
            <p><strong>Backend API:</strong> This server is already running the API!</p>
            
            <h2>📚 Documentation</h2>
            <p>For detailed API documentation, check the <code>README.md</code> file in the project root.</p>
            
            <hr style="margin: 2rem 0; border: none; border-top: 1px solid #dee2e6;">
            <p style="text-align: center; color: #6c757d; font-size: 0.9rem;">
                Made with ❤️ using Laravel API + React Frontend
            </p>
        </div>
    </body>
</html>
