Product Catalog (AngularJS v1.x)

How to run:
1. Place this folder (product-catalog) into a directory served by a web server (recommended),
   e.g. use a simple static server:
     - Python3: `python -m http.server 8000`  (run inside product-catalog/)
     - Or use any static dev server.

2. Place the image file:
   - Save the image you uploaded into `assets/images/cover.png`.
   - Alternatively, change image paths in the JS/views to the absolute path:
       /mnt/data/65492655-0ad0-4aa7-9237-88139fb0eac0.png

3. Open `http://localhost:8000` (or the URL your server provides) in a browser.

Notes:
- This is an AngularJS (1.x) single page app using ngRoute.
- productController holds sample product data; replace with real data or load via REST if needed.
